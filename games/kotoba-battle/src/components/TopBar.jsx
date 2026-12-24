import React from 'react';
import { getNextUnlock } from '../engine/gameConfig.js';
import { findOutfit, getLevelProgress } from '../engine/saveStore.js';
import { nebbyFrames } from '../stage/spriteManifest.js';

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
  const frames = nebbyFrames(outfit?.texturePrefix || 'nebby');
  const avatarSrc = frames.victory[1] ?? frames.idle[0];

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
        ) : (
          <a
            href="/"
            className="kb-portal-link"
            aria-label="Return to Course Portal"
            title="Ken Japanese Portal သို့ ပြန်မယ်"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span className="kb-portal-link-label">Portal</span>
          </a>
        )}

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
          <div className={`kb-combo-pill ${combo >= 3 ? 'fever' : ''}`}>
            {combo >= 3 ? (
              <span>🔥 FEVER x{combo}</span>
            ) : (
              <>
                <span>Combo {combo}</span>
                <span>✦</span>
              </>
            )}
          </div>
        ) : null}

        {screen === 'map' ? (
          <button
            type="button"
            className="kb-nav-chip kb-show-tablet"
            onClick={onOpenCollection}
          >
            <span>👑</span>
            <span>Collection</span>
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
