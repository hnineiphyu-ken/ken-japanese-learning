import React, { useMemo, useState } from 'react';
import {
  CHAPTER_THEMES,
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
} from '../engine/saveStore.js';

function renderStars(count) {
  const filled = Math.min(3, Math.max(0, count || 0));
  return '★'.repeat(filled) + '☆'.repeat(3 - filled);
}

// Orbit coordinates aligned with SVG viewBox="0 0 360 320" so nodes always stay clear of top/bottom edges
const ORBIT_NODES = [
  { left: '25%', top: '81%', slotClass: 'orb-slot-1' },
  { left: '72%', top: '64%', slotClass: 'orb-slot-2' },
  { left: '27%', top: '45%', slotClass: 'orb-slot-3' },
  { left: '71%', top: '26%', slotClass: 'orb-slot-4' },
  { left: '50%', top: '16%', slotClass: 'orb-slot-5' },
];

export default function MapScreen({
  save,
  onSelectPlanet,
  onPlayPlanet,
  onOpenCollection,
}) {
  const initialChapter = Math.floor((save.selectedPlanet - 1) / 5) + 1;
  const [activeChapter, setActiveChapter] = useState(initialChapter);

  const selectedPlanet = save.selectedPlanet;
  const selectedStars = save.planetStars[String(selectedPlanet)] ?? 0;
  const isSelectedUnlocked = selectedPlanet <= save.unlockedPlanet;
  const { story, theme } = getChapterInfo(selectedPlanet);
  const selectedMonster = getMonsterSpec(selectedPlanet);
  const outfit = findOutfit(save.equippedOutfit);
  const companion = findFriend(save.companionId);
  const unlockedFriendsCount = getUnlockedFriends(save.planetStars).length;
  const { level } = getLevelProgress(save.xp);
  const nebbyStats = getNebbyStats(level);
  const nextUnlock = getNextUnlock(level);

  const chapterPlanets = useMemo(() => {
    const start = (activeChapter - 1) * 5 + 1;
    return Array.from({ length: 5 }, (_, i) => start + i);
  }, [activeChapter]);

  const activeTheme = CHAPTER_THEMES[activeChapter - 1];
  const activeTier = MONSTER_TIERS[activeChapter - 1];
  const activeChapterInfo = getChapterInfo((activeChapter - 1) * 5 + 1);

  const totalStarsEarned = useMemo(
    () =>
      Object.values(save.planetStars).reduce(
        (sum, v) => sum + Math.min(3, v || 0),
        0
      ),
    [save.planetStars]
  );

  const accuracy =
    save.totalCorrect + save.totalWrong > 0
      ? Math.round((save.totalCorrect / (save.totalCorrect + save.totalWrong)) * 100)
      : 0;

  const travelQuote = TRAVEL_QUOTES[selectedPlanet];
  const selectedSlotIdx = (selectedPlanet - 1) % 5;
  const nebbySrc = `/kotoba-battle/assets/characters/${outfit?.texturePrefix || 'nebby'}-front.webp`;

  function handlePickPlanet(planetNum) {
    onSelectPlanet(planetNum);
  }

  function handlePickChapter(chapterNum) {
    setActiveChapter(chapterNum);
    const firstInChapter = (chapterNum - 1) * 5 + 1;
    if (selectedPlanet < firstInChapter || selectedPlanet > firstInChapter + 4) {
      onSelectPlanet(firstInChapter);
    }
  }

  return (
    <div className="kb-map-layout">
      {/* Main Nebula Orbit Column */}
      <section className="kb-map-main">
        {/* Cream Quest Banner + Compact Star Counter */}
        <div
          className="kb-quest-banner"
          style={{ borderColor: `${activeTheme.accent}aa` }}
        >
          <div className="kb-quest-avatar" aria-hidden="true">
            <img src={nebbySrc} alt="" />
          </div>
          <div className="kb-quest-body">
            <div className="kb-quest-top">
              <span className="kb-quest-badge">
                QUEST · Ch.{activeChapter} · {activeTheme.planets} · {activeTier.name}
              </span>
              <span className="kb-quest-stars">★ {totalStarsEarned} / 75</span>
            </div>
            <p className="kb-quest-text">
              {activeChapterInfo.story.questMy}{' '}
              <span className="kb-quest-word">
                ({activeChapterInfo.story.jp.word}（{activeChapterInfo.story.jp.kana}）)
              </span>
            </p>
          </div>
        </div>

        {/* Slim 5-Chapter Orbit Pills */}
        <div className="kb-chapter-tabs" role="tablist" aria-label="Chapters">
          {CHAPTER_THEMES.map((ch) => {
            const firstPlanet = (ch.chapter - 1) * 5 + 1;
            const unlocked = firstPlanet <= save.unlockedPlanet;
            const active = ch.chapter === activeChapter;
            return (
              <button
                key={ch.chapter}
                type="button"
                role="tab"
                aria-selected={active}
                className={`kb-chapter-tab ${active ? 'active' : ''} ${!unlocked ? 'locked' : ''}`}
                onClick={() => handlePickChapter(ch.chapter)}
              >
                <span className="kb-ch-num">Ch.{ch.chapter}</span>
                {active ? <span className="kb-ch-range">({ch.planets.replace('Planet ', '')})</span> : null}
              </button>
            );
          })}
        </div>

        {/* Starry Orbit Constellation Map (Clean P1-Style Glowing 3D Spheres) */}
        <div className="kb-orbit-stage-wrap">
          <div className="kb-orbit-stage">
            <svg
              viewBox="0 0 360 320"
              className="kb-orbit-trail"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 90 259 C 175 252, 255 232, 259 205 C 263 178, 102 170, 97 144 C 92 118, 250 108, 256 83 C 261 62, 186 58, 180 51"
                fill="none"
                stroke="#f6c453"
                strokeWidth="2.6"
                strokeDasharray="4 9"
                strokeOpacity="0.6"
                strokeLinecap="round"
              />
            </svg>

            {chapterPlanets.map((pNum, idx) => {
              const unlocked = pNum <= save.unlockedPlanet;
              const stars = Math.min(3, save.planetStars[String(pNum)] ?? 0);
              const isSelected = pNum === selectedPlanet;
              const spec = getMonsterSpec(pNum);
              const pos = ORBIT_NODES[idx];

              return (
                <button
                  key={pNum}
                  type="button"
                  style={{ left: pos.left, top: pos.top }}
                  className={`kb-orb-node ${pos.slotClass} ${isSelected ? 'selected' : ''} ${
                    !unlocked ? 'locked' : ''
                  } ${spec.isBoss ? 'boss' : ''}`}
                  aria-label={`Planet ${pNum}${spec.isBoss ? ' Boss' : ''} ${
                    unlocked ? `${stars} of 3 stars` : 'Locked'
                  }`}
                  onClick={() => handlePickPlanet(pNum)}
                >
                  <span className="kb-orb-ring">
                    <span className="kb-orb-sphere">
                      <span className="kb-orb-specular" aria-hidden="true" />
                      {isSelected && unlocked ? (
                        <>
                          <img
                            src={nebbySrc}
                            alt={outfit?.name || 'Nebby'}
                            className="kb-orb-nebby"
                          />
                          <span className="kb-orb-cloud" aria-hidden="true" />
                        </>
                      ) : spec.isBoss ? (
                        <span className="kb-orb-boss-label">BOSS</span>
                      ) : null}
                    </span>

                    {spec.isBoss ? <span className="kb-boss-moonlet" aria-hidden="true" /> : null}
                    <span className={`kb-orb-num ${spec.isBoss ? 'boss' : ''}`}>{pNum}</span>
                    <span className={`kb-orb-stars ${stars === 3 ? 'full' : ''}`}>
                      {unlocked ? (spec.isBoss && stars === 0 ? '👑 BOSS' : renderStars(stars)) : '🔒'}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Planet Info Strip + Big Gold PLAY Pill + Crown Collection */}
        <div className="kb-map-bottom-dock">
          <div className="kb-map-planet-strip">
            <div className="kb-action-info">
              {isSelectedUnlocked ? (
                <>
                  <div className="kb-action-title-row">
                    <strong>
                      Planet {selectedPlanet} · Lesson 1–{selectedPlanet} · {selectedMonster.name}
                    </strong>
                    {selectedMonster.isBoss ? (
                      <span className="kb-action-badge">👑 Boss</span>
                    ) : null}
                  </div>
                  <p className="kb-action-sub">
                    {travelQuote ||
                      (selectedStars < 3 && selectedPlanet < 25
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

            <span
              className={`kb-mini-orb orb-slot-${selectedSlotIdx + 1}`}
              aria-hidden="true"
            />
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
              className="kb-crown-col-btn kb-hide-tablet"
              onClick={onOpenCollection}
              aria-label="Open Collection"
              title="Outfit & Friends Collection"
            >
              <span className="kb-crown-circle">👑</span>
              <span className="kb-crown-label">Collection</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tablet & Laptop Side Nebula Guardian Orbital Pod */}
      <aside className="kb-map-sidebar">
        <div className="kb-side-card kb-nebby-card" style={{ borderColor: `${theme.accent}44` }}>
          <div className="kb-side-hero">
            <img
              src={nebbySrc}
              alt={outfit?.name || 'Nebby'}
              className="kb-side-nebby-img"
            />
            <div className="min-w-0">
              <span className="kb-side-kicker">GUARDIAN OUTFIT</span>
              <h3 className="kb-side-title">{outfit?.name || 'Star Guardian'}</h3>
              <p className="kb-side-sub">
                Hints: {nebbyStats.hintsPerBattle} · Bonus DMG: +{nebbyStats.damageBonus}
              </p>
              {nextUnlock ? (
                <span className="kb-unlock-chip">
                  Lv.{nextUnlock.level}: {nextUnlock.labelMy}
                </span>
              ) : (
                <span className="kb-unlock-chip">All Skills Ready ★</span>
              )}
            </div>
          </div>

          <div className="kb-side-divider" />

          <div className="kb-side-row">
            <div className="min-w-0">
              <span className="kb-side-kicker">COMPANION FRIEND</span>
              <strong className="kb-side-val">
                {companion ? `${companion.skill.icon} ${companion.name}` : 'None selected'}
              </strong>
              <p className="kb-side-sub">
                {companion
                  ? companion.skill.labelMy
                  : `Companion ${unlockedFriendsCount}/5 unlocked`}
              </p>
            </div>
            <button
              type="button"
              className="kb-btn-secondary"
              onClick={onOpenCollection}
            >
              Change
            </button>
          </div>
        </div>

        <div className="kb-side-card">
          <span className="kb-side-kicker">BATTLE STATS</span>
          <div className="kb-stats-grid">
            <div className="kb-stat-box">
              <strong>{save.wins} / {save.battles}</strong>
              <span>Wins</span>
            </div>
            <div className="kb-stat-box">
              <strong>{accuracy}%</strong>
              <span>Accuracy</span>
            </div>
            <div className="kb-stat-box">
              <strong>{save.bestCombo}</strong>
              <span>Best Combo</span>
            </div>
            <div className="kb-stat-box">
              <strong>{Object.keys(save.wordStats).length}</strong>
              <span>Words Seen</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
