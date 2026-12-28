import { RAW_VOCAB } from '../data/vocab.js';
import { RAW_VOCAB_N4 } from '../data/vocabN4.js';
import { BALANCE, getComboDamage } from './gameConfig.js';

const KANJI_RE = /[\u4e00-\u9fff]/;

function normalizeMeaningText(text) {
  // Ensure clean spacing between Latin tokens and Myanmar script (e.g. Kobeဆေးရုံ -> Kobe ဆေးရုံ)
  return String(text || '')
    .replace(/([A-Za-z0-9])([\u1000-\u109F])/g, '$1 $2')
    .replace(/([\u1000-\u109F])([A-Za-z])/g, '$1 $2')
    .trim();
}

export const ALL_WORDS = [...RAW_VOCAB, ...RAW_VOCAB_N4].map(
  ([lesson, japanese, kana, meaningMy], idx) => ({
    id: `l${lesson}-${idx}`,
    japanese,
    kana,
    meaningMy: normalizeMeaningText(meaningMy),
    category: `lesson-${lesson}`,
    lesson,
    hasKanji: KANJI_RE.test(japanese),
  })
);

const WORD_MAP = new Map(ALL_WORDS.map((w) => [w.id, w]));

export function getWordsForPlanet(planet) {
  const p = Math.min(50, Math.max(1, Math.floor(planet || 1)));
  if (p >= 26) {
    return ALL_WORDS.filter((w) => w.lesson >= 26 && w.lesson <= p);
  }
  return ALL_WORDS.filter((w) => w.lesson >= 1 && w.lesson <= p);
}

export function getWordById(wordId) {
  return WORD_MAP.get(wordId) ?? null;
}

export function formatWordPair(word) {
  if (!word) return '';
  return word.hasKanji && word.kana !== word.japanese
    ? `${word.japanese}（${word.kana}）`
    : word.japanese;
}

function shuffleList(items, rng = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickNextWord(pool, battle, savedWordStats, recentWordIds, rng) {
  const lastTwo = new Set(recentWordIds.slice(-2));
  const recentSet = new Set(recentWordIds);

  // 1. Prioritize missed words from current battle (~50% chance when available)
  const retrySet = new Set(battle.reviewWordIds);
  const retryCandidates = pool.filter((w) => retrySet.has(w.id) && !lastTwo.has(w.id));
  if (retryCandidates.length > 0 && rng() < 0.5) {
    return retryCandidates[Math.floor(rng() * retryCandidates.length)];
  }

  // 2. Prioritize current planet's newly introduced lesson & previously weak words gently
  const nonRecent = pool.filter((w) => !recentSet.has(w.id));
  const candidates = nonRecent.length > 0 ? nonRecent : pool;

  if (savedWordStats && rng() < 0.35) {
    const weakPool = candidates.filter((w) => {
      const st = savedWordStats[w.id];
      return st && st.wrong > st.correct;
    });
    if (weakPool.length > 0) {
      return weakPool[Math.floor(rng() * weakPool.length)];
    }
  }

  return candidates[Math.floor(rng() * candidates.length)];
}

function pickDistractors(pool, target, mode, rng) {
  const getLabel = (w) => (mode === 'meaning' ? w.meaningMy : w.japanese);
  const targetLabel = getLabel(target);

  const valid = pool.filter(
    (w) =>
      w.id !== target.id &&
      getLabel(w) !== targetLabel &&
      w.meaningMy !== target.meaningMy &&
      w.kana !== target.kana
  );

  const sameLesson = valid.filter((w) => w.category === target.category);
  const otherLessons = valid.filter((w) => w.category !== target.category);

  const picked = [];
  const used = new Set([targetLabel]);

  for (const w of [
    ...shuffleList(sameLesson, rng),
    ...shuffleList(otherLessons, rng),
  ]) {
    const label = getLabel(w);
    if (!used.has(label)) {
      used.add(label);
      picked.push(w);
      if (picked.length === 3) break;
    }
  }
  return picked;
}

export function buildQuestion({
  words,
  battle,
  savedWordStats,
  recentWordIds = [],
  rng = Math.random,
  forcedWordId = null,
}) {
  const pool = words && words.length >= 4 ? words : getWordsForPlanet(1);
  const mode = rng() < BALANCE.questionMix.meaning ? 'meaning' : 'reverse';
  const forced = forcedWordId ? getWordById(forcedWordId) : null;
  const target =
    forced ?? pickNextWord(pool, battle, savedWordStats, recentWordIds, rng);
  const distractors = pickDistractors(
    forced && !pool.some((w) => w.id === forced.id) ? ALL_WORDS : pool,
    target,
    mode,
    rng
  );

  const ordered = shuffleList([target, ...distractors], rng);
  const choices = ordered.map((w) =>
    mode === 'meaning' ? w.meaningMy : w.japanese
  );
  const choiceFurigana = ordered.map((w) =>
    mode === 'reverse' && w.hasKanji ? w.kana : null
  );
  const correctAnswer = mode === 'meaning' ? target.meaningMy : target.japanese;

  return {
    wordId: target.id,
    type: mode,
    typeLabelMy: mode === 'meaning' ? 'ဂျပန် → မြန်မာ' : 'မြန်မာ → ဂျပန်',
    prompt: mode === 'meaning' ? target.japanese : target.meaningMy,
    promptSubtext: mode === 'meaning' && target.hasKanji ? target.kana : '',
    instructionMy:
      mode === 'meaning'
        ? 'မှန်တဲ့ အဓိပ္ပာယ်ကို ရွေးပါ'
        : 'ဂျပန်စကားလုံးကို ရွေးပါ',
    choices,
    choiceFurigana,
    promptFurigana: target.hasKanji ? target.kana : '',
    correctIndex: choices.indexOf(correctAnswer),
    correctAnswer,
    word: target,
  };
}

export class BattleEngine {
  constructor() {
    this.phase = 'question';
    this.nebbyHp = BALANCE.nebbyMaxHp;
    this.enemyHp = BALANCE.normalEnemyMaxHp;
    this.combo = 0;
    this.bestCombo = 0;
    this.shieldLayers = BALANCE.enemyShieldLayers;
    this.hintsLeft = BALANCE.hintsPerBattle;
    this.healUsed = false;
    this.friendShieldLeft = 0;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.wordStats = new Map();
    this.reviewWordIds = [];
    // Always preserve every word missed in this battle for accurate end-screen review
    this.missedWordIds = [];
    this.hintUsedThisQuestion = false;
    this.config = {
      enemyMaxHp: BALANCE.normalEnemyMaxHp,
      enemyShieldLayers: BALANCE.enemyShieldLayers,
      enemyDamage: BALANCE.enemyDamage,
      hintsPerBattle: BALANCE.hintsPerBattle,
      damageBonus: 0,
      healUnlocked: false,
      friendShieldBlocks: 0,
      nebbyHpBonus: 0,
    };
  }

  reset(nextConfig = {}) {
    this.config = {
      enemyMaxHp: BALANCE.normalEnemyMaxHp,
      enemyShieldLayers: BALANCE.enemyShieldLayers,
      enemyDamage: BALANCE.enemyDamage,
      hintsPerBattle: BALANCE.hintsPerBattle,
      damageBonus: 0,
      healUnlocked: false,
      friendShieldBlocks: 0,
      nebbyHpBonus: 0,
      ...nextConfig,
    };
    this.phase = 'question';
    this.nebbyHp = BALANCE.nebbyMaxHp + this.config.nebbyHpBonus;
    this.enemyHp = this.config.enemyMaxHp;
    this.combo = 0;
    this.bestCombo = 0;
    this.shieldLayers = this.config.enemyShieldLayers;
    this.hintsLeft = this.config.hintsPerBattle;
    this.healUsed = false;
    this.friendShieldLeft = this.config.friendShieldBlocks;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.wordStats.clear();
    this.reviewWordIds = [];
    this.missedWordIds = [];
    this.hintUsedThisQuestion = false;
  }

  beginQuestion() {
    if (this.phase === 'feedback') {
      this.phase = 'question';
    }
    this.hintUsedThisQuestion = false;
  }

  useHint(correctIndex, choiceCount, disabledIndices = new Set(), rng = Math.random) {
    if (
      this.phase !== 'question' ||
      this.hintsLeft <= 0 ||
      this.hintUsedThisQuestion ||
      choiceCount < 2
    ) {
      return {
        accepted: false,
        removedChoiceIndex: null,
        hintsLeft: this.hintsLeft,
      };
    }

    const candidates = Array.from({ length: choiceCount }, (_, i) => i).filter(
      (i) => i !== correctIndex && !disabledIndices.has(i)
    );
    if (candidates.length === 0) {
      return {
        accepted: false,
        removedChoiceIndex: null,
        hintsLeft: this.hintsLeft,
      };
    }

    const picked = candidates[Math.floor(rng() * candidates.length)];
    this.hintsLeft -= 1;
    this.hintUsedThisQuestion = true;
    return {
      accepted: true,
      removedChoiceIndex: picked,
      hintsLeft: this.hintsLeft,
    };
  }

  useHeal() {
    if (!this.config.healUnlocked || this.healUsed || this.phase !== 'question') {
      return { accepted: false, healed: 0 };
    }
    this.healUsed = true;
    const prev = this.nebbyHp;
    const maxHp = BALANCE.nebbyMaxHp + this.config.nebbyHpBonus;
    this.nebbyHp = Math.min(maxHp, this.nebbyHp + 20);
    return { accepted: true, healed: this.nebbyHp - prev };
  }

  answer(wordId, isCorrect, elapsedMs = Infinity) {
    if (this.phase !== 'question') {
      return { accepted: false, phase: this.phase };
    }
    this.phase = 'feedback';

    const stat = this.wordStats.get(wordId) ?? { seen: 0, correct: 0, wrong: 0 };
    stat.seen += 1;

    if (isCorrect) {
      stat.correct += 1;
      this.correctCount += 1;
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);

      const retryIdx = this.reviewWordIds.indexOf(wordId);
      if (retryIdx >= 0) this.reviewWordIds.splice(retryIdx, 1);

      // v2 arcade loop: fast answer = CRIT (1.5x), 3-streak = FEVER
      // (2x damage, pierces shields and shatters one layer per hit).
      // The speed bar never fails the question — it only gates the crit.
      const crit = elapsedMs < BALANCE.critWindowMs;
      const fever = this.combo >= BALANCE.feverStreak;
      const feverIgnited = this.combo === BALANCE.feverStreak;
      const multiplier =
        (crit ? BALANCE.critMultiplier : 1) *
        (fever ? BALANCE.feverMultiplier : 1);

      const baseDamage = getComboDamage(this.combo) + this.config.damageBonus;
      let damage = Math.round(baseDamage * multiplier);
      let shieldCracked = false;
      if (this.shieldLayers > 0) {
        if (fever) {
          this.shieldLayers -= 1;
          shieldCracked = true;
        } else {
          damage = Math.max(
            1,
            Math.round(damage * BALANCE.shieldDamageFactor)
          );
        }
      }
      this.enemyHp = Math.max(0, this.enemyHp - damage);

      let healed = 0;
      if (this.combo % BALANCE.comboHealEvery === 0) {
        const prev = this.nebbyHp;
        const maxHp = BALANCE.nebbyMaxHp + this.config.nebbyHpBonus;
        this.nebbyHp = Math.min(maxHp, this.nebbyHp + BALANCE.comboHealAmount);
        healed = this.nebbyHp - prev;
      }

      if (this.enemyHp === 0) {
        this.phase = 'victory';
      }

      this.wordStats.set(wordId, stat);
      return {
        accepted: true,
        correct: true,
        combo: this.combo,
        damage,
        crit,
        fever,
        feverIgnited,
        multiplier,
        healed,
        shieldCracked,
        shieldBroken: shieldCracked && this.shieldLayers === 0,
        friendShieldBlocked: false,
        friendShieldLeft: this.friendShieldLeft,
        phase: this.phase,
      };
    }

    stat.wrong += 1;
    this.wrongCount += 1;
    this.combo = 0;
    if (!this.reviewWordIds.includes(wordId)) this.reviewWordIds.push(wordId);
    if (!this.missedWordIds.includes(wordId)) this.missedWordIds.push(wordId);

    const friendShieldBlocked = this.friendShieldLeft > 0;
    if (friendShieldBlocked) {
      this.friendShieldLeft -= 1;
    } else {
      this.nebbyHp = Math.max(0, this.nebbyHp - this.config.enemyDamage);
    }

    if (this.nebbyHp === 0) {
      this.phase = 'defeat';
    }

    this.wordStats.set(wordId, stat);
    return {
      accepted: true,
      correct: false,
      combo: 0,
      damage: friendShieldBlocked ? 0 : this.config.enemyDamage,
      crit: false,
      fever: false,
      feverIgnited: false,
      multiplier: 1,
      healed: 0,
      shieldCracked: false,
      shieldBroken: false,
      friendShieldBlocked,
      friendShieldLeft: this.friendShieldLeft,
      phase: this.phase,
    };
  }
}
