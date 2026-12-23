// Sprite frame manifest for the v2 strip player.
//
// Phase B + Phase 2 (art): Rule 28 generated strips, chroma-keyed and
// sliced into 256x256 bottom-center cells under
// assets/characters/strips/. All 5 Nebby outfits (Star Guardian +
// Comet Rider, Void Bat, Meteor Knight, Nebula Dragon) and all 5
// monster tiers use strip frames. Ken-approved pre-work batch 1+2:
// monster devil hurt (2f) and Nebby defeat (3f, all outfits) are
// strips too; monster redesign Standard 17 strips (Hoshi/Sui/Mori/Iwa/Ryuu).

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
 * Monster frame sequences (redesign 2026-12-22: Hoshi/Sui/Mori/Iwa/Ryuu,
 * Standard 17 frames). Devil: idle4/attack3/hurt2/victory3/defeat2
 * strips. Friend: happy3 strip as idle/happy/victory/attack/hurt/defeat.
 */
export function monsterFrames(sprite, devil) {
  if (devil) {
    return {
      idle: strip(`${sprite}-devil-idle`, 4),
      attack: strip(`${sprite}-devil-attack`, 3),
      hurt: strip(`${sprite}-devil-hurt`, 2),
      defeat: strip(`${sprite}-devil-defeat`, 2),
      happy: strip(`${sprite}-friend-happy`, 3),
      victory: strip(`${sprite}-devil-victory`, 3),
    };
  }
  const happy = strip(`${sprite}-friend-happy`, 3);
  return {
    idle: happy,
    attack: happy,
    hurt: happy,
    defeat: happy,
    happy,
    victory: happy,
  };
}

/** Companion friend idle frames. */
export function companionFrames(sprite) {
  return {
    idle: strip(`${sprite}-friend-happy`, 3),
    happy: strip(`${sprite}-friend-happy`, 3),
  };
}

/** Flatten every frame URL in a frame-set object (for preloading). */
export function allFrameUrls(frameSet) {
  return [...new Set(Object.values(frameSet).flat())];
}
