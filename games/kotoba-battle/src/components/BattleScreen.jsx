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
  getLevel,
  recordBattleResult,
} from '../engine/saveStore.js';
import { soundEngine } from '../engine/soundEngine.js';
import ArenaStage from '../phaser/ArenaStage.jsx';
import ResultModal from './ResultModal.jsx';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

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
  const arenaRef = useRef(null);
  const timersRef = useRef([]);
  const recentIdsRef = useRef([]);
  const sessionRef = useRef(0);

  const level = getLevel(save.xp);
  const nebbyStats = useMemo(() => getNebbyStats(level), [level]);
  const companion = useMemo(() => findFriend(save.companionId), [save.companionId]);
  const monsterSpec = useMemo(() => getMonsterSpec(planet), [planet]);
  const chapterInfo = useMemo(() => getChapterInfo(planet), [planet]);
  const wordPool = useMemo(() => getWordsForPlanet(planet), [planet]);

  const nebbyMaxHp = BALANCE.nebbyMaxHp + (companion?.skill.hpBonus ?? 0);
  const introTextMy = monsterSpec.isBoss
    ? chapterInfo.story.bubbleBossMy
    : chapterInfo.story.bubbleNormalMy;

  const [question, setQuestion] = useState(null);
  const [disabledChoices, setDisabledChoices] = useState(() => new Set());
  const [pickedIndex, setPickedIndex] = useState(null);
  const [answerLocked, setAnswerLocked] = useState(false);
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
    shieldBreakUsed: false,
    healUsed: false,
    combo: 0,
    correctCount: 0,
    wrongCount: 0,
    bestCombo: 0,
  });

  const [battleOutcome, setBattleOutcome] = useState(null);
  const savedWordStatsRef = useRef(save.wordStats);
  savedWordStatsRef.current = save.wordStats;
  const setupSnapshotRef = useRef(null);
  setupSnapshotRef.current = {
    monsterSpec,
    nebbyStats,
    companion,
    introTextMy,
  };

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
      shieldBreakUsed: b.shieldBreakUsed,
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
    setDisabledChoices(new Set());
    setPickedIndex(null);
    setAnswerLocked(false);
    setRevealedReading(q.type === 'meaning' && q.promptFurigana ? q.promptFurigana : '');
  }, [wordPool]);

  // Initialize / reset battle strictly once per mount or planet change (never on end-of-battle save update)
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
      shieldBreakUnlocked: snap.nebbyStats.shieldBreakUnlocked,
      healUnlocked: snap.nebbyStats.healUnlocked,
      friendShieldBlocks: snap.companion?.skill.shieldBlocks ?? 0,
      nebbyHpBonus: snap.companion?.skill.hpBonus ?? 0,
    });

    soundEngine.setCombo(0);
    setBattleOutcome(null);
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

  const enemyDevil =
    monsterSpec.isBoss &&
    (hud.shieldLayers === 0 || hud.enemyHp <= Math.round(monsterSpec.maxHp * 0.5));

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (answerLocked || !question || disabledChoices.has(choiceIdx)) return;

      soundEngine.unlock();
      const isCorrect = choiceIdx === question.correctIndex;
      const outcome = engineRef.current.answer(question.wordId, isCorrect);
      if (!outcome.accepted) return;

      setAnswerLocked(true);
      setPickedIndex(choiceIdx);
      if (question.promptFurigana) {
        setRevealedReading(question.promptFurigana);
      }

      soundEngine.setCombo(outcome.combo);
      syncHudFromEngine();

      const nextEnemyHp = engineRef.current.enemyHp;
      const nextShield = engineRef.current.shieldLayers;
      const nextDevil =
        monsterSpec.isBoss &&
        (nextShield === 0 || nextEnemyHp <= Math.round(monsterSpec.maxHp * 0.5));

      if (isCorrect) {
        soundEngine.correct(outcome.combo);
        arenaRef.current?.playNebbyAttack({
          ...outcome,
          shieldLayers: nextShield,
          enemyDevil: nextDevil,
        });

        if (outcome.phase === 'victory') {
          setStatusMessage({
            tone: 'ok',
            text: `နိုင်ပြီ — ${monsterSpec.name} ကို အနိုင်ရပြီ (မှန် ${engineRef.current.correctCount} · Best Combo ${engineRef.current.bestCombo})`,
          });
        } else if (outcome.shieldBroken) {
          setStatusMessage({
            tone: 'ok',
            text: `မှန်တယ် — Combo ${outcome.combo}, Damage ${outcome.damage} · Shield ကျိုးပြီ!`,
          });
        } else if (outcome.shieldCracked) {
          setStatusMessage({
            tone: 'ok',
            text: `မှန်တယ် — Combo ${outcome.combo}, Damage ${outcome.damage} · Shield အက်ပြီ`,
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
        arenaRef.current?.playEnemyAttack({
          damage: outcome.damage,
          friendShieldBlocked: outcome.friendShieldBlocked,
          friendShieldLeft: outcome.friendShieldLeft,
        });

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

      const activeSession = sessionRef.current;
      if (outcome.phase === 'victory' || outcome.phase === 'defeat') {
        const victory = outcome.phase === 'victory';
        queueTimer(() => {
          if (sessionRef.current !== activeSession) return;
          arenaRef.current?.playEndPose(victory);
        }, 720);

        queueTimer(() => {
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
        }, 1650);
      } else {
        queueTimer(() => {
          if (sessionRef.current !== activeSession) return;
          loadNextQuestion();
        }, 1250);
      }
    },
    [
      answerLocked,
      question,
      disabledChoices,
      monsterSpec,
      companion,
      planet,
      syncHudFromEngine,
      queueTimer,
      onSaveUpdated,
      loadNextQuestion,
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
    syncHudFromEngine();
    setStatusMessage({
      tone: 'neutral',
      text: `Hint သုံးပြီ — အဖြေမှားတစ်ခု ဖယ်လိုက်ပြီ (ကျန် ${res.hintsLeft})`,
    });
  }, [answerLocked, question, disabledChoices, syncHudFromEngine]);

  const handleShieldBreak = useCallback(() => {
    if (answerLocked) return;
    soundEngine.unlock();
    const res = engineRef.current.useShieldBreak();
    if (!res.accepted) return;
    arenaRef.current?.playSkillBreak({
      ...res,
      shieldLayers: engineRef.current.shieldLayers,
    });
    syncHudFromEngine();
    setStatusMessage({
      tone: 'shield',
      text: res.shieldBroken ? '🛡 Shield Break! အကာအကွယ် ကျိုးပြီ!' : '🛡 Shield Break သုံးပြီ!',
    });
  }, [answerLocked, syncHudFromEngine]);

  const handleHeal = useCallback(() => {
    if (answerLocked) return;
    soundEngine.unlock();
    const res = engineRef.current.useHeal();
    if (!res.accepted) return;
    soundEngine.hint();
    arenaRef.current?.playSkillHeal(res);
    syncHudFromEngine();
    setStatusMessage({
      tone: 'ok',
      text: `💚 Nebula Heal! Nebby +${res.healed} HP`,
    });
  }, [answerLocked, syncHudFromEngine]);

  // Laptop keyboard shortcuts (1-4 / A-D, H hint, Q shield break, E heal, M music)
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
      else if (key === 'q') handleShieldBreak();
      else if (key === 'e') handleHeal();
      else if (key === 'm') onToggleMusic?.();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [battleOutcome, handleAnswer, handleHint, handleShieldBreak, handleHeal, onToggleMusic]);

  const nebbyHpPct = Math.max(0, Math.min(100, (hud.nebbyHp / nebbyMaxHp) * 100));
  const enemyHpPct = Math.max(0, Math.min(100, (hud.enemyHp / monsterSpec.maxHp) * 100));

  return (
    <div className="kb-battle-layout">
      {/* LEFT / TOP: Phaser Battle Stage + HP Bars + Feedback */}
      <section className="kb-arena-column">
        <div className="kb-arena-panel">
          {/* Crisp HTML HP / Shield HUD anchored safely at top inside arena */}
          <div className="kb-hp-hud">
            <div className="kb-hp-card nebby">
              <div className="kb-hp-label-row">
                <strong>Nebby</strong>
                <span>{hud.nebbyHp} / {nebbyMaxHp}</span>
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

            <div className="kb-hp-card enemy">
              <div className="kb-hp-label-row">
                <strong>
                  {monsterSpec.isBoss ? '👑 ' : ''}
                  {monsterSpec.name}
                  {enemyDevil ? ' (Devil)' : ''}
                </strong>
                <span>{hud.enemyHp} / {monsterSpec.maxHp}</span>
              </div>
              <div className="kb-hp-track">
                <div className="kb-hp-fill enemy" style={{ width: `${enemyHpPct}%` }} />
              </div>
              <div className="kb-shield-orbs" aria-label={`Enemy shield layers: ${hud.shieldLayers}`}>
                {Array.from({ length: monsterSpec.shieldLayers }, (_, i) => (
                  <span
                    key={i}
                    className={`kb-shield-orb ${i < hud.shieldLayers ? 'active' : 'broken'}`}
                  />
                ))}
                <span className="kb-shield-label">
                  {hud.shieldLayers > 0 ? `Shield ${hud.shieldLayers}` : 'Unshielded (2× DMG)'}
                </span>
              </div>
            </div>
          </div>

          <ArenaStage
            ref={arenaRef}
            outfitId={save.equippedOutfit}
            companionId={save.companionId}
            enemySprite={monsterSpec.sprite}
            isBoss={monsterSpec.isBoss}
            shieldLayers={hud.shieldLayers}
            friendShieldLeft={hud.friendShieldLeft}
            enemyDevil={enemyDevil}
          />
        </div>

        {/* Dedicated Status / Feedback Bar (zero overlap with sprites/bubbles) */}
        <div className={`kb-status-bar ${statusMessage.tone}`} role="status" aria-live="polite">
          {statusMessage.text}
        </div>
      </section>

      {/* RIGHT / BOTTOM: Question Card + Skills + 2x2 Options */}
      <section className="kb-command-column">
        {question ? (
          <div className="kb-question-card">
            <div className="kb-q-header">
              <span className="kb-q-type-pill">{question.typeLabelMy}</span>
              <div className="kb-q-tools">
                <button
                  type="button"
                  className="kb-tool-btn hint"
                  disabled={answerLocked || hud.hintsLeft <= 0 || disabledChoices.size > 0}
                  onClick={handleHint}
                >
                  💡 Hint {hud.hintsLeft}
                </button>
                {nebbyStats.shieldBreakUnlocked ? (
                  <button
                    type="button"
                    className="kb-tool-btn skill"
                    disabled={answerLocked || hud.shieldBreakUsed || hud.shieldLayers <= 0}
                    onClick={handleShieldBreak}
                  >
                    🛡 Break
                  </button>
                ) : null}
                {nebbyStats.healUnlocked ? (
                  <button
                    type="button"
                    className="kb-tool-btn heal"
                    disabled={answerLocked || hud.healUsed || hud.nebbyHp >= nebbyMaxHp}
                    onClick={handleHeal}
                  >
                    💚 Heal
                  </button>
                ) : null}
              </div>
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

        <div className="kb-shortcuts-bar" aria-hidden="true">
          <span><kbd>1–4</kbd> Answer</span>
          <span><kbd>H</kbd> Hint</span>
          {nebbyStats.shieldBreakUnlocked ? <span><kbd>Q</kbd> Break</span> : null}
          {nebbyStats.healUnlocked ? <span><kbd>E</kbd> Heal</span> : null}
          <span><kbd>M</kbd> Music</span>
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
