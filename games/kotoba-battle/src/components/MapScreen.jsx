import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CHAPTER_THEMES,
  FRIENDS,
  MONSTER_TIERS,
  TRAVEL_QUOTES,
  getChapterInfo,
  getMonsterSpec,
  getNebbyStats,
  getNextUnlock,
} from '../engine/gameConfig.js';
import {
  findFriend,
  findOutfit,
  getLevelProgress,
  getUnlockedFriends,
  getWeakWordIds,
  isPlanetUnlocked,
} from '../engine/saveStore.js';
import { nebbyFrames } from '../stage/spriteManifest.js';

function renderStars(count) {
  const filled = Math.min(3, Math.max(0, count || 0));
  return '★'.repeat(filled) + '☆'.repeat(3 - filled);
}

// Winding constellation offsets per planet slot inside a chapter.
// The boss (5th) sits centered and larger, glowing gold.
const NODE_POS = [
  { x: 50, y: 9 },
  { x: 27, y: 29 },
  { x: 68, y: 49 },
  { x: 30, y: 69 },
  { x: 50, y: 89 },
];

const PATH_D = NODE_POS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

// v2 map (blueprint 3A): vertical scrollable constellation path,
// Planet 1 -> 25 grouped by 5 chapters, boss nodes glowing gold.
export default function MapScreen({
  save,
  onSelectPlanet,
  onPlayPlanet,
  onOpenCollection,
  onOpenDojo,
  onOpenEndless,
}) {
  const [galaxy, setGalaxy] = useState(() =>
    save.selectedPlanet >= 26 ? 'n4' : 'n5'
  );
  const selectedPlanet = save.selectedPlanet;
  const selectedStars = save.planetStars[String(selectedPlanet)] ?? 0;
  const isSelectedUnlocked = isPlanetUnlocked(selectedPlanet, save);
  const { story } = getChapterInfo(selectedPlanet);
  const selectedMonster = getMonsterSpec(selectedPlanet);
  const outfit = findOutfit(save.equippedOutfit);
  const companion = findFriend(save.companionId);
  const unlockedFriendsCount = getUnlockedFriends(save.planetStars).length;
  const weakWordCount = getWeakWordIds(save).length;
  const { level } = getLevelProgress(save.xp);
  const nebbyStats = getNebbyStats(level);
  const nextUnlock = getNextUnlock(level);
  const scrollRef = useRef(null);
  const selectedNodeRef = useRef(null);

  const isAurora = galaxy === 'n4';

  const visibleThemes = useMemo(
    () =>
      CHAPTER_THEMES.filter((t) =>
        isAurora ? t.chapter >= 6 : t.chapter <= 5
      ),
    [isAurora]
  );

  const galaxyStarsEarned = useMemo(() => {
    const startP = isAurora ? 26 : 1;
    const endP = isAurora ? 50 : 25;
    let sum = 0;
    for (let p = startP; p <= endP; p += 1) {
      sum += Math.min(3, save.planetStars[String(p)] ?? 0);
    }
    return sum;
  }, [save.planetStars, isAurora]);

  const accuracy =
    save.totalCorrect + save.totalWrong > 0
      ? Math.round((save.totalCorrect / (save.totalCorrect + save.totalWrong)) * 100)
      : 0;

  const travelQuote = TRAVEL_QUOTES[selectedPlanet];
  const nebbySrc = nebbyFrames(outfit?.texturePrefix || 'nebby').idle[0];
  const selectedChapter = Math.floor((selectedPlanet - 1) / 5) + 1;
  const selectedTheme = CHAPTER_THEMES[selectedChapter - 1];
  const selectedTier = MONSTER_TIERS[selectedChapter - 1];
  const selectedChapterInfo = getChapterInfo((selectedChapter - 1) * 5 + 1);

  const handleSwitchGalaxy = (nextGalaxy) => {
    if (nextGalaxy === galaxy) return;
    setGalaxy(nextGalaxy);
    if (nextGalaxy === 'n4' && selectedPlanet < 26) {
      onSelectPlanet(save.unlockedPlanetN4 ?? 26);
    } else if (nextGalaxy === 'n5' && selectedPlanet >= 26) {
      onSelectPlanet(save.unlockedPlanet ?? 1);
    }
  };

  // Keep the selected planet in view when the map opens or galaxy switches.
  useEffect(() => {
    selectedNodeRef.current?.scrollIntoView({ block: 'center', behavior: 'auto' });
  }, [galaxy]);

  const galaxyMaxPlanet = isAurora ? 50 : 25;
  const lessonRangeLabel =
    selectedPlanet >= 26
      ? `Lesson 26–${selectedPlanet}`
      : `Lesson 1–${selectedPlanet}`;

  return (
    <div className={`kb-map-layout${isAurora ? ' aurora-galaxy' : ''}`}>
      <div className="kb-galaxy-switcher" role="tablist" aria-label="Select Galaxy">
        <button
          type="button"
          role="tab"
          aria-selected={!isAurora}
          className={`kb-galaxy-tab n5${!isAurora ? ' active' : ''}`}
          onClick={() => handleSwitchGalaxy('n5')}
        >
          ⭐ N5 Nebula · L1–25
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isAurora}
          className={`kb-galaxy-tab n4${isAurora ? ' active' : ''}`}
          onClick={() => handleSwitchGalaxy('n4')}
        >
          🌌 N4 Aurora · L26–50
        </button>
      </div>

      <div className="kb-quest-banner" style={{ borderColor: `${selectedTheme.accent}aa` }}>
        <div className="kb-quest-avatar" aria-hidden="true">
          <img src={nebbySrc} alt="" />
        </div>
        <div className="kb-quest-body">
          <div className="kb-quest-top">
            <span className="kb-quest-badge">
              QUEST · Ch.{selectedChapter} · {selectedTheme.planets} · {selectedTier.name}
            </span>
            <span className="kb-quest-stars">★ {galaxyStarsEarned} / 75</span>
          </div>
          <p className="kb-quest-text">
            {selectedChapterInfo.story.questMy}{' '}
            <span className="kb-quest-word">
              ({selectedChapterInfo.story.jp.word}（{selectedChapterInfo.story.jp.kana}）)
            </span>
          </p>
        </div>
      </div>

      <div className="kb-stats-strip" aria-label="Battle stats">
        <span className="kb-stat-chip">
          🏆 {save.wins}/{save.battles} Wins
        </span>
        <span className="kb-stat-chip">🎯 {accuracy}%</span>
        <span className="kb-stat-chip">🔥 Best {save.bestCombo}</span>
        <span className="kb-stat-chip">
          {companion
            ? `${companion.skill.icon} ${companion.name}`
            : `💗 Friends ${unlockedFriendsCount}/${FRIENDS.length}`}
        </span>
        <span className="kb-stat-chip">
          💡 {nebbyStats.hintsPerBattle} · DMG +{nebbyStats.damageBonus}
          {nextUnlock ? ` · Lv.${nextUnlock.level}: ${nextUnlock.labelMy}` : ''}
        </span>
      </div>

      <div className="kb-mode-row">
        <button
          type="button"
          className="kb-dojo-entry"
          disabled={weakWordCount === 0}
          onClick={onOpenDojo}
          aria-label={`Review weak words, ${weakWordCount} waiting`}
        >
          <span>🔁 Review Weak Words</span>
          <span className="kb-dojo-entry-badge">Review ({weakWordCount})</span>
          <span className="kb-dojo-entry-stars" title="Bonus ⭐ = Dojo မှာ စကားလုံးရှင်းတိုင်း ရတဲ့ စုဆောင်းမှတ်တမ်း ကြယ်ပါ">⭐ {save.bonusStars ?? 0} စုပြီး</span>
        </button>
        <button
          type="button"
          className="kb-endless-entry"
          onClick={onOpenEndless}
          aria-label="Play Endless Nebula survival mode"
        >
          <span>🌌 Endless Nebula</span>
          <span className="kb-endless-entry-badge">❤️❤️❤️ Survival</span>
          <span className="kb-endless-entry-best">🏆 Best {save.bestEndlessScore ?? 0}</span>
        </button>
      </div>

      <div className="kb-map-scroll" ref={scrollRef}>
        {visibleThemes.map((theme) => {
          const start = (theme.chapter - 1) * 5 + 1;
          const planets = Array.from({ length: 5 }, (_, i) => start + i);
          const tier = MONSTER_TIERS[theme.chapter - 1];
          return (
            <section key={theme.chapter} className="kb-chapter-section">
              <div className="kb-chapter-head">
                <span
                  className="kb-chapter-dot"
                  style={{ background: theme.base, boxShadow: `0 0 12px ${theme.accent}` }}
                  aria-hidden="true"
                />
                <strong>{theme.title}</strong>
                <span className="kb-chapter-range">{theme.planets}</span>
              </div>

              <div className="kb-constellation">
                <svg
                  viewBox="0 0 100 100"
                  className="kb-constellation-path"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d={PATH_D}
                    fill="none"
                    stroke={theme.accent}
                    strokeWidth="0.7"
                    strokeDasharray="1.6 2.4"
                    strokeOpacity="0.55"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                {planets.map((pNum, idx) => {
                  const unlocked = isPlanetUnlocked(pNum, save);
                  const stars = Math.min(3, save.planetStars[String(pNum)] ?? 0);
                  const isSelected = pNum === selectedPlanet;
                  const spec = getMonsterSpec(pNum);
                  const pos = NODE_POS[idx];
                  return (
                    <button
                      key={pNum}
                      type="button"
                      ref={isSelected ? selectedNodeRef : null}
                      style={{
                        left: `${pos.x}%`,
                        top: `${pos.y}%`,
                        '--orb-base': theme.base,
                        '--orb-light': theme.light,
                        '--orb-accent': theme.accent,
                      }}
                      className={`kb-orb-node${isSelected ? ' selected' : ''}${
                        !unlocked ? ' locked' : ''
                      }${spec.isBoss ? ' boss' : ''}`}
                      aria-label={`Planet ${pNum}${spec.isBoss ? ' Boss' : ''} ${
                        unlocked ? `${stars} of 3 stars` : 'Locked'
                      }`}
                      onClick={() => onSelectPlanet(pNum)}
                    >
                      <span className="kb-orb-sphere">
                        {isSelected && unlocked ? (
                          <img src={nebbySrc} alt="" className="kb-orb-nebby" />
                        ) : spec.isBoss ? (
                          <span className="kb-orb-boss-label">BOSS</span>
                        ) : null}
                      </span>
                      <span className="kb-orb-num">{pNum}</span>
                      <span className={`kb-orb-stars${stars === 3 ? ' full' : ''}`}>
                        {unlocked
                          ? spec.isBoss && stars === 0
                            ? '👑 BOSS'
                            : renderStars(stars)
                          : '🔒'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="kb-chapter-foot">
                {tier.name} · Boss Planet {start + 4}
              </p>
            </section>
          );
        })}
      </div>

      <div className="kb-map-dock">
        <div className="kb-action-info">
          {isSelectedUnlocked ? (
            <>
              <div className="kb-action-title-row">
                <strong>
                  Planet {selectedPlanet} · {lessonRangeLabel} · {selectedMonster.name}
                </strong>
                {selectedMonster.isBoss ? (
                  <span className="kb-action-badge">👑 Boss</span>
                ) : null}
              </div>
              <p className="kb-action-sub">
                {travelQuote ||
                  (selectedStars < 3 && selectedPlanet < galaxyMaxPlanet
                    ? `★ ${selectedStars}/3 — ကြယ် 3 လုံးပြည့်ရင် Planet ${selectedPlanet + 1} ပွင့်မယ်`
                    : story.questMy)}
              </p>
            </>
          ) : (
            <>
              <div className="kb-action-title-row">
                <strong>🔒 Planet {selectedPlanet} Locked</strong>
              </div>
              <p className="kb-action-sub">
                Planet {selectedPlanet - 1} မှာ ကြယ် 3 လုံး စုမှ ပွင့်မယ်
              </p>
            </>
          )}
        </div>

        <div className="kb-map-cta-row">
          <button
            type="button"
            className="kb-play-pill"
            disabled={!isSelectedUnlocked}
            onClick={() => onPlayPlanet(selectedPlanet)}
          >
            PLAY ▶
          </button>
          <button
            type="button"
            className="kb-crown-col-btn"
            onClick={onOpenCollection}
            aria-label="Open Collection"
            title="Outfit & Friends Collection"
          >
            <span className="kb-crown-circle">👑</span>
            <span className="kb-crown-label">Collection</span>
          </button>
        </div>
      </div>
    </div>
  );
}
