// Sprite frame manifest for the v2 strip player.
//
// Phase A (code reboot): frame sequences are built from the existing
// per-pose transparent webps, played with uniform scale and a
// bottom-center pivot — no per-pose offset metrics.
// Phase B (art): generated Rule 28 strips will replace these sources
// behind the same manifest shape.

const CHAR_BASE = '/kotoba-battle/assets/characters';

const url = (name) => `${CHAR_BASE}/${name}.webp`;

/** Nebby frame sequences for an outfit texture prefix (e.g. 'nebby'). */
export function nebbyFrames(prefix = 'nebby') {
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
 * Monster frame sequences. Devil form uses the `devil-` prefixed set;
 * friend form uses the plain set. Base frame has no pose suffix.
 */
export function monsterFrames(sprite, devil) {
  const p = devil ? `devil-${sprite}` : sprite;
  return {
    idle: [url(p), url(`${p}-breath`), url(`${p}-blink`), url(`${p}-breath`)],
    attack: [url(`${p}-charge`), url(`${p}-inhale`), url(`${p}-release`)],
    hurt: [url(`${p}-hurt`)],
    defeat: [url(`${p}-defeat`)],
    happy: [url(`${p}-victory`), url(`${p}-breath`)],
    victory: [url(`${p}-victory`)],
  };
}

/** Companion friend idle frames. */
export function companionFrames(sprite) {
  const p = sprite;
  return {
    idle: [url(p), url(`${p}-breath`), url(`${p}-blink`), url(`${p}-breath`)],
    happy: [url(`${p}-victory`), url(`${p}-breath`)],
  };
}

/** Flatten every frame URL in a frame-set object (for preloading). */
export function allFrameUrls(frameSet) {
  return [...new Set(Object.values(frameSet).flat())];
}
