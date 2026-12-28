import {
  DEV_UNLOCK_ALL,
  FRIENDS,
  LEGACY_OUTFIT_ALIASES,
  OUTFITS,
} from './gameConfig.js';

export const SAVE_STORAGE_KEY = 'kotoba-battle-save-v1';

export function getDefaultSave() {
  return {
    version: 2,
    xp: 0,
    battles: 0,
    wins: 0,
    totalCorrect: 0,
    totalWrong: 0,
    bestCombo: 0,
    wordStats: {},
    mistakes: {},
    bonusStars: 0,
    bestEndlessScore: 0,
    bestEndlessStreak: 0,
    planetStars: {},
    unlockedPlanet: DEV_UNLOCK_ALL ? 25 : 1,
    unlockedPlanetN4: DEV_UNLOCK_ALL ? 50 : 26,
    selectedPlanet: 1,
    equippedOutfit: 'star-guardian',
    companionId: null,
  };
}

export function isPlanetUnlocked(planet, save) {
  if (DEV_UNLOCK_ALL) return true;
  const p = Math.floor(planet || 1);
  if (p >= 26 && p <= 50) {
    return p <= (save?.unlockedPlanetN4 ?? 26);
  }
  return p >= 1 && p <= (save?.unlockedPlanet ?? 1);
}

export function getLevel(xp) {
  return Math.floor(Math.sqrt(Math.max(0, xp) / 100)) + 1;
}

export function getXpThreshold(level) {
  return 100 * Math.max(0, level - 1) ** 2;
}

export function getLevelProgress(xp) {
  const level = getLevel(xp);
  const currentFloor = getXpThreshold(level);
  const nextCeil = getXpThreshold(level + 1);
  const span = Math.max(1, nextCeil - currentFloor);
  return {
    level,
    fraction: Math.min(1, Math.max(0, (xp - currentFloor) / span)),
    xpIntoLevel: Math.max(0, xp - currentFloor),
    xpForNextLevel: span,
  };
}

export function calcBattleXp({ victory, correctCount, bestCombo }) {
  return (victory ? 30 : 10) + correctCount * 2 + bestCombo * 2;
}

export function calcBattleStars({ victory, correctCount, wrongCount, bestCombo }) {
  if (!victory) return 0;
  const total = correctCount + wrongCount;
  const ratio = total === 0 ? 0 : correctCount / total;
  if (ratio >= 0.9 && bestCombo >= 5) return 3;
  if (ratio >= 0.7) return 2;
  return 1;
}

export function findOutfit(outfitId) {
  return OUTFITS.find((o) => o.id === outfitId) ?? null;
}

export function resolveEquippedOutfit(rawId, planetStars) {
  const mappedId = rawId ? LEGACY_OUTFIT_ALIASES[rawId] ?? rawId : null;
  const found = findOutfit(mappedId);
  return found && found.isUnlocked(planetStars) ? found : OUTFITS[0];
}

export function findFriend(friendId) {
  return FRIENDS.find((f) => f.id === friendId) ?? null;
}

export function getUnlockedFriends(planetStars) {
  return FRIENDS.filter((f) => f.isUnlocked(planetStars));
}

function asFiniteNumber(val, fallback) {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0
    ? val
    : fallback;
}

export function parseSave(rawJson) {
  if (!rawJson) return getDefaultSave();
  try {
    const parsed = JSON.parse(rawJson);
    if (
      typeof parsed !== 'object' ||
      !parsed ||
      (parsed.version !== 1 && parsed.version !== 2)
    ) {
      return getDefaultSave();
    }

    const save = getDefaultSave();
    save.xp = asFiniteNumber(parsed.xp, 0);
    save.battles = asFiniteNumber(parsed.battles, 0);
    save.wins = asFiniteNumber(parsed.wins, 0);
    save.totalCorrect = asFiniteNumber(parsed.totalCorrect, 0);
    save.totalWrong = asFiniteNumber(parsed.totalWrong, 0);
    save.bestCombo = asFiniteNumber(parsed.bestCombo, 0);

    if (typeof parsed.wordStats === 'object' && parsed.wordStats) {
      for (const [wordId, stat] of Object.entries(parsed.wordStats)) {
        if (typeof stat === 'object' && stat) {
          save.wordStats[wordId] = {
            seen: asFiniteNumber(stat.seen, 0),
            correct: asFiniteNumber(stat.correct, 0),
            wrong: asFiniteNumber(stat.wrong, 0),
          };
        }
      }
    }

    save.bonusStars = asFiniteNumber(parsed.bonusStars, 0);
    save.bestEndlessScore = Math.floor(asFiniteNumber(parsed.bestEndlessScore, 0));
    save.bestEndlessStreak = Math.floor(asFiniteNumber(parsed.bestEndlessStreak, 0));
    if (typeof parsed.mistakes === 'object' && parsed.mistakes) {
      for (const [wordId, entry] of Object.entries(parsed.mistakes)) {
        if (typeof entry === 'object' && entry) {
          const missCount = Math.floor(asFiniteNumber(entry.missCount, 0));
          if (missCount > 0) {
            save.mistakes[wordId] = {
              missCount,
              masteryHits: Math.min(1, Math.floor(asFiniteNumber(entry.masteryHits, 0))),
            };
          }
        }
      }
    } else {
      // Backward compat: seed the dojo from lifetime word stats so
      // existing players see their already-weak words immediately.
      for (const [wordId, stat] of Object.entries(save.wordStats)) {
        if (stat.wrong > stat.correct) {
          save.mistakes[wordId] = { missCount: stat.wrong, masteryHits: 0 };
        }
      }
    }

    if (parsed.version === 2) {
      if (typeof parsed.planetStars === 'object' && parsed.planetStars) {
        for (const [planetKey, starsVal] of Object.entries(parsed.planetStars)) {
          save.planetStars[planetKey] = Math.min(3, asFiniteNumber(starsVal, 0));
        }
      }
      save.unlockedPlanet = DEV_UNLOCK_ALL
        ? 25
        : Math.min(
            25,
            Math.max(1, Math.floor(asFiniteNumber(parsed.unlockedPlanet, 1)))
          );
      save.unlockedPlanetN4 = DEV_UNLOCK_ALL
        ? 50
        : Math.min(
            50,
            Math.max(26, Math.floor(asFiniteNumber(parsed.unlockedPlanetN4, 26)))
          );
      const rawSelected = Math.floor(asFiniteNumber(parsed.selectedPlanet, 1));
      if (rawSelected >= 26 && rawSelected <= save.unlockedPlanetN4) {
        save.selectedPlanet = rawSelected;
      } else {
        save.selectedPlanet = Math.min(
          save.unlockedPlanet,
          Math.max(1, rawSelected)
        );
      }
      save.equippedOutfit = resolveEquippedOutfit(
        typeof parsed.equippedOutfit === 'string' ? parsed.equippedOutfit : null,
        save.planetStars
      ).id;

      if ('companionId' in parsed) {
        const companion = findFriend(
          typeof parsed.companionId === 'string' ? parsed.companionId : null
        );
        save.companionId =
          companion && companion.isUnlocked(save.planetStars) ? companion.id : null;
      } else {
        save.companionId = getUnlockedFriends(save.planetStars)[0]?.id ?? null;
      }
    }

    return save;
  } catch {
    return getDefaultSave();
  }
}

export function loadSave() {
  try {
    return parseSave(window.localStorage.getItem(SAVE_STORAGE_KEY));
  } catch {
    return getDefaultSave();
  }
}

export function writeSave(save) {
  try {
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
  return save;
}

export function applyPlanetSelection(planet) {
  const save = loadSave();
  const p = Math.min(50, Math.max(1, Math.floor(planet || 1)));
  if (isPlanetUnlocked(p, save)) {
    save.selectedPlanet = p;
  }
  return writeSave(save);
}

export function applyOutfitSelection(outfitId) {
  const save = loadSave();
  save.equippedOutfit = resolveEquippedOutfit(outfitId, save.planetStars).id;
  return writeSave(save);
}

export function applyCompanionSelection(companionId) {
  const save = loadSave();
  const companion = findFriend(companionId);
  save.companionId =
    companion && companion.isUnlocked(save.planetStars) ? companion.id : null;
  return writeSave(save);
}

export function recordBattleResult({
  victory,
  planet,
  correctCount,
  wrongCount,
  bestCombo,
  wordStats,
}) {
  const save = loadSave();
  const prevLevel = getLevel(save.xp);
  const xpGained = calcBattleXp({ victory, correctCount, bestCombo });
  const stars = calcBattleStars({
    victory,
    correctCount,
    wrongCount,
    bestCombo,
  });

  save.xp += xpGained;
  save.battles += 1;
  if (victory) save.wins += 1;
  save.totalCorrect += correctCount;
  save.totalWrong += wrongCount;
  save.bestCombo = Math.max(save.bestCombo, bestCombo);

  for (const [wordId, stat] of wordStats.entries()) {
    const existing = save.wordStats[wordId] ?? { seen: 0, correct: 0, wrong: 0 };
    existing.seen += stat.seen;
    existing.correct += stat.correct;
    existing.wrong += stat.wrong;
    save.wordStats[wordId] = existing;
  }

  const prevStarsSnapshot = { ...save.planetStars };
  let newlyUnlockedPlanet = null;

  if (planet !== undefined) {
    const key = String(planet);
    const nextStars = Math.min(
      3,
      (save.planetStars[key] ?? 0) + Math.min(3, Math.max(0, stars))
    );
    save.planetStars[key] = nextStars;
    if (planet >= 26) {
      if (
        planet === save.unlockedPlanetN4 &&
        planet < 50 &&
        nextStars >= 3
      ) {
        save.unlockedPlanetN4 = planet + 1;
        newlyUnlockedPlanet = planet + 1;
      }
    } else if (
      planet === save.unlockedPlanet &&
      planet < 25 &&
      nextStars >= 3
    ) {
      save.unlockedPlanet = planet + 1;
      newlyUnlockedPlanet = planet + 1;
    }
  }

  const newlyUnlockedOutfits = OUTFITS.filter(
    (o) => o.isUnlocked(save.planetStars) && !o.isUnlocked(prevStarsSnapshot)
  );
  const newlyUnlockedFriends = FRIENDS.filter(
    (f) => f.isUnlocked(save.planetStars) && !f.isUnlocked(prevStarsSnapshot)
  );

  if (!save.companionId && newlyUnlockedFriends.length > 0) {
    save.companionId = newlyUnlockedFriends[0].id;
  }

  writeSave(save);

  const level = getLevel(save.xp);
  return {
    xpGained,
    stars,
    level,
    leveledUp: level > prevLevel,
    newlyUnlockedPlanet,
    newlyUnlockedOutfits,
    newlyUnlockedFriends,
    save,
  };
}

// ---- K1 Weak-Word Dojo -------------------------------------------------
// mistakes: { [wordId]: { missCount, masteryHits } } — a missed word
// enters the dojo; answering it correctly twice in a row clears it
// and awards a bonus star. A fresh miss resets mastery progress.
export function applyMistakeAnswer(mistakes, wordId, isCorrect) {
  const next = { ...(mistakes || {}) };
  const entry = next[wordId];
  if (!isCorrect) {
    next[wordId] = {
      missCount: (entry?.missCount ?? 0) + 1,
      masteryHits: 0,
    };
    return { mistakes: next, cleared: false, bonusStarsAwarded: 0, entry: next[wordId] };
  }
  if (!entry) {
    return { mistakes: next, cleared: false, bonusStarsAwarded: 0, entry: null };
  }
  const masteryHits = entry.masteryHits + 1;
  if (masteryHits >= 2) {
    delete next[wordId];
    return { mistakes: next, cleared: true, bonusStarsAwarded: 1, entry: null };
  }
  next[wordId] = { ...entry, masteryHits };
  return { mistakes: next, cleared: false, bonusStarsAwarded: 0, entry: next[wordId] };
}

export function getWeakWordIds(save) {
  return Object.entries(save?.mistakes || {})
    .sort((a, b) => b[1].missCount - a[1].missCount)
    .map(([wordId]) => wordId);
}

export function recordMistakeAnswer(wordId, isCorrect) {
  const save = loadSave();
  const result = applyMistakeAnswer(save.mistakes, wordId, isCorrect);
  save.mistakes = result.mistakes;
  save.bonusStars = (save.bonusStars || 0) + result.bonusStarsAwarded;
  writeSave(save);
  return { ...result, save };
}

// ---- K2 Endless Nebula -------------------------------------------------
// Modest XP so Endless feeds progression without out-farming planets:
// 2 XP per correct + 5 XP per monster defeated, capped at 80/run.
export function calcEndlessXp({ correctCount, wins }) {
  const correct = Math.max(0, Math.floor(correctCount || 0));
  const defeated = Math.max(0, Math.floor(wins || 0));
  return Math.min(80, correct * 2 + defeated * 5);
}

export function recordEndlessResult({ score, streak, correctCount, wins }) {
  const save = loadSave();
  const finalScore = Math.max(0, Math.floor(score || 0));
  const finalStreak = Math.max(0, Math.floor(streak || 0));
  const isNewBestScore = finalScore > (save.bestEndlessScore || 0);
  const isNewBestStreak = finalStreak > (save.bestEndlessStreak || 0);
  save.bestEndlessScore = Math.max(save.bestEndlessScore || 0, finalScore);
  save.bestEndlessStreak = Math.max(save.bestEndlessStreak || 0, finalStreak);
  const prevLevel = getLevel(save.xp);
  const xpGained = calcEndlessXp({ correctCount, wins });
  save.xp = (save.xp || 0) + xpGained;
  const level = getLevel(save.xp);
  writeSave(save);
  return {
    save,
    isNewBestScore,
    isNewBestStreak,
    xpGained,
    level,
    leveledUp: level > prevLevel,
  };
}
