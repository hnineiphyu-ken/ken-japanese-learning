import React from 'react';
import { getNextUnlock } from '../engine/gameConfig.js';
import { findOutfit, getLevelProgress } from '../engine/saveStore.js';

export default function TopBar({
  save,
  screen,
  musicOn,
  sfxOn,
  onToggleMusic,
  onToggleSfx,
  onBack,
  onOpenCollection,
  battleTitle,
  combo,
}) {
  const { level, fraction, xpIntoLevel, xpForNextLevel } = getLevelProgress(save.xp);
  const nextUnlock = getNextUnlock(level);
  const outfit = findOutfit(save.equippedOutfit);
  const avatarSrc = `/kotoba-battle/assets/characters/${outfit?.texturePrefix || 'nebby'}-front.webp`;

  return (
    <header className="kb-topbar">
      <div className="kb-topbar-left">
        {screen !== 'map' ? (
          <button
            type="button"
            className="kb-icon-btn kb-back-btn"
            onClick={onBack}
            aria-label="Back to Map"
            title="Map သို့ ပြန်မယ်"
          >
            ‹
          </button>
        ) : null}

        <div className="kb-avatar-wrap" aria-hidden="true">
          <img src={avatarSrc} alt="" className="kb-avatar-img" />
        </div>

        <div className="kb-xp-meta">
          <div className="kb-xp-row">
            <span className="kb-level-pill">Lv.{level}</span>
            <span className="kb-xp-text">{save.xp} XP</span>
            {screen === 'battle' && battleTitle ? (
              <span className="kb-stage-tag">{battleTitle}</span>
            ) : nextUnlock ? (
              <span className="kb-next-unlock">
                Next Lv.{nextUnlock.level}: {nextUnlock.labelMy}
              </span>
            ) : null}
          </div>
          <div className="kb-xp-track" aria-label={`Level progress ${xpIntoLevel} of ${xpForNextLevel}`}>
            <div
              className="kb-xp-fill"
              style={{ width: `${Math.round(fraction * 100)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="kb-topbar-right">
        {screen === 'battle' ? (
          <div className={`kb-combo-pill ${combo >= 3 ? 'hot' : ''}`}>
            <span>Combo {combo}</span>
            <span>✦</span>
          </div>
        ) : null}

        {screen === 'map' ? (
          <button
            type="button"
            className="kb-nav-chip"
            onClick={onOpenCollection}
          >
            <span>🎒</span>
            <span className="kb-hide-xs">Collection</span>
          </button>
        ) : null}

        <button
          type="button"
          className={`kb-icon-btn ${musicOn ? 'active' : 'muted'}`}
          onClick={onToggleMusic}
          aria-pressed={musicOn}
          aria-label={musicOn ? 'Music: On' : 'Music: Off'}
          title={musicOn ? 'Music ပိတ်မယ်' : 'Music ဖွင့်မယ်'}
        >
          {musicOn ? '🎵' : '🔇'}
        </button>

        <button
          type="button"
          className={`kb-icon-btn ${sfxOn ? 'active' : 'muted'}`}
          onClick={onToggleSfx}
          aria-pressed={sfxOn}
          aria-label={sfxOn ? 'Sound effects: On' : 'Sound effects: Off'}
          title={sfxOn ? 'SFX ပိတ်မယ်' : 'SFX ဖွင့်မယ်'}
        >
          {sfxOn ? '🔊' : '🔕'}
        </button>
      </div>
    </header>
  );
}
