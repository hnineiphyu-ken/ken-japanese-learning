import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_WORDS, buildQuestion, formatWordPair } from '../engine/battleEngine.js';
import { BALANCE, MONSTER_TIERS } from '../engine/gameConfig.js';
import {
  findFriend,
  findOutfit,
  calcEndlessXp,
  recordEndlessResult,
  recordMistakeAnswer,
} from '../engine/saveStore.js';
import { soundEngine } from '../engine/soundEngine.js';
import SpriteStage from '../stage/SpriteStage.jsx';
import AudioReplayButton from './AudioReplayButton.jsx';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const HITS_PER_MONSTER = 5; // 5 correct hits defeat a monster -> next tier

// K2 Endless Nebula: 3-heart survival duel. Unlocked N5 + N4 words
// mixed; monster tier escalates every defeated monster (5 correct
// hits), cycling all 10 tiers with a rising wave level. Speed-crit
// (<2.5s, x1.5) and Fever (3-streak, x2) multiply the score.
export default function EndlessScreen({ save, onSaveUpdated, onExitMap, onComboChange }) {
  const outfit = useMemo(() => findOutfit(save.equippedOutfit), [save.equippedOutfit]);
  const companion = useMemo(() => findFriend(save.companionId), [save.companionId]);
  const pool = useMemo(() => {
    const n5Max = save.unlockedPlanet ?? 1;
    const n4Max = save.unlockedPlanetN4 ?? 26;
    const words = ALL_WORDS.filter(
      (w) => w.lesson <= n5Max || (w.lesson >= 26 && w.lesson <= n4Max)
    );
    return words.length >= 4 ? words : ALL_WORDS;
  }, [save.unlockedPlanet, save.unlockedPlanetN4]);

  const testGameOver =
    typeof window !== 'undefined' &&
    window.location.search.includes('endlessTest=gameover');

  const [hearts, setHearts] = useState(testGameOver ? 0 : 3);
  const [score, setScore] = useState(testGameOver ? 1250 : 0);
  const [streak, setStreak] = useState(0);
  const [bestStreakRun, setBestStreakRun] = useState(testGameOver ? 7 : 0);
  const [wins, setWins] = useState(testGameOver ? 2 : 0); // monsters defeated
  const [monsterHp, setMonsterHp] = useState(HITS_PER_MONSTER);
  const [correctCount, setCorrectCount] = useState(testGameOver ? 12 : 0);
  const [xpGained, setXpGained] = useState(null);
  const [leveledUp, setLeveledUp] = useState(false);
  // Companion friend-shield: blocks the first heart loss each run.
  const [shieldLeft, setShieldLeft] = useState(companion ? 1 : 0);
  const [gameOver, setGameOver] = useState(testGameOver);
  const [newBest, setNewBest] = useState(false);
  const [question, setQuestion] = useState(null);
  const [questionSeq, setQuestionSeq] = useState(0);
  const [pickedIndex, setPickedIndex] = useState(null);
  const [locked, setLocked] = useState(false);
  const [lastCrit, setLastCrit] = useState(false);
  const [status, setStatus] = useState({
    tone: 'neutral',
    text: '🌌 Endless Nebula — အသက် ၃ လုံး၊ မှားရင် ၁ လုံး လျော့မယ်!',
  });

  const stageRef = useRef(null);
  const timersRef = useRef([]);
  const recentIdsRef = useRef([]);
  const questionStartRef = useRef(0);
  const savedRef = useRef(false);

  const tierIndex = wins % MONSTER_TIERS.length;
  const wave = Math.floor(wins / MONSTER_TIERS.length) + 1;
  const tier = MONSTER_TIERS[tierIndex];
  const fever = streak >= BALANCE.feverStreak;

  const queueTimer = useCallback((fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(
    () => () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      soundEngine.setCombo(0);
      onComboChange?.(0);
    },
    [onComboChange]
  );

  const loadQuestion = useCallback(() => {
    const q = buildQuestion({
      words: pool,
      battle: { reviewWordIds: [] },
      savedWordStats: save.wordStats,
      recentWordIds: recentIdsRef.current,
    });
    recentIdsRef.current = [...recentIdsRef.current.slice(-9), q.wordId];
    setQuestion(q);
    setQuestionSeq((n) => n + 1);
    setPickedIndex(null);
    setLocked(false);
    setLastCrit(false);
    questionStartRef.current = performance.now();
  }, [pool, save.wordStats]);

  useEffect(() => {
    if (!testGameOver) loadQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finishRun = useCallback(
    (finalScore, finalBestStreak, finalCorrect, finalWins) => {
      if (savedRef.current) return;
      savedRef.current = true;
      const result = recordEndlessResult({
        score: finalScore,
        streak: finalBestStreak,
        correctCount: finalCorrect,
        wins: finalWins,
      });
      setXpGained(result.xpGained);
      setLeveledUp(result.leveledUp);
      setNewBest(result.isNewBestScore || result.isNewBestStreak);
      onSaveUpdated?.(result.save);
      soundEngine.defeat();
    },
    [onSaveUpdated]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (locked || gameOver || !question) return;
      soundEngine.unlock();
      const elapsedMs = performance.now() - questionStartRef.current;
      const isCorrect = choiceIdx === question.correctIndex;
      setPickedIndex(choiceIdx);
      setLocked(true);

      const dojoResult = recordMistakeAnswer(question.wordId, isCorrect);
      onSaveUpdated?.(dojoResult.save);

      if (isCorrect) {
        const nextStreak = streak + 1;
        const crit = elapsedMs < BALANCE.critWindowMs;
        const isFever = nextStreak >= BALANCE.feverStreak;
        const multiplier =
          (crit ? BALANCE.critMultiplier : 1) *
          (isFever ? BALANCE.feverMultiplier : 1);
        const gained = Math.round((100 + tierIndex * 10) * multiplier);
        const nextScore = score + gained;
        const nextBestStreak = Math.max(bestStreakRun, nextStreak);
        const nextMonsterHp = monsterHp - 1;
        const monsterDown = nextMonsterHp <= 0;

        setStreak(nextStreak);
        setBestStreakRun(nextBestStreak);
        setScore(nextScore);
        setCorrectCount((n) => n + 1);
        setLastCrit(crit);
        onComboChange?.(nextStreak);
        soundEngine.setCombo(nextStreak);
        if (nextStreak === BALANCE.feverStreak) soundEngine.feverIgnite();
        else if (isFever) soundEngine.feverChime(nextStreak);
        else if (crit) soundEngine.crit();
        else soundEngine.correct(nextStreak);
        soundEngine.beam();

        stageRef.current?.playNebbyAttack({
          damage: gained,
          crit,
          fever: isFever,
          phase: monsterDown ? 'victory' : 'feedback',
          shieldCracked: false,
          shieldBroken: false,
          healed: 0,
        });

        if (monsterDown) {
          const nextWins = wins + 1;
          const nextTier = MONSTER_TIERS[nextWins % MONSTER_TIERS.length];
          setStatus({
            tone: 'ok',
            text: `🎉 ${tier.name} ကို နိုင်ပြီ! +${gained} · နောက် ${nextTier.name} လာမယ်`,
          });
          queueTimer(() => {
            setWins(nextWins);
            setMonsterHp(HITS_PER_MONSTER);
            loadQuestion();
          }, 1150);
        } else {
          setMonsterHp(nextMonsterHp);
          setStatus({
            tone: isFever ? 'fever' : crit ? 'crit' : 'ok',
            text: `${crit ? '⚡ CRIT! ' : ''}${isFever ? '🔥 FEVER! ' : ''}+${gained} · ${formatWordPair(question.word)} = ${question.word.meaningMy}`,
          });
          queueTimer(loadQuestion, 950);
        }
        return;
      }

      // Wrong: companion shield blocks the first heart loss per run;
      // otherwise lose a heart. Streak resets either way.
      const shieldBlocked = shieldLeft > 0;
      if (shieldBlocked) setShieldLeft(0);
      const nextHearts = shieldBlocked ? hearts : hearts - 1;
      setHearts(nextHearts);
      setStreak(0);
      onComboChange?.(0);
      soundEngine.setCombo(0);
      soundEngine.wrong();
      stageRef.current?.playEnemyAttack({
        damage: 1,
        phase: nextHearts <= 0 ? 'defeat' : 'feedback',
        friendShieldBlocked: shieldBlocked,
      });
      setStatus({
        tone: shieldBlocked ? 'ok' : 'bad',
        text: shieldBlocked
          ? `🛡 ${companion?.name ?? 'Friend'} Shield ကာပေးလိုက်ပြီ! အသက်မလျော့ဘူး · ${formatWordPair(question.word)} = ${question.word.meaningMy}`
          : `💔 မှားတယ် — ${formatWordPair(question.word)} = ${question.word.meaningMy} (Dojo queue ထဲ ဝင်သွားပြီ)`,
      });
      if (nextHearts <= 0) {
        queueTimer(() => {
          setGameOver(true);
          finishRun(score, bestStreakRun, correctCount, wins);
        }, 1150);
      } else {
        queueTimer(loadQuestion, 1150);
      }
    },
    [
      locked, gameOver, question, streak, score, bestStreakRun, monsterHp,
      wins, hearts, shieldLeft, companion, correctCount, tier, tierIndex, loadQuestion, queueTimer, finishRun,
      onSaveUpdated, onComboChange,
    ]
  );

  const handleRetry = useCallback(() => {
    soundEngine.unlock();
    soundEngine.tap();
    savedRef.current = false;
    recentIdsRef.current = [];
    setHearts(3);
    setScore(0);
    setStreak(0);
    setBestStreakRun(0);
    setWins(0);
    setMonsterHp(HITS_PER_MONSTER);
    setCorrectCount(0);
    setXpGained(null);
    setLeveledUp(false);
    setShieldLeft(companion ? 1 : 0);
    setGameOver(false);
    setNewBest(false);
    setStatus({ tone: 'neutral', text: '🌌 Endless Nebula — အသက် ၃ လုံး၊ မှားရင် ၁ လုံး လျော့မယ်!' });
    onComboChange?.(0);
    loadQuestion();
  }, [loadQuestion, onComboChange, companion]);

  const bestScore = Math.max(save.bestEndlessScore ?? 0, gameOver ? score : 0);
  const bestStreak = Math.max(save.bestEndlessStreak ?? 0, bestStreakRun);

  return (
    <div className={`kb-battle-layout kb-endless-layout${fever ? ' fever' : ''}`}>
      <div className="kb-endless-hud" aria-label="Endless Nebula HUD">
        <span className="kb-endless-hearts" aria-label={`${hearts} hearts left`}>
          {'❤️'.repeat(Math.max(0, hearts))}
          {'🖤'.repeat(Math.max(0, 3 - hearts))}
        </span>
        {companion ? (
          <span
            className={`kb-endless-shield${shieldLeft > 0 ? ' ready' : ' used'}`}
            aria-label={shieldLeft > 0 ? 'Friend shield ready' : 'Friend shield used'}
          >
            🛡 {shieldLeft > 0 ? 'Shield' : 'Shield ✕'}
          </span>
        ) : null}
        <span className="kb-endless-score">⭐ {score}</span>
        <span className="kb-endless-streak">
          {fever ? '🔥' : '✨'} Streak {streak}
        </span>
        <span className="kb-endless-best">🏆 Best {bestScore}</span>
      </div>

      <section className="kb-arena-column">
        <div className="kb-arena-stage-wrap">
          <div className="kb-hp-hud">
            <div className="kb-hp-bar nebby">
              <div className="kb-hp-label-row">
                <strong>Nebby</strong>
                <span>Wave {wave}</span>
              </div>
              <div className="kb-hp-track">
                <div
                  className="kb-hp-fill nebby"
                  style={{ width: `${(Math.max(0, hearts) / 3) * 100}%` }}
                />
              </div>
            </div>
            <div className="kb-hp-bar enemy">
              <div className="kb-hp-label-row">
                <strong>👿 {tier.name}</strong>
                <span>
                  {monsterHp} / {HITS_PER_MONSTER} hits
                </span>
              </div>
              <div className="kb-hp-track">
                <div
                  className="kb-hp-fill enemy"
                  style={{ width: `${(monsterHp / HITS_PER_MONSTER) * 100}%` }}
                />
              </div>
              <div className="kb-shield-orbs">
                <span className="kb-shield-label">
                  Tier {tierIndex + 1}/10 · နိုင်ပြီး {wins}
                </span>
              </div>
            </div>
          </div>
          <SpriteStage
            ref={stageRef}
            outfitPrefix={outfit?.texturePrefix || 'nebby'}
            companionSprite={companion?.sprite ?? null}
            enemySprite={tier.sprite}
            isBoss={tierIndex === MONSTER_TIERS.length - 1}
            shieldLayers={0}
            friendShieldLeft={shieldLeft}
            enemyDevil
            fever={fever}
          />
        </div>
        <div className={`kb-status-bar ${status.tone}`} role="status" aria-live="polite">
          {gameOver ? '💀 Game Over — Nebula ထဲမှာ ကျဆုံးသွားပြီ' : status.text}
        </div>
      </section>

      {gameOver ? (
        <section className="kb-endless-gameover" aria-label="Game over">
          <div className="kb-endless-gameover-icon">🌌</div>
          <h2>Game Over</h2>
          {newBest ? <p className="kb-endless-newbest">🎉 စံချိန်အသစ်!</p> : null}
          <div className="kb-endless-results">
            <span>⭐ Score <strong>{score}</strong></span>
            <span>🏆 Best <strong>{bestScore}</strong></span>
            <span>🔥 Best Streak <strong>{bestStreak}</strong></span>
            <span>👿 နိုင်ပြီး <strong>{wins}</strong></span>
            <span>
              ✨ XP{' '}
              <strong>
                +{xpGained ?? calcEndlessXp({ correctCount, wins })}
              </strong>
              {leveledUp ? ' · 🎉 Level Up!' : ''}
            </span>
          </div>
          <div className="kb-endless-actions">
            <button type="button" className="kb-play-pill" onClick={handleRetry}>
              🔁 Retry
            </button>
            <button type="button" className="kb-tool-btn" onClick={onExitMap}>
              ← Map ပြန်မယ်
            </button>
          </div>
        </section>
      ) : question ? (
        <section className="kb-command-column">
          <div className="kb-question-card">
            <div className="kb-q-head">
              <span className="kb-q-type-pill">{question.typeLabelMy}</span>
              <span className="kb-q-type-pill">Lesson {question.word.lesson}</span>
              {fever ? <span className="kb-fever-pill">🔥 FEVER x{streak}</span> : null}
              <AudioReplayButton question={question} locked={locked} />
            </div>
            <div className="kb-q-body">
              {question.type === 'meaning' && question.promptFurigana ? (
                <div className="kb-q-furigana">{question.promptFurigana}</div>
              ) : null}
              <div className={`kb-q-prompt ${question.type === 'reverse' ? 'mm' : 'jp'}`}>
                {question.prompt}
              </div>
              <p className="kb-q-instruction">{question.instructionMy}</p>
            </div>
            <div
              className={`kb-speedbar${locked ? ' locked' : ''}${lastCrit ? ' crit' : ''}`}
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

          <div className="kb-options-grid">
            {question.choices.map((choiceText, idx) => {
              const isCorrectChoice = idx === question.correctIndex;
              const isWrongPick = locked && idx === pickedIndex && !isCorrectChoice;
              let stateClass = '';
              if (locked) {
                if (isCorrectChoice) stateClass = 'correct';
                else if (isWrongPick) stateClass = 'wrong';
              }
              const furigana = question.choiceFurigana?.[idx];
              return (
                <button
                  key={`${question.wordId}-${idx}`}
                  type="button"
                  disabled={locked}
                  className={`kb-option-btn tone-${idx} ${stateClass}`}
                  onClick={() => handleAnswer(idx)}
                >
                  <span className="kb-option-badge">
                    {locked && isCorrectChoice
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
          <p className="kb-endless-foot">
            မှန်ပြီး {correctCount} · ⚡ မြန်ရင် x1.5 · 🔥 ၃ ဆက်တိုက် Fever x2
          </p>
        </section>
      ) : null}
    </div>
  );
}
