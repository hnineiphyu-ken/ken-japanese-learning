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

// Flip to true once Phase B N4 Aurora strips (kaze/ame/kage/tetsu/tsuki + nebby-aurora-sage) land.
export const N4_ART_READY = false;

const N4_MONSTER_FALLBACK = {
  kaze: 'star-slime',
  ame: 'comet-imp',
  kage: 'void-bat',
  tetsu: 'meteor-golem',
  tsuki: 'nebula-dragon',
};

const N4_OUTFIT_FALLBACK = {
  'nebby-aurora-sage': 'nebby',
};

const resolveOutfitPrefix = (prefix) =>
  N4_ART_READY ? prefix : (N4_OUTFIT_FALLBACK[prefix] ?? prefix);

const resolveMonsterSprite = (sprite) =>
  N4_ART_READY ? sprite : (N4_MONSTER_FALLBACK[sprite] ?? sprite);

const strip = (name, count) =>
  Array.from({ length: count }, (_, i) => `${STRIP_BASE}/${name}-${i + 1}.webp`);

/** Nebby frame sequences for an outfit texture prefix (e.g. 'nebby'). */
export function nebbyFrames(prefix = 'nebby') {
  const resolved = resolveOutfitPrefix(prefix);
  return {
    idle: strip(`${resolved}-idle`, 4),
    attack: strip(`${resolved}-attack`, 3),
    hurt: strip(`${resolved}-hurt`, 2),
    victory: strip(`${resolved}-victory`, 3),
    defeat: strip(`${resolved}-defeat`, 3),
  };
}

/**
 * Monster frame sequences (redesign 2026-12-22: Hoshi/Sui/Mori/Iwa/Ryuu,
 * plus N4 Aurora tiers Kaze/Ame/Kage/Tetsu/Tsuki, Standard 17 frames).
 * Devil: idle4/attack3/hurt2/victory3/defeat2 strips.
 * Friend: happy3 strip as idle/happy/victory/attack/hurt/defeat.
 */
export function monsterFrames(sprite, devil) {
  const resolved = resolveMonsterSprite(sprite);
  if (devil) {
    return {
      idle: strip(`${resolved}-devil-idle`, 4),
      attack: strip(`${resolved}-devil-attack`, 3),
      hurt: strip(`${resolved}-devil-hurt`, 2),
      defeat: strip(`${resolved}-devil-defeat`, 2),
      happy: strip(`${resolved}-friend-happy`, 3),
      victory: strip(`${resolved}-devil-victory`, 3),
    };
  }
  const happy = strip(`${resolved}-friend-happy`, 3);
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
  const resolved = resolveMonsterSprite(sprite);
  return {
    idle: strip(`${resolved}-friend-happy`, 3),
    happy: strip(`${resolved}-friend-happy`, 3),
  };
}

/** Flatten every frame URL in a frame-set object (for preloading). */
export function allFrameUrls(frameSet) {
  return [...new Set(Object.values(frameSet).flat())];
}
