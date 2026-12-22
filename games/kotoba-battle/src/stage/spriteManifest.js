// Sprite frame manifest for the v2 strip player.
//
// Phase B (art): Rule 28 generated strips, chroma-keyed and sliced
// into 256x256 bottom-center cells under assets/characters/strips/.
// Nebby Star Guardian (default outfit) and all 5 monster tiers use
// strip frames. Hurt/defeat poses and the 4 unlockable Nebby outfits
// still use the per-pose webps (outfit strips are Phase 2).

const CHAR_BASE = '/kotoba-battle/assets/characters';
const STRIP_BASE = `${CHAR_BASE}/strips`;

const url = (name) => `${CHAR_BASE}/${name}.webp`;
const strip = (name, count) =>
  Array.from({ length: count }, (_, i) => `${STRIP_BASE}/${name}-${i + 1}.webp`);

/** Nebby frame sequences for an outfit texture prefix (e.g. 'nebby'). */
export function nebbyFrames(prefix = 'nebby') {
  if (prefix === 'nebby') {
    return {
      idle: strip('nebby-idle', 4),
      attack: strip('nebby-attack', 3),
      hurt: strip('nebby-hurt', 2),
      victory: strip('nebby-victory', 3),
      defeat: [url('nebby-defeat')],
    };
  }
  return {
    idle: [
      url(`${prefix}-front`),
      url(`${prefix}-breath`),
      url(`${prefix}-blink`),
      url(`${prefix}-breath`),
    ],
    attack: [
      url(`${prefix}-anticipation`),
      url(`${prefix}-cast`),
      url(`${prefix}-release`),
    ],
    hurt: [url(`${prefix}-hurt`)],
    victory: [url(`${prefix}-victory`)],
    defeat: [url(`${prefix}-defeat`)],
  };
}

/**
 * Monster frame sequences. Devil form: strip idle/attack + pose
 * hurt/defeat. Friend form: strip happy bounce as idle/happy.
 */
export function monsterFrames(sprite, devil) {
  if (devil) {
    const p = `devil-${sprite}`;
    return {
      idle: strip(`${sprite}-devil-idle`, 3),
      attack: strip(`${sprite}-devil-attack`, 3),
      hurt: [url(`${p}-hurt`)],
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
