// Sprite frame manifest for the v2 strip player.
//
// Phase B + Phase 2 (art): Rule 28 generated strips, chroma-keyed and
// sliced into 256x256 bottom-center cells under
// assets/characters/strips/. All 5 Nebby outfits (Star Guardian +
// Comet Rider, Void Bat, Meteor Knight, Nebula Dragon) and all 5
// monster tiers use strip frames. Ken-approved pre-work batch 1+2:
// monster devil hurt (2f) and Nebby defeat (3f, all outfits) are
// strips too; monster defeat/victory still use per-pose webps.

const CHAR_BASE = '/kotoba-battle/assets/characters';
const STRIP_BASE = `${CHAR_BASE}/strips`;

const url = (name) => `${CHAR_BASE}/${name}.webp`;
const strip = (name, count) =>
  Array.from({ length: count }, (_, i) => `${STRIP_BASE}/${name}-${i + 1}.webp`);

/** Nebby frame sequences for an outfit texture prefix (e.g. 'nebby'). */
export function nebbyFrames(prefix = 'nebby') {
  return {
    idle: strip(`${prefix}-idle`, 4),
    attack: strip(`${prefix}-attack`, 3),
    hurt: strip(`${prefix}-hurt`, 2),
    victory: strip(`${prefix}-victory`, 3),
    defeat: strip(`${prefix}-defeat`, 3),
  };
}

/**
 * Monster frame sequences. Devil form: strip idle/attack/hurt +
 * pose defeat/victory. Friend form: strip happy bounce as idle/happy.
 */
export function monsterFrames(sprite, devil) {
  if (devil) {
    const p = `devil-${sprite}`;
    return {
      idle: strip(`${sprite}-devil-idle`, 3),
      attack: strip(`${sprite}-devil-attack`, 3),
      hurt: strip(`${sprite}-devil-hurt`, 2),
      defeat: [url(`${p}-defeat`)],
      happy: strip(`${sprite}-friend-happy`, 2),
      victory: [url(`${p}-victory`)],
    };
  }
  const p = sprite;
  return {
    idle: strip(`${sprite}-friend-happy`, 2),
    attack: [url(`${p}-charge`), url(`${p}-inhale`), url(`${p}-release`)],
    hurt: [url(`${p}-hurt`)],
    defeat: [url(`${p}-defeat`)],
    happy: strip(`${sprite}-friend-happy`, 2),
    victory: [url(`${p}-victory`)],
  };
}

/** Companion friend idle frames. */
export function companionFrames(sprite) {
  return {
    idle: strip(`${sprite}-friend-happy`, 2),
    happy: strip(`${sprite}-friend-happy`, 2),
  };
}

/** Flatten every frame URL in a frame-set object (for preloading). */
export function allFrameUrls(frameSet) {
  return [...new Set(Object.values(frameSet).flat())];
}
