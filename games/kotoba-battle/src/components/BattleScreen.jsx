import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BALANCE,
  getChapterInfo,
  getMonsterSpec,
  getNebbyStats,
} from '../engine/gameConfig.js';
import {
  BattleEngine,
  buildQuestion,
  formatWordPair,
  getWordById,
  getWordsForPlanet,
} from '../engine/battleEngine.js';
import {
  findFriend,
  findOutfit,
  getLevel,
  recordBattleResult,
  recordMistakeAnswer,
} from '../engine/saveStore.js';
import { soundEngine } from '../engine/soundEngine.js';
import SpriteStage from '../stage/SpriteStage.jsx';
import ResultModal from './ResultModal.jsx';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function speakJapanese(text) {
  try {
    if (!window.speechSynthesis || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    utter.rate = 0.85;
    const voice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
  } catch {
    // TTS is a bonus; never break the battle for it.
  }
}

// v2 battle screen (blueprint 1A + 3A): mobile-first portrait column,
// 5 zones — stage, status line, word card + speed bar, 2x2 answer
// grid, minimal Hint/Heal utility row. Fast answers CRIT, a 3-streak
// ignites FEVER (2x, pierces shields); no punishing timeout.
export default function BattleScreen({
  planet,
  save,
  onSaveUpdated,
  onExitMap,
  onPlayPlanet,
  onComboChange,
  onToggleMusic,
}) {
  const engineRef = useRef(new BattleEngine());
  const stageRef = useRef(null);
  const timersRef = useRef([]);
  const recentIdsRef = useRef([]);
  const sessionRef = useRef(0);
  const questionStartRef = useRef(0);

  const level = getLevel(save.xp);
  const nebbyStats = useMemo(() => getNebbyStats(level), [level]);
  const companion = useMemo(() => findFriend(save.companionId), [save.companionId]);
  const outfit = useMemo(() => findOutfit(save.equippedOutfit), [save.equippedOutfit]);
  const monsterSpec = useMemo(() => getMonsterSpec(planet), [planet]);
  const chapterInfo = useMemo(() => getChapterInfo(planet), [planet]);
  const wordPool = useMemo(() => getWordsForPlanet(planet), [planet]);

  const nebbyMaxHp = BALANCE.nebbyMaxHp + (companion?.skill.hpBonus ?? 0);
  const introTextMy = monsterSpec.isBoss
    ? chapterInfo.story.bubbleBossMy
    : chapterInfo.story.bubbleNormalMy;

  const [question, setQuestion] = useState(null);
  const [questionSeq, setQuestionSeq] = useState(0);
  const [disabledChoices, setDisabledChoices] = useState(() => new Set());
  const [pickedIndex, setPickedIndex] = useState(null);
  const [answerLocked, setAnswerLocked] = useState(false);
  const [lastCrit, setLastCrit] = useState(false);
  const [revealedReading, setRevealedReading] = useState('');
  const [statusMessage, setStatusMessage] = useState({
    tone: 'intro',
    text: `Planet ${planet} · ${chapterInfo.story.jp.word}（${chapterInfo.story.jp.kana}）— ${introTextMy}`,
  });

  const [hud, setHud] = useState({
    nebbyHp: nebbyMaxHp,
    enemyHp: monsterSpec.maxHp,
    shieldLayers: monsterSpec.shieldLayers,
    hintsLeft: nebbyStats.hintsPerBattle + (companion?.skill.hintBonus ?? 0),
    friendShieldLeft: companion?.skill.shieldBlocks ?? 0,
    healUsed: false,
    combo: 0,
    correctCount: 0,
    wrongCount: 0,
    bestCombo: 0,
  });

  const [battleOutcome, setBattleOutcome] = useState(null);
  const [enemyBefriended, setEnemyBefriended] = useState(false);
  const savedWordStatsRef = useRef(save.wordStats);
  savedWordStatsRef.current = save.wordStats;
  const setupSnapshotRef = useRef(null);
  setupSnapshotRef.current = {
    monsterSpec,
    nebbyStats,
    companion,
    introTextMy,
  };

  const fever = hud.combo >= BALANCE.feverStreak;

  // Dev-only animation verification bar (?animTest=1) for Phase B
  // Rule 28 sprite sheet checks — never shown to players.
  const animTest =
    typeof window !== 'undefined' &&
    window.location.search.includes('animTest=1');

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const queueTimer = useCallback((fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const syncHudFromEngine = useCallback(() => {
    const b = engineRef.current;
    setHud({
      nebbyHp: b.nebbyHp,
      enemyHp: b.enemyHp,
      shieldLayers: b.shieldLayers,
      hintsLeft: b.hintsLeft,
      friendShieldLeft: b.friendShieldLeft,
      healUsed: b.healUsed,
      combo: b.combo,
      correctCount: b.correctCount,
      wrongCount: b.wrongCount,
      bestCombo: b.bestCombo,
    });
    onComboChange(b.combo);
  }, [onComboChange]);

  const loadNextQuestion = useCallback(() => {
    const b = engineRef.current;
    b.beginQuestion();
    const q = buildQuestion({
      words: wordPool,
      battle: b,
      savedWordStats: savedWordStatsRef.current,
      recentWordIds: recentIdsRef.current,
    });
    recentIdsRef.current.push(q.wordId);
    if (recentIdsRef.current.length > 12) recentIdsRef.current.shift();

    setQuestion(q);
    setQuestionSeq((n) => n + 1);
    setDisabledChoices(new Set());
    setPickedIndex(null);
    setAnswerLocked(false);
    setLastCrit(false);
    // N4 Kanji Challenge (planet >= 26): hide furigana on Kanji prompts until answered or Hint is used.
    const showInitialReading =
      planet < 26 && q.type === 'meaning' && q.promptFurigana;
    setRevealedReading(showInitialReading ? q.promptFurigana : '');
    questionStartRef.current = performance.now();
  }, [wordPool, planet]);

  // Initialize / reset battle strictly once per mount or planet change
  useEffect(() => {
    const snap = setupSnapshotRef.current;
    sessionRef.current += 1;
    clearAllTimers();
    recentIdsRef.current = [];

    const b = engineRef.current;
    b.reset({
      enemyMaxHp: snap.monsterSpec.maxHp,
      enemyShieldLayers: snap.monsterSpec.shieldLayers,
      enemyDamage: snap.monsterSpec.damage,
      hintsPerBattle: snap.nebbyStats.hintsPerBattle + (snap.companion?.skill.hintBonus ?? 0),
      damageBonus: snap.nebbyStats.damageBonus + (snap.companion?.skill.damageBonus ?? 0),
      healUnlocked: snap.nebbyStats.healUnlocked,
      friendShieldBlocks: snap.companion?.skill.shieldBlocks ?? 0,
      nebbyHpBonus: snap.companion?.skill.hpBonus ?? 0,
    });

    soundEngine.setCombo(0);
    setBattleOutcome(null);
    setEnemyBefriended(false);
    setStatusMessage({
      tone: 'intro',
      text: `${snap.monsterSpec.name}: "${snap.introTextMy}"`,
    });
    syncHudFromEngine();
    loadNextQuestion();

    return () => {
      clearAllTimers();
    };
  }, [planet, clearAllTimers, syncHudFromEngine, loadNextQuestion]);

  // Monsters fight in Devil form, then transform into Friend form on victory
  const enemyDevil = !enemyBefriended;

  const finishBattle = useCallback(
    (victory, activeSession) => {
      queueTimer(() => {
        if (sessionRef.current !== activeSession) return;
        stageRef.current?.playEndPose(victory, () => {
          if (sessionRef.current === activeSession) {
            setEnemyBefriended(true);
          }
        });
        if (victory) soundEngine.victory();
        else soundEngine.defeat();
      }, victory ? 700 : 1050);

      queueTimer(
        () => {
          if (sessionRef.current !== activeSession) return;
          const b = engineRef.current;
          const savedResult = recordBattleResult({
            victory,
            planet,
            correctCount: b.correctCount,
            wrongCount: b.wrongCount,
            bestCombo: b.bestCombo,
            wordStats: b.wordStats,
          });
          const missedLines = b.missedWordIds.slice(0, 6).map((id) => {
            const w = getWordById(id);
            return w ? `${formatWordPair(w)} = ${w.meaningMy}` : id;
          });
          onSaveUpdated(savedResult.save);
          setBattleOutcome({
            victory,
            result: savedResult,
            missedLines,
            correctCount: b.correctCount,
            wrongCount: b.wrongCount,
            bestCombo: b.bestCombo,
          });
        },
        victory ? 2700 : 2400
      );
    },
    [planet, queueTimer, onSaveUpdated]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (answerLocked || !question || disabledChoices.has(choiceIdx)) return;

      soundEngine.unlock();
      const elapsedMs = performance.now() - questionStartRef.current;
      const isCorrect = choiceIdx === question.correctIndex;
      const outcome = engineRef.current.answer(question.wordId, isCorrect, elapsedMs);
      if (!outcome.accepted) return;

      // K1: every answer feeds the Weak-Word Dojo queue.
      const dojoResult = recordMistakeAnswer(question.wordId, isCorrect);
      onSaveUpdated(dojoResult.save);

      setAnswerLocked(true);
      setPickedIndex(choiceIdx);
      setLastCrit(!!outcome.crit);
      if (question.promptFurigana) {
        setRevealedReading(question.promptFurigana);
      }

      soundEngine.setCombo(outcome.combo);
      syncHudFromEngine();
      const activeSession = sessionRef.current;
      const battleOver = outcome.phase === 'victory' || outcome.phase === 'defeat';

      if (isCorrect) {
        if (outcome.feverIgnited) soundEngine.feverIgnite();
        else if (outcome.crit) soundEngine.crit();
        else soundEngine.correct(outcome.combo);
        soundEngine.beam();
        if (outcome.shieldBroken) queueTimer(() => soundEngine.shieldBreak(), 560);
        else if (outcome.shieldCracked) queueTimer(() => soundEngine.shieldCrack(), 560);

        stageRef.current?.playNebbyAttack(outcome);

        if (outcome.phase === 'victory') {
          setStatusMessage({
            tone: 'ok',
            text: `နိုင်ပြီ! Devil → Friend 💗 (${monsterSpec.name} ကို သူငယ်ချင်းဖွဲ့နိုင်ပြီ)`,
          });
        } else if (outcome.feverIgnited) {
          setStatusMessage({
            tone: 'fever',
            text: `🔥 FEVER MODE! Damage ${outcome.damage} — shield ကို ဖောက်မယ်!`,
          });
        } else if (outcome.crit) {
          setStatusMessage({
            tone: 'crit',
            text: `⚡ CRIT! Damage ${outcome.damage} · Combo ${outcome.combo}`,
          });
        } else if (outcome.shieldBroken) {
          setStatusMessage({
            tone: 'ok',
            text: `မှန်တယ် — Combo ${outcome.combo}, Damage ${outcome.damage} · Shield ကျိုးပြီ!`,
          });
        } else {
          setStatusMessage({
            tone: 'ok',
            text: `မှန်တယ် — Combo ${outcome.combo}, Damage ${outcome.damage}${
              outcome.healed > 0 ? ` · +${outcome.healed} HP` : ''
            }`,
          });
        }
      } else {
        soundEngine.wrong();
        // 450ms correct-answer highlight first (so the word sticks),
        // then the monster counter-attacks.
        queueTimer(() => {
          if (sessionRef.current !== activeSession) return;
          stageRef.current?.playEnemyAttack(outcome);
        }, 450);

        if (outcome.friendShieldBlocked) {
          setStatusMessage({
            tone: 'shield',
            text: `🛡 ${companion?.name ?? 'Friend'} Shield ကာပေးလိုက်ပြီ! (ကျန် ${outcome.friendShieldLeft}) · ${formatWordPair(question.word)} = ${question.word.meaningMy}`,
          });
        } else if (outcome.phase === 'defeat') {
          setStatusMessage({
            tone: 'bad',
            text: `Nebby HP ကုန်ပြီ — ${formatWordPair(question.word)} = ${question.word.meaningMy}`,
          });
        } else {
          setStatusMessage({
            tone: 'bad',
            text: `မှားတယ် — ${formatWordPair(question.word)} = ${question.word.meaningMy}`,
          });
        }
      }

      if (battleOver) {
        finishBattle(outcome.phase === 'victory', activeSession);
      } else {
        queueTimer(
          () => {
            if (sessionRef.current !== activeSession) return;
            loadNextQuestion();
          },
          isCorrect ? 980 : 1450
        );
      }
    },
    [
      answerLocked,
      question,
      disabledChoices,
      monsterSpec,
      companion,
      syncHudFromEngine,
      queueTimer,
      loadNextQuestion,
      finishBattle,
      onSaveUpdated,
    ]
  );

  const handleHint = useCallback(() => {
    if (answerLocked || !question) return;
    soundEngine.unlock();
    const res = engineRef.current.useHint(
      question.correctIndex,
      question.choices.length,
      disabledChoices
    );
    if (!res.accepted || res.removedChoiceIndex === null) {
      setStatusMessage({
        tone: 'neutral',
        text:
          engineRef.current.hintsLeft <= 0
            ? 'Hint ကုန်သွားပါပြီ'
            : 'ဒီမေးခွန်းမှာ Hint သုံးပြီးပါပြီ',
      });
      return;
    }

    soundEngine.hint();
    setDisabledChoices((prev) => new Set([...prev, res.removedChoiceIndex]));
    if (planet >= 26 && question.type === 'meaning' && question.promptFurigana) {
      setRevealedReading(question.promptFurigana);
    }
    syncHudFromEngine();
    setStatusMessage({
      tone: 'neutral',
      text:
        planet >= 26 && question.type === 'meaning' && question.promptFurigana
          ? `Hint သုံးပြီ — အဖြေမှားတစ်ခု ဖယ်ပြီး ဖူရိဂါနာ ဖွင့်လိုက်ပြီ (ကျန် ${res.hintsLeft})`
          : `Hint သုံးပြီ — အဖြေမှားတစ်ခု ဖယ်လိုက်ပြီ (ကျန် ${res.hintsLeft})`,
    });
  }, [answerLocked, question, disabledChoices, planet, syncHudFromEngine]);

  const handleHeal = useCallback(() => {
    if (answerLocked) return;
    soundEngine.unlock();
    const res = engineRef.current.useHeal();
    if (!res.accepted) return;
    soundEngine.hint();
    stageRef.current?.playHeal();
    syncHudFromEngine();
    setStatusMessage({
      tone: 'ok',
      text: `💖 Nebula Heal! Nebby +${res.healed} HP`,
    });
  }, [answerLocked, syncHudFromEngine]);

  // Laptop keyboard shortcuts (1-4 / A-D, H hint, E heal, M music)
  useEffect(() => {
    function onKeyDown(e) {
      if (battleOutcome) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (key === '1' || key === 'a') handleAnswer(0);
      else if (key === '2' || key === 'b') handleAnswer(1);
      else if (key === '3' || key === 'c') handleAnswer(2);
      else if (key === '4' || key === 'd') handleAnswer(3);
      else if (key === 'h') handleHint();
      else if (key === 'e') handleHeal();
      else if (key === 'm') onToggleMusic?.();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [battleOutcome, handleAnswer, handleHint, handleHeal, onToggleMusic]);

  const nebbyHpPct = Math.max(0, Math.min(100, (hud.nebbyHp / nebbyMaxHp) * 100));
  const enemyHpPct = Math.max(0, Math.min(100, (hud.enemyHp / monsterSpec.maxHp) * 100));

  return (
    <div className={`kb-battle-layout${fever ? ' fever' : ''}`}>
      {/* Zone 2: full-bleed cosmic stage + floating HP bars */}
      <section className="kb-arena-column">
        <div className="kb-arena-stage-wrap">
          <div className="kb-hp-hud">
            <div className="kb-hp-bar nebby">
              <div className="kb-hp-label-row">
                <strong>Nebby</strong>
                <span>
                  {hud.nebbyHp} / {nebbyMaxHp}
                </span>
              </div>
              <div className="kb-hp-track">
                <div className="kb-hp-fill nebby" style={{ width: `${nebbyHpPct}%` }} />
              </div>
              {companion ? (
                <span className="kb-buff-tag">
                  {companion.skill.icon} Shield {hud.friendShieldLeft}
                </span>
              ) : null}
            </div>

            <div className="kb-hp-bar enemy">
              <div className="kb-hp-label-row">
                <strong>
                  {enemyBefriended ? '💗 ' : monsterSpec.isBoss ? '👑 ' : '👿 '}
                  {monsterSpec.name}
                  {enemyBefriended ? ' (Friend!)' : ' (Devil)'}
                </strong>
                <span>
                  {hud.enemyHp} / {monsterSpec.maxHp}
                </span>
              </div>
              <div className="kb-hp-track">
                <div className="kb-hp-fill enemy" style={{ width: `${enemyHpPct}%` }} />
              </div>
              <div
                className="kb-shield-orbs"
                aria-label={`Enemy shield layers: ${hud.shieldLayers}`}
              >
                {Array.from({ length: monsterSpec.shieldLayers }, (_, i) => (
                  <span
                    key={i}
                    className={`kb-shield-orb ${i < hud.shieldLayers ? 'active' : 'broken'}`}
                  />
                ))}
                <span className="kb-shield-label">
                  {hud.shieldLayers > 0
                    ? `Shield ${hud.shieldLayers}${fever ? ' · 🔥 pierce!' : ''}`
                    : 'Unshielded'}
                </span>
              </div>
            </div>
          </div>

          <SpriteStage
            ref={stageRef}
            outfitPrefix={outfit?.texturePrefix || 'nebby'}
            companionSprite={companion?.sprite ?? null}
            enemySprite={monsterSpec.sprite}
            isBoss={monsterSpec.isBoss}
            shieldLayers={hud.shieldLayers}
            friendShieldLeft={hud.friendShieldLeft}
            enemyDevil={enemyDevil}
            fever={fever}
          />
        </div>

        <div className={`kb-status-bar ${statusMessage.tone}`} role="status" aria-live="polite">
          {statusMessage.text}
        </div>
      </section>

      {/* Zones 3-5: word card + speed bar, 2x2 answers, utility row */}
      <section className="kb-command-column">
        {question ? (
          <div className="kb-question-card">
            <div className="kb-q-head">
              <span className="kb-q-type-pill">{question.typeLabelMy}</span>
              {fever ? <span className="kb-fever-pill">🔥 FEVER x{hud.combo}</span> : null}
              <button
                type="button"
                className="kb-audio-btn"
                aria-label="Listen to the word"
                title="အသံနားထောင်မယ်"
                onClick={() => speakJapanese(question.word.kana || question.word.japanese)}
              >
                🔊
              </button>
            </div>

            <div className="kb-q-body">
              {revealedReading ? (
                <div className="kb-q-furigana">{revealedReading}</div>
              ) : null}
              <div className={`kb-q-prompt ${question.type === 'reverse' ? 'mm' : 'jp'}`}>
                {question.prompt}
              </div>
              <p className="kb-q-instruction">{question.instructionMy}</p>
            </div>

            <div
              className={`kb-speedbar${answerLocked ? ' locked' : ''}${lastCrit ? ' crit' : ''}`}
              aria-hidden="true"
            >
              <span className="kb-speedbar-crit-zone" />
              <div
                key={questionSeq}
                className="kb-speedbar-fill"
                style={{ animationDuration: `${BALANCE.speedBarMs}ms` }}
              />
              <span className="kb-speedbar-label">⚡ CRIT</span>
            </div>
          </div>
        ) : null}

        {question ? (
          <div className="kb-options-grid">
            {question.choices.map((choiceText, idx) => {
              const isDisabledByHint = disabledChoices.has(idx);
              const showResult = answerLocked;
              const isCorrectChoice = idx === question.correctIndex;
              const isWrongPick = showResult && idx === pickedIndex && !isCorrectChoice;

              let stateClass = '';
              if (showResult) {
                if (isCorrectChoice) stateClass = 'correct';
                else if (isWrongPick) stateClass = 'wrong';
              } else if (isDisabledByHint) {
                stateClass = 'eliminated';
              }

              const furigana = question.choiceFurigana?.[idx];

              return (
                <button
                  key={`${question.wordId}-${idx}`}
                  type="button"
                  disabled={answerLocked || isDisabledByHint}
                  className={`kb-option-btn tone-${idx} ${stateClass}`}
                  onClick={() => handleAnswer(idx)}
                >
                  <span className="kb-option-badge">
                    {showResult && isCorrectChoice
                      ? '✓'
                      : isWrongPick
                        ? '✕'
                        : OPTION_LETTERS[idx]}
                  </span>
                  <span className="kb-option-content">
                    {furigana ? <span className="kb-option-ruby">{furigana}</span> : null}
                    <span className="kb-option-text">{choiceText}</span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="kb-utility-row">
          <button
            type="button"
            className="kb-tool-btn hint"
            disabled={answerLocked || hud.hintsLeft <= 0 || disabledChoices.size > 0}
            onClick={handleHint}
          >
            💡 Hint ({hud.hintsLeft})
          </button>
          {nebbyStats.healUnlocked ? (
            <button
              type="button"
              className="kb-tool-btn heal"
              disabled={answerLocked || hud.healUsed || hud.nebbyHp >= nebbyMaxHp}
              onClick={handleHeal}
            >
              💖 Heal
            </button>
          ) : null}
        </div>

        {animTest ? (
          <div className="kb-animtest-bar" aria-label="Animation test triggers">
            <span className="kb-animtest-label">animTest</span>
            <button
              type="button"
              className="kb-animtest-btn"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.beam();
                stageRef.current?.playNebbyAttack({
                  damage: 12, crit: false, fever: false, phase: 'feedback',
                  shieldCracked: false, shieldBroken: false, healed: 0,
                });
              }}
            >
              Nebby Atk
            </button>
            <button
              type="button"
              className="kb-animtest-btn"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.crit();
                soundEngine.beam();
                stageRef.current?.playNebbyAttack({
                  damage: 18, crit: true, fever: false, phase: 'feedback',
                  shieldCracked: false, shieldBroken: false, healed: 0,
                });
              }}
            >
              CRIT
            </button>
            <button
              type="button"
              className="kb-animtest-btn"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.feverIgnite();
                soundEngine.beam();
                stageRef.current?.playNebbyAttack({
                  damage: 24, crit: false, fever: true, phase: 'feedback',
                  shieldCracked: true, shieldBroken: false, healed: 0,
                });
              }}
            >
              Fever
            </button>
            <button
              type="button"
              className="kb-animtest-btn"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.wrong();
                stageRef.current?.playEnemyAttack({
                  damage: 8, friendShieldBlocked: false, phase: 'feedback',
                });
              }}
            >
              Enemy Atk
            </button>
            <button
              type="button"
              className="kb-animtest-btn"
              onClick={() => {
                soundEngine.unlock();
                if (enemyBefriended) {
                  setEnemyBefriended(false);
                } else {
                  soundEngine.victory();
                  stageRef.current?.playEndPose(true, () =>
                    setEnemyBefriended(true)
                  );
                }
              }}
            >
              Devil→Friend
            </button>
            <button
              type="button"
              className="kb-animtest-btn"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.defeat();
                stageRef.current?.playEndPose(false);
              }}
            >
              Defeat
            </button>
          </div>
        ) : null}

        <div className="kb-shortcuts-bar" aria-hidden="true">
          <span>
            <kbd>1–4</kbd> Answer
          </span>
          <span>
            <kbd>H</kbd> Hint
          </span>
          {nebbyStats.healUnlocked ? (
            <span>
              <kbd>E</kbd> Heal
            </span>
          ) : null}
          <span>
            <kbd>M</kbd> Music
          </span>
        </div>
      </section>

      {battleOutcome ? (
        <ResultModal
          victory={battleOutcome.victory}
          planet={planet}
          correctCount={battleOutcome.correctCount}
          wrongCount={battleOutcome.wrongCount}
          bestCombo={battleOutcome.bestCombo}
          result={battleOutcome.result}
          missedLines={battleOutcome.missedLines}
          onHome={onExitMap}
          onReplay={() => onPlayPlanet(planet)}
          onPlayAgain={() => {
            const nextP =
              battleOutcome.victory && battleOutcome.result.newlyUnlockedPlanet
                ? battleOutcome.result.newlyUnlockedPlanet
                : planet;
            onPlayPlanet(nextP);
          }}
        />
      ) : null}
    </div>
  );
}
