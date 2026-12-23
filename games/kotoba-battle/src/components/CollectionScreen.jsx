import React, { useEffect, useMemo, useState } from 'react';
import { FRIENDS, OUTFITS } from '../engine/gameConfig.js';
import { getUnlockedFriends } from '../engine/saveStore.js';
import { companionFrames, nebbyFrames } from '../stage/spriteManifest.js';

// Live animated idle preview: cycles the idle frame sequence.
function IdlePreview({ frames, alt, dimmed }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (frames.length < 2) return undefined;
    const id = window.setInterval(
      () => setIdx((i) => (i + 1) % frames.length),
      420
    );
    return () => window.clearInterval(id);
  }, [frames]);
  return (
    <img
      src={frames[Math.min(idx, frames.length - 1)]}
      alt={alt}
      className={`kb-col-sprite${dimmed ? ' dimmed' : ''}`}
      draggable={false}
    />
  );
}

// v2 collection (blueprint 3A): clean 2-column card grid toggling
// Outfits (6) and Befriended Monsters (10) with animated idle preview.
export default function CollectionScreen({
  save,
  onSelectOutfit,
  onSelectCompanion,
  onBack,
}) {
  const [tab, setTab] = useState('outfit');
  const unlockedOutfits = OUTFITS.filter((o) => o.isUnlocked(save.planetStars));
  const unlockedFriends = getUnlockedFriends(save.planetStars);

  const outfitIdle = useMemo(
    () =>
      Object.fromEntries(
        OUTFITS.map((o) => [o.id, nebbyFrames(o.texturePrefix).idle])
      ),
    []
  );
  const friendIdle = useMemo(
    () =>
      Object.fromEntries(
        FRIENDS.map((f) => [f.id, companionFrames(f.sprite).idle])
      ),
    []
  );

  return (
    <div className="kb-collection-wrap">
      <div className="kb-collection-header">
        <div>
          <span className="kb-side-kicker">NEBBY COLLECTION</span>
          <h2 className="kb-collection-title">
            {tab === 'outfit' ? 'Outfit Collection' : 'Monster Friends'}
          </h2>
        </div>

        <div className="kb-segmented-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'outfit'}
            className={`kb-seg-btn ${tab === 'outfit' ? 'active' : ''}`}
            onClick={() => setTab('outfit')}
          >
            👑 Outfit ({unlockedOutfits.length}/{OUTFITS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'friends'}
            className={`kb-seg-btn ${tab === 'friends' ? 'active' : ''}`}
            onClick={() => setTab('friends')}
          >
            💗 Friends ({unlockedFriends.length}/{FRIENDS.length})
          </button>
        </div>
      </div>

      <div className="kb-collection-scroll">
        {tab === 'outfit' ? (
          <div className="kb-collection-grid">
            {OUTFITS.map((outfit) => {
              const unlocked = outfit.isUnlocked(save.planetStars);
              const equipped = save.equippedOutfit === outfit.id;
              return (
                <button
                  key={outfit.id}
                  type="button"
                  disabled={!unlocked}
                  className={`kb-col-card ${equipped ? 'equipped' : ''} ${
                    !unlocked ? 'locked' : ''
                  }`}
                  onClick={() => unlocked && onSelectOutfit(outfit.id)}
                >
                  <div className="kb-col-sprite-box">
                    <IdlePreview
                      frames={outfitIdle[outfit.id]}
                      alt={outfit.name}
                      dimmed={!unlocked}
                    />
                    {!unlocked ? <span className="kb-col-lock">🔒</span> : null}
                    {equipped ? <span className="kb-col-badge">Equipped ✓</span> : null}
                  </div>
                  <strong className="kb-col-name">
                    {outfit.icon} {outfit.name}
                  </strong>
                  <span className="kb-col-desc">{outfit.conditionMy}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <>
            <div className="kb-collection-grid">
              {FRIENDS.map((friend) => {
                const unlocked = friend.isUnlocked(save.planetStars);
                const equipped = save.companionId === friend.id;
                return (
                  <button
                    key={friend.id}
                    type="button"
                    disabled={!unlocked}
                    className={`kb-col-card ${equipped ? 'equipped' : ''} ${
                      !unlocked ? 'locked' : ''
                    }`}
                    onClick={() => unlocked && onSelectCompanion(friend.id)}
                  >
                    <div className="kb-col-sprite-box">
                      <IdlePreview
                        frames={friendIdle[friend.id]}
                        alt={friend.name}
                        dimmed={!unlocked}
                      />
                      {!unlocked ? <span className="kb-col-lock">🔒</span> : null}
                      {equipped ? <span className="kb-col-badge">Active ✓</span> : null}
                    </div>
                    <strong className="kb-col-name">{friend.name}</strong>
                    <span className="kb-col-desc">
                      {unlocked
                        ? `${friend.skill.icon} ${friend.skill.labelMy}`
                        : `Planet ${friend.bossPlanet} Boss နိုင်ရင် ပွင့်မယ်`}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="kb-col-hint">
              Boss ကို နိုင်ရင် monster က friend ဖြစ်လာပြီး Shield / Buff ပေးပါမယ် 💗
            </p>
          </>
        )}
      </div>

      <div className="kb-collection-footer">
        <button type="button" className="kb-btn-secondary" onClick={onBack}>
          ← Home Map
        </button>
      </div>
    </div>
  );
}
