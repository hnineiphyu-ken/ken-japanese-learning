import React from 'react';
import { getLevelProgress } from '../engine/saveStore.js';

export default function ResultModal({
  victory,
  planet,
  correctCount,
  wrongCount,
  bestCombo,
  result,
  missedLines,
  onPlayAgain,
  onReplay,
  onHome,
}) {
  if (!result) return null;

  const { fraction } = getLevelProgress(result.save.xp);
  const starsText = '★'.repeat(result.stars) + '☆'.repeat(3 - result.stars);

  return (
    <div className="kb-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="kb-result-title">
      <div className={`kb-result-modal ${victory ? 'victory' : 'defeat'}`}>
        <div className="kb-result-header">
          <h2 id="kb-result-title" className="kb-result-title">
            {victory ? '✦ နိုင်ပြီ! ✦' : 'ပြန်ကြိုးစားမယ်'}
          </h2>
          {victory ? (
            <div className="kb-result-stars" aria-label={`${result.stars} out of 3 stars`}>
              {starsText}
            </div>
          ) : (
            <div className="kb-result-defeat-sub">Nebby HP ကုန်သွားပါတယ်</div>
          )}
        </div>

        <div className="kb-result-stats-row">
          <div className="kb-rstat">
            <strong>+{result.xpGained} XP</strong>
            <span>Lv.{result.level}</span>
          </div>
          <div className="kb-rstat">
            <strong>{correctCount}</strong>
            <span>မှန်</span>
          </div>
          <div className="kb-rstat">
            <strong>{wrongCount}</strong>
            <span>မှား</span>
          </div>
          <div className="kb-rstat">
            <strong>{bestCombo}</strong>
            <span>Best Combo</span>
          </div>
        </div>

        <div className="kb-result-xp-bar">
          <div className="kb-xp-track">
            <div
              className="kb-xp-fill"
              style={{ width: `${Math.round(fraction * 100)}%` }}
            />
          </div>
        </div>

        {/* Celebratory Unlock Notices */}
        {result.leveledUp ||
        result.newlyUnlockedPlanet ||
        result.newlyUnlockedOutfits.length > 0 ||
        result.newlyUnlockedFriends.length > 0 ? (
          <div className="kb-unlock-alerts">
            {result.leveledUp ? (
              <div className="kb-unlock-pill gold">🎉 Level Up! Lv.{result.level}</div>
            ) : null}
            {result.newlyUnlockedPlanet ? (
              <div className="kb-unlock-pill">
                🪐 Planet {result.newlyUnlockedPlanet} ပွင့်ပြီ!
              </div>
            ) : null}
            {result.newlyUnlockedOutfits.map((o) => (
              <div key={o.id} className="kb-unlock-pill gold">
                {o.icon} New Outfit: {o.name}!
              </div>
            ))}
            {result.newlyUnlockedFriends.map((f) => (
              <div key={f.id} className="kb-unlock-pill pink">
                💗 New Friend: {f.name}!
              </div>
            ))}
          </div>
        ) : null}

        {/* Missed Words Review (fixed: reflects every missed word accurately, collapses cleanly if 0 missed) */}
        {missedLines.length > 0 ? (
          <div className="kb-review-box">
            <div className="kb-review-heading">
              ပြန်လေ့ကျင့်ရန် စကားလုံးများ ({missedLines.length})
            </div>
            <ul className="kb-review-list">
              {missedLines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="kb-perfect-badge">
            ✓ မှားတဲ့စကားလုံး မရှိဘူး — တော်တယ်!
          </div>
        )}

        {victory && result.newlyUnlockedPlanet ? (
          <div className="kb-result-actions-stack">
            <button type="button" className="kb-btn-primary" onClick={onPlayAgain}>
              Planet {result.newlyUnlockedPlanet} ▶
            </button>
            <div className="kb-result-actions-row">
              <button type="button" className="kb-btn-secondary" onClick={onHome}>
                🪐 Map
              </button>
              <button
                type="button"
                className="kb-btn-secondary"
                onClick={onReplay ?? onPlayAgain}
              >
                🔄 Replay (P{planet})
              </button>
            </div>
          </div>
        ) : (
          <div className="kb-result-actions">
            <button type="button" className="kb-btn-secondary" onClick={onHome}>
              🪐 Map
            </button>
            <button
              type="button"
              className="kb-btn-primary"
              onClick={onReplay ?? onPlayAgain}
            >
              🔄 Replay (P{planet}) ▶
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
