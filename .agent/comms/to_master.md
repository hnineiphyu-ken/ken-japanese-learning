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

## Hurt direction fix (2026-12-22, Ken review catch)
Ken spotted on the Phase 2 QA sheet that Meteor Knight and Nebula Dragon hurt-1 leaned RIGHT into the hit, unlike Star Guardian/Comet Rider/Void Bat which recoil LEFT away from the monster. Regenerated both hurt strips (Rule 28 pipeline, green chroma, corner-sample key + despill + defringe, column-gap slicing, 256x256 bottom-center, baseline y=244, ~185px content height): hurt-1 now clearly recoils back-left with arms flailing and eyes shut, hurt-2 recovers upright facing right. Replaced only the 4 hurt webps; manifest unchanged; sw.js stays kotoba-battle-v47. QA sheet: phase2-outfits-qa-hurtfix-2026-12-22.png (all 5 outfits hurt-1/2, zero fringe/clipping, baselines aligned). Build: npm run build:game 0 errors.

## Pre-work batch 1+2 (2026-12-22, Ken-approved)
Ken approved pre-making design frames while awaiting Yuki review, stacked
on this branch as one art batch:
1. Monster devil hurt strips: 5 tiers x 2f = 10 frames
   (`<tier>-devil-hurt-1/2.webp`). Hurt-1 recoils back-RIGHT away from
   Nebby's hit (monsters face left), hurt-2 recovers upright.
   Comet-imp hurt baseline matched to its floating idle (bottom y=206).
2. Nebby defeat strips: 5 outfits x 3f = 15 frames
   (`<prefix>-defeat-1/2/3.webp`): stagger back-left -> sit down ->
   dizzy seated settle, uniform idle-derived scale, seated shorter.
Rule 28 pipeline throughout; zero green-fringe pixels in all 25 frames
(programmatic), no clipping. QA sheet:
phase2-monster-hurt-nebby-defeat-qa-2026-12-22.png.
Wiring: spriteManifest devil hurt + Nebby defeat now strip sequences
(165 referenced files verified present); SpriteStage defeat plays once
and holds last frame at 2.5fps (was looping at 1fps). Build:
npm run build:game 0 errors (game-J52eHSCa.js 263.37 kB); stale bundle
game-CrxNT5Vb.js removed; sw.js stays kotoba-battle-v47.
Regenerations: void-bat devil hurt regen rejected (identity drift);
original pose rotated 10deg clockwise at slicing for clear recoil.
Nebula-dragon devil hurt-1 rotated 8deg clockwise likewise.

## Monster redesign Standard 17 (2026-12-22, Ken-approved)
Ken rejected current monsters (devil not menacing, tiers look alike).
New locked design, cute-first then Dark devil derived, renamed:
Hoshi (star-slime, blue/teal jelly), Sui (comet-imp), Mori (void-bat),
Iwa (meteor-golem), Ryuu (nebula-dragon, Dark Ryuu v2 brow/fang).
Standard 17 frames/monster = 85: devil idle4/attack3/hurt2/victory3/
defeat2 + cute happy3 (cute victory reuses happy). Rule 28 strips,
256x256 cells, faces left, devil hurt recoils right. Base poses
replaced from locked concepts; 80 old-identity pose files deleted
(blink/breath/charge/inhale/release/hurt/defeat/victory x2 forms x5).
Manifest repointed fully to new strips; display names updated in
gameConfig (MONSTER_TIERS Dark <name>, FRIENDS/chapters/quests/quotes
new names; internal slugs/save keys and Nebby outfit names unchanged).
QA sheet monster-standard17-qa-2026-12-22.png viewed: identity/direction
consistent, no clipping, edge-fringe scan clean (only pink-ear edge px).
Builds: build:game 0 errors (game-Bs2D1Sik.js), site build 0 errors;
sw.js stays v47 (unmerged).

## Mori scale fix (2026-12-22, Ken-approved)
Mori body read much smaller than other tiers (wide wingspan capped
scale in 256 cell; devil idle bbox h135 vs Hoshi 202/Sui 184/Iwa 175).
Regenerated all 17 Mori frames (devil idle4/attack3/hurt2/victory3/
defeat2 + cute happy3) with wings close/folded beside body, body+ears
~198px tall in cell (idle bbox 185x198), comparable to other tiers.
Base poses devil-void-bat.webp/void-bat.webp replaced from new
idle-1/happy-1. Rule 28 pipeline, fringe scan ~0 (4px total), no
clipping. QA monster-mori-scalefix-qa-2026-12-22.png viewed with
Hoshi/Sui/Iwa/Ryuu idle refs. build:game 0 errors; sw stays v47.

## Nebby outfit redesign strips (2026-12-22 late, Ken-approved)
- Nebby-based fashion progression (NOT monster cosplay): Star Guardian / Comet Rider / Void Bat v3 (near-black midnight, silver trim, moon clasp) / Meteor Knight / Nebula Dragon royal. Concepts nebby-outfit-v2-concept-* + nebby-outfit-v3-concept-void-bat.
- 75 frames replaced in strips/ (5 outfits x idle4/attack3/hurt2/victory3/defeat3), same filenames/manifest. -front.webp per outfit replaced with new idle-1; 40 unreferenced old pose files deleted. No old outfit identity reachable.
- QA: nebby-outfit-redesign-qa-2026-12-22.png (75 frames, #0E1329 gold baselines) viewed; consistent ~205px scale across outfits, Void Bat clearly darker than Star Guardian, zero clipping, edge fringe scan clean (5 legit teal/purple px).
- Builds: build:game + site 0 errors. sw v47 unchanged. Awaiting Master/Yuki review, not merged.

## Nebby direction fix (2026-12-22 late, Ken-approved)
- Idle+attack face/gaze was 3/4 viewer-facing; regenerated idle4+attack3
  for all 5 outfits (35 frames) in strong RIGHT profile: gaze locked
  right toward enemy, hood opening right, cloak trailing left, attack
  star projectile pointing right. Hurt/victory/defeat and -front.webp
  avatars unchanged.
- QA: nebby-direction-fix-qa-2026-12-22.png (35 frames + hurt-1 refs,
  #0E1329 gold baselines) viewed; every frame clearly faces/gazes right,
  zero clipping, fringe scan clean (<=2 legit px). build:game 0 errors;
  sw v47 unchanged. Awaiting Master/Yuki review, not merged.

## Nebby hurt direction fix (2026-12-22 late, Ken-approved)
- Hurt frames were viewer/front-facing while recoiling; regenerated
  hurt2 for all 5 outfits (10 frames) in strict RIGHT profile matching
  idle/attack: hurt-1 knockback recoils back-left (leaning back, feet
  skidding, arms flung, eyes shut profile grimace, cloak flaring right
  from impact), hurt-2 upright recovery, hand clutching chest,
  determined gaze right. No viewer-facing faces.
- QA: nebby-hurt-direction-fix-qa-2026-12-22.png (hurt1-2 + idle-1 ref
  per outfit, #0E1329 gold baselines) viewed; profile right + recoil
  left readable in all 10, 256 cells baseline y=244, ~205px scale,
  zero green fringe, zero clipping. build:game 0 errors; sw v47
  unchanged. Awaiting Master/Yuki review, not merged.

## Final polish pass (2026-12-23, Gojo — ownership from Zoro per Ken)
Per from_master.md directive (Yuki audit PASS 9.6/10, 160/160 frames):
1. TopBar.jsx:20 avatarSrc + MapScreen.jsx:72 nebbySrc now point to
   `/kotoba-battle/assets/characters/strips/${prefix}-idle-1.webp`
   (was old `-front.webp`); verified all 5 outfit idle-1 files exist,
   zero `-front.webp` references remain in game src.
2. sw.js cache bumped kotoba-battle-v47 → v48.
3. Builds: `npm run build:game` 0 errors (game-BWHoUF7k.js 263.07 kB,
   gzip 82.23 kB; stale game-Bs2D1Sik.js removed); root `npm run build`
   0 errors (built in 4.58s). Hashed bundles synced in
   public/kotoba-battle/.
- Polish commit: `98d5c18` fix(kotoba-battle): final polish — strip
  idle avatars in TopBar/Map, SW cache v48 (on top of b00b8df).
- Not self-merged to main. Ready for Kei/Hachiware merge review.
  Note: `.agent/comms/to_master.md` is tracked on this branch only;
  `.agent/` is untracked on main — handle at merge.
