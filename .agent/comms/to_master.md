# To Master — Kotoba Battle v2 Phase 2 Art (4 Unlockable Nebby Outfits)

**Status:** Complete, awaiting review/merge. Branch `muse/gojo-kotoba-v2-outfits` from `origin/main` (`8ef874c`). Not merged to main.

## Commit
- `48852dc` feat(kotoba-battle): Phase 2 outfit strips — 4 unlockable Nebby outfits (48 frames), SW v47
- (this log committed separately on the same branch)

## Frames (48 total, 12 per outfit, all 256×256 transparent webp)
Under `public/kotoba-battle/assets/characters/strips/`:
- `nebby-comet-rider-{idle-1..4,attack-1..3,hurt-1..2,victory-1..3}.webp`
- `nebby-void-bat-{idle-1..4,attack-1..3,hurt-1..2,victory-1..3}.webp`
- `nebby-meteor-knight-{idle-1..4,attack-1..3,hurt-1..2,victory-1..3}.webp`
- `nebby-nebula-dragon-{idle-1..4,attack-1..3,hurt-1..2,victory-1..3}.webp`

Idle = standing/inhale/blink/exhale; attack = anticipation/cast/release;
hurt = recoil/flash-recover; victory = cheer windup/jump cheer/happy settle.

## Pipeline (Rule 28)
- 16 per-action single-row strips generated on flat bright-green chroma,
  outfit identity from existing `<prefix>-front.webp`, pose/proportion
  reference from Star Guardian strips. No baked glow/halo/shadow/text.
- Corner-sampled (0,0) chroma key per strip, green despill, 1px defringe
  erosion, column-gap slicing (no fixed grid), bottom-center anchored in
  256×256 cells, baseline y=244, airborne lift preserved on victory jump.
- Scale: idle matched to Star Guardian idle height (~221px content).
  Generated strips drew inconsistent character heights per action, so
  attack/hurt/victory were scaled to Star Guardian's per-action median
  content heights (209/185/179px) to prevent in-game size jumps.
- Attack release frames (wide cape/wing span) width-capped at 244px in
  comet-rider, void-bat, nebula-dragon; no clipping.

## QA
- Dark-space #0E1329 contact sheet with gold baseline guides, all 48
  frames + Star Guardian reference row:
  `~/workspace/your_files/kotoba-battle/phase2-outfits-qa-2026-12-22.png`
  (not committed, per Phase B precedent).
- Verified visually + programmatically: zero green-dominant opaque pixels
  in all 48 frames (no fringe), zero clipping, consistent right-facing
  (idle 3/4 with rightward gaze, attack strongly right), scale matches
  Star Guardian row, baselines aligned.
- Regenerations during generation: void-bat idle and meteor-knight idle
  (first attempts too front-facing). Minor accepted drift: meteor-knight
  helmet shows two small gold stars in some poses; nebula-dragon chest
  ornament slightly more ornate than front reference.

## Wiring / build
- `games/kotoba-battle/src/stage/spriteManifest.js`: `nebbyFrames()` now
  returns strip sequences for all 5 outfits; defeat keeps per-pose webp.
  Header comment updated. All 65 referenced files verified present.
- `npm run build:game` — 0 errors (39 modules, game-CrxNT5Vb.js 263.35 kB,
  gzip 82.24 kB). Superseded bundle game-kqumhgty.js removed.
- `npm run build` (site) — 0 errors, built in 3.79s.
- `public/kotoba-battle/sw.js` cache bumped kotoba-battle-v46 → v47.
