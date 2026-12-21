import React, { useState } from 'react';
import { FRIENDS, OUTFITS } from '../engine/gameConfig.js';
import { getUnlockedFriends } from '../engine/saveStore.js';

export default function CollectionScreen({
  save,
  onSelectOutfit,
  onSelectCompanion,
  onBack,
}) {
  const [tab, setTab] = useState('outfit');
  const unlockedFriends = getUnlockedFriends(save.planetStars);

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
            👑 Outfit
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'friends'}
            className={`kb-seg-btn ${tab === 'friends' ? 'active' : ''}`}
            onClick={() => setTab('friends')}
          >
            💗 Friends ({unlockedFriends.length}/5)
          </button>
        </div>
      </div>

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
                  <img
                    src={`/kotoba-battle/assets/characters/${outfit.texturePrefix}-front.webp`}
                    alt={outfit.name}
                    className={`kb-col-sprite ${!unlocked ? 'dimmed' : ''}`}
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
                    <img
                      src={`/kotoba-battle/assets/characters/${friend.sprite}.webp`}
                      alt={friend.name}
                      className={`kb-col-sprite ${!unlocked ? 'dimmed' : ''}`}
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

      <div className="kb-collection-footer">
        <button type="button" className="kb-btn-secondary" onClick={onBack}>
          ← Home Map
        </button>
      </div>
    </div>
  );
}
