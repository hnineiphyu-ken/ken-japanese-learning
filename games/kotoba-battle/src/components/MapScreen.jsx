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

  function handlePickPlanet(planetNum) {
    onSelectPlanet(planetNum);
  }

  return (
    <div className="kb-map-layout">
      {/* Main Interactive Planet Map Column */}
      <section className="kb-map-main">
        {/* Compact Quest + Boss Banner (zero overlap, fits 1 screen) */}
        <div
          className="kb-quest-banner"
          style={{ borderColor: `${activeTheme.accent}66` }}
        >
          <div className="kb-quest-top">
            <span className="kb-quest-badge">
              Ch.{activeChapter} · {activeTheme.planets} · {activeTier.name}
            </span>
            <span className="kb-quest-stars">★ {totalStarsEarned} / 75</span>
          </div>
          <p className="kb-quest-text">
            {activeChapterInfo.story.questMy}{' '}
            <span className="kb-quest-word">
              ({activeChapterInfo.story.jp.word} · {activeChapterInfo.story.jp.kana})
            </span>
          </p>
        </div>

        {/* 5-Chapter Explorer Tabs */}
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
                onClick={() => setActiveChapter(ch.chapter)}
              >
                <span className="kb-ch-num">Ch.{ch.chapter}</span>
                <span className="kb-ch-range">{ch.planets}</span>
              </button>
            );
          })}
        </div>

        {/* 5-Planet Cards Grid (Zero-scroll 2-row compact on mobile/tablet, 5-col on laptop) */}
        <div className="kb-planets-grid">
          {chapterPlanets.map((pNum) => {
            const unlocked = pNum <= save.unlockedPlanet;
            const stars = Math.min(3, save.planetStars[String(pNum)] ?? 0);
            const isSelected = pNum === selectedPlanet;
            const spec = getMonsterSpec(pNum);
            const chapterLesson = pNum;
            const spriteSrc = `/kotoba-battle/assets/characters/${spec.sprite}.webp`;

            return (
              <button
                key={pNum}
                type="button"
                className={`kb-planet-card ${isSelected ? 'selected' : ''} ${
                  !unlocked ? 'locked' : ''
                } ${spec.isBoss ? 'boss' : ''}`}
                style={{
                  '--planet-base': activeTheme.base,
                  '--planet-dark': activeTheme.dark,
                  '--planet-light': activeTheme.light,
                }}
                onClick={() => handlePickPlanet(pNum)}
              >
                <div className="kb-planet-card-top">
                  <span className="kb-planet-num">
                    {spec.isBoss ? `👑 P${pNum}` : `P${pNum}`}
                  </span>
                  <span className={`kb-planet-stars ${stars === 3 ? 'full' : ''}`}>
                    {unlocked ? renderStars(stars) : '🔒'}
                  </span>
                </div>

                <div className="kb-planet-orb-wrap">
                  <div className="kb-planet-orb">
                    <img
                      src={
                        isSelected && unlocked
                          ? `/kotoba-battle/assets/characters/${outfit?.texturePrefix || 'nebby'}-front.webp`
                          : spriteSrc
                      }
                      alt={spec.name}
                      className={`kb-planet-orb-sprite ${!unlocked ? 'dimmed' : ''}`}
                    />
                  </div>
                  {spec.isBoss ? <span className="kb-boss-ring" aria-hidden="true" /> : null}
                </div>

                <div className="kb-planet-card-meta">
                  <strong className="kb-planet-title">
                    {spec.isBoss ? `${spec.name} Boss` : `Planet ${pNum}`}
                  </strong>
                  <span className="kb-planet-lesson">
                    Lesson 1–{chapterLesson} · HP {spec.maxHp}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Planet Action Footer (prominent on Mobile/Tablet) */}
        <div className="kb-map-action-bar">
          <div className="kb-action-info">
            {isSelectedUnlocked ? (
              <>
                <div className="kb-action-title-row">
                  <strong>
                    Planet {selectedPlanet} · Lesson 1–{selectedPlanet}
                  </strong>
                  <span className="kb-action-badge">
                    {selectedMonster.isBoss ? '👑 Boss' : selectedMonster.name}
                  </span>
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

          <div className="kb-action-btns">
            <button
              type="button"
              className="kb-btn-secondary kb-hide-lg"
              onClick={onOpenCollection}
            >
              🎒 Collection
            </button>
            <button
              type="button"
              className="kb-btn-primary"
              disabled={!isSelectedUnlocked}
              onClick={() => onPlayPlanet(selectedPlanet)}
            >
              PLAY ▶
            </button>
          </div>
        </div>
      </section>

      {/* Laptop / Desktop Side Summary Panel */}
      <aside className="kb-map-sidebar">
        <div className="kb-side-card kb-nebby-card" style={{ borderColor: `${theme.accent}44` }}>
          <div className="kb-side-hero">
            <img
              src={`/kotoba-battle/assets/characters/${outfit?.texturePrefix || 'nebby'}-front.webp`}
              alt={outfit?.name || 'Nebby'}
              className="kb-side-nebby-img"
            />
            <div>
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
                <span className="kb-unlock-chip">Max Skills Unlocked ★</span>
              )}
            </div>
          </div>

          <div className="kb-side-divider" />

          <div className="kb-side-row">
            <div>
              <span className="kb-side-kicker">COMPANION FRIEND</span>
              <strong className="kb-side-val">
                {companion ? `${companion.skill.icon} ${companion.name}` : 'None unlocked yet'}
              </strong>
              <p className="kb-side-sub">
                {companion ? companion.skill.labelMy : `Beat Planet 5 Boss for Star Slime (${unlockedFriendsCount}/5)`}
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
