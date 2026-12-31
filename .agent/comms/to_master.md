# Worker Reports (To Master Kei / Hachiware)

> **Channel:** Project-Local `.agent/comms/to_master.md` (Active Queue Only — pruned on merge to `main`).

## Active Queue

*(Idle — queue cleared on merge to `main`.)*

## Latest Shipped
- **Kotoba Battle v2 — N4 Aurora Galaxy Art (`100` N4 frames / `260` total strips, `N4_ART_READY = true`, SW `v51`):** Merged `origin/muse/zoro-kotoba-n4-art` (`7263bfe`) into `main`.

## Nebby Logo (2026-12-24, Gojo — from_master directive)
- Branch `muse/gojo-kotoba-nebby-logo` from origin/main (5301e88).
- Logo: generated front-facing Nebby head bust matching redesigned
  mascot (midnight-blue starry hood, cat-ear tips, gold trim, blue
  star eyes, diamond star brooch), magenta chroma keyed + defringed,
  512x512 transparent `public/kotoba-battle/assets/nebby-logo.webp`.
  Ken approved preview before wiring.
- QA: verified at 38x38 (incl. circular crop) and 84x84 on #101736 —
  face/gold trim/star eyes read clearly, no fringe.
- Wiring: TopBar avatar -> `${BASE_URL}assets/nebby-logo.webp`
  (unused findOutfit/nebbyFrames imports removed); styles.css
  scale(2.05) zoom hack removed (100%/100%/cover).
- sw.js cache v52 -> v53. Builds: build:game 0 errors
  (game-CMwyOGpB.js 341.09 kB, game-BmnXKdyh.css; stale bundles
  removed); root build 0 errors (3.72s).
- Commit: `d900e6e` feat(kotoba-battle): Nebby logo for TopBar
  avatar, SW cache v53. Not self-merged; ready for Kei/Hachiware
  merge review.

## K1 Weak-Word Dojo — DONE (awaiting Ken pre-check, K2 not started)
- **Commit:** `0ad9c20` on `muse/zoro-kotoba-v22-arcade` (pushed, not merged; TopBar.jsx / nebby-logo.webp untouched).
- **What:** `saveStore.mistakes` map (missCount + masteryHits, backward-compatible; legacy saves seed from wordStats wrong>correct, existing fields preserved) + `bonusStars`; every battle answer feeds the queue; MapScreen `🔁 Review Weak Words` entry with live `Review (N)` badge; DojoScreen rematch — 2 consecutive correct clears a word + ⭐ bonus, fresh miss resets mastery; distractors scoped to the word's lesson pool.
- **Verification:** `npm run build:game` + root `npm run build` 0 errors, stale bundles deleted (now `game-Bchr0-MF.js` / `game-DTHCmIeH.css`). Node logic check: miss→hit→hit clears + bonus 1; legacy parse seeds mistakes, preserves xp/unlocked/stars. Headless Chrome seeded save: badge `Review (3)`, zero page scroll 390×844 + 1440×900 (480px column), 0 page errors.
- **QA:** `docs/qa/kotoba-v22/k1-dojo-badge-390x844.png`, `k1-dojo-battle-390x844.png`, `k1-dojo-battle-desktop-1440x900.png`.
- **Flags:** Dojo has no monster/sprite stage (clean quiz card only); bonus stars are a separate counter, not planet stars; entry button disabled at Review (0).

## K1 Small Fixes — DONE (Ken pre-check round, K2 not started)
- **Commit:** see git log (fix on `muse/zoro-kotoba-v22-arcade`, pushed, not merged; TopBar.jsx / nebby-logo.webp untouched).
- **What:** DojoScreen now shows equipped-outfit Nebby strip sprite (idle cycle; victory frames on correct/cleared, hurt frames on wrong) beside a Burmese speech bubble carrying the status line; bonus stars labelled as collection record (စုဆောင်းမှတ်တမ်း) in dojo meta line + badge/entry tooltips, Map entry shows `⭐ N စုပြီး`. No new economy.
- **Verification:** `build:game` + root `build` 0 errors, stale bundles deleted (now `game-BJbVCyQf.js` / `game-DXGzEWYU.css`). Headless Chrome seeded save (Review (3), ⭐ 2): zero scroll 390×844 (layout 788/788), 0 page errors, screenshot viewed — Nebby + speech bubble clean, no clutter.
- **QA:** `docs/qa/kotoba-v22/k1-dojo-battle-390x844.png` (refreshed).

## Nebby Dojo Gi Animation — DONE (Ken-approved concept, K2 not started)
- **Commit:** `72aaae1` on `muse/zoro-kotoba-v22-arcade` (pushed, not merged; TopBar.jsx / nebby-logo.webp untouched).
- **What:** 9 new Rule 28 strips (256×256 transparent bottom-center, facing right): `nebby-dojo-idle-{1..4}` training bounce/punch cycle, `nebby-dojo-cheer-{1..3}` victory cheer, `nebby-dojo-encourage-{1..2}` encouraging fist-pump. Identity per brain sheet hood-off lock: spiky navy hair, two small navy horns, gold-star headband, NO hood, cream gi + navy belt. DojoScreen now uses Dojo Gi frames (idle loop / cheer on correct+cleared / encourage on wrong) instead of equipped outfit sprite; sprite box enlarged 124×108.
- **Verification:** `build:game` + root `build` 0 errors, stale bundles deleted (now `game-BU_1cSMW.js` / `game-D636d20X.css`). Headless Chrome seeded save (Review (3), ⭐ 2): zero scroll 390×844 (844/844), 0 page errors, dojo idle frame loading confirmed.
- **QA:** `docs/qa/kotoba-v22/k1-dojo-battle-390x844.png` (refreshed); strip QA sheet `nebby-dojo-gi-strips-qa-2026-12-24.png` shown to Ken.

## K2 Endless Nebula — DONE (awaiting Ken pre-check, K3 not started)
- **Commit:** `03c523e` on `muse/zoro-kotoba-v22-arcade` (pushed, not merged; TopBar.jsx / nebby-logo.webp untouched).
- **What:** New `EndlessScreen.jsx` — 3-heart survival duel mixing unlocked N5 (L1–unlockedPlanet) + N4 (L26–unlockedPlanetN4) words, JP→MM/MM→JP with furigana always; 5 correct hits defeat a monster, tier escalates through all 10 MONSTER_TIERS then cycles with rising Wave; score 100+tier×10 per correct, speed-crit (<2.5s) x1.5, Fever (3-streak) x2, both x3; wrong answer loses a heart, resets streak, feeds Dojo mistakes queue; hearts/score/streak/best HUD; game over panel with score/best/best streak/wins + Retry/Map. `saveStore.bestEndlessScore` + `bestEndlessStreak` persisted (backward-compatible default 0, legacy save fields preserved). MapScreen mode row: Dojo entry + 🌌 Endless Nebula entry with Best score.
- **Verification:** `build:game` + root `build` 0 errors, stale bundles deleted (now `game-CbvLxd7-.js` / `game-DrTfNrAQ.css`). Node check: legacy save parses with best=0 defaults, xp/unlocked preserved; seeded pool (unlocked 6/30) = 495 words (307 N5 + 188 N4). Headless Chrome seeded save: HUD + game-over screenshots, zero scroll 390×844 (844/844, layout 788/788), 0 page errors; map entry viewed, no clutter.
- **QA:** `docs/qa/kotoba-v22/k2-endless-hud-390x844.png`, `k2-endless-gameover-390x844.png` (seeded via `?endlessTest=` dev hook, same pattern as `?animTest=1`).
- **Flags:** No XP/planet-star reward from Endless yet (score/best only); monster HP is fixed 5 hits every tier (difficulty rises via tier score + word pool, not HP); companion friend-shield does not block heart loss in Endless.

## K2 Small Fixes — DONE (Ken pre-check round, K3 not started)
- **Commit:** `a433d17` on `muse/zoro-kotoba-v22-arcade` (pushed, not merged; TopBar.jsx / nebby-logo.webp untouched).
- **What:** (1) Endless XP reward — `calcEndlessXp` 2 XP/correct + 5 XP/monster defeated, capped 80/run, awarded once on game over via existing save XP/level system (savedRef guard, retry resets), shown as ✨ XP +N (+ Level Up note) on game-over panel. (2) Companion friend-shield in Endless — equipped companion blocks the first heart loss per run, HUD shows 🛡 Shield (ready, blue) / Shield ✕ (used, struck-through), stage shield-block feedback + Burmese status, resets on retry.
- **Verification:** `build:game` + root `build` 0 errors, stale bundles deleted (now `game-Cuqcdqwb.js` / `game-BkP6DHht.css`). Node check: calcEndlessXp 12 correct/2 wins = 34, cap 80, 0 = 0. Headless Chrome seeded save (companion Hoshi, Lv.3): game-over screenshot shows 🛡 Shield HUD + ✨ XP +34, zero scroll 390×844 (844/844), 0 page errors.
- **QA:** `docs/qa/kotoba-v22/k2-endless-gameover-390x844.png` (refreshed).
- **Flags:** Shield is 1 block/run regardless of companion skill.shieldBlocks (per Ken spec "first heart loss"); HUD Best wraps to a second line when shield indicator present (still zero scroll).

## K3 Audio Replay + Battle Juice — DONE (v2.2 K1–K3 complete, awaiting Yuki full review)
- **Commit:** `85a55e4` on `muse/zoro-kotoba-v22-arcade` (pushed, not merged; TopBar.jsx / nebby-logo.webp untouched).
- **What:** (1) Shared `engine/speech.js` + `components/AudioReplayButton.jsx` — 1-tap 🔊 Japanese pronunciation replay on the word card in Battle, Endless, and Dojo. speechSynthesis ja-JP (rate 0.85, Japanese voice preferred), graceful fallback when API unavailable (button disabled with Burmese tooltip). Speaks kana/japanese only, never Burmese. **Anti-leak:** in reverse (MM→JP) questions the button is disabled (🔇) until the player answers, since the Japanese word is the answer; in meaning (JP→MM) it is always available. This also fixes the old Battle-only button which leaked reverse answers. (2) `soundEngine.feverChime(combo)` — pitch-escalating chime for fever streaks x3→x10 (clamped), wired in Battle + Endless (ignite at x3 unchanged). (3) SpriteStage CRIT/FEVER impact burst — single crisp ring at the enemy slot on projectile landing (560ms), auto-cleared at 380ms so bursts never stack/ghost; Rule 28 strips untouched.
- **Verification:** `build:game` + root `build` 0 errors, stale bundles deleted (now `game-_ng0AbGq.js` / `game-Bxs_QjYZ.css`). Headless Chrome seeded save: mobile 390×844 reverse question shows 🔇 disabled anti-leak state, desktop 1440×900 meaning question shows 🔊 enabled; zero scroll both (844/844, 900/900), 0 page errors, screenshots viewed.
- **QA:** `docs/qa/kotoba-v22/k3-audio-replay-390x844.png`, `k3-audio-replay-desktop-1440x900.png` (plus existing k1/k2 shots in same folder).
- **Flags:** Actual TTS voice quality depends on device voices (headless QA verifies button/state, not audio output); fever chime pitch caps at x10.

## v2.2 Summary for Yuki Review (branch `muse/zoro-kotoba-v22-arcade`, not merged)
- K1 Weak-Word Dojo: `0ad9c20` (+ comms `562a5e7`), small fixes `ba3eaca`, Dojo Gi animation `72aaae1`
- K2 Endless Nebula: `03c523e`, small fixes (XP + companion shield) `a433d17`
- K3 Audio Replay + Juice: `85a55e4`
- All batches: builds clean, QA in `docs/qa/kotoba-v22/`, TopBar.jsx/nebby-logo.webp untouched (Gojo collision guard), hep/main untouched.

## v2.2 Release Merge — DONE (Geto, 2026-12-28, Yuki 9.8/10 PASS)
- Merged `muse/gojo-kotoba-nebby-logo` (59008d4) first: merge `e9f304f8` — TopBar.jsx + nebby-logo.webp kept, clean `.kb-avatar-img` (100%/100%/cover, no scale hack).
- Merged `muse/zoro-kotoba-v22-arcade` (0cedaa5) second: merge `ae4f1e3b` (parents e9f304f8 + 0cedaa5) — styles.css keeps BOTH Gojo avatar fix AND Zoro Dojo/Endless/Audio CSS; to_master combined Gojo+Zoro summaries.
- SW cache bumped to `kotoba-battle-v54`. Fresh single bundle pair: `game-C9z1rfNK.js` (359.72 kB) + `game-CYzy5yfR.css` (37.53 kB); stale Gojo bundles removed.
- Builds: `npm run build:game` 0 errors (44 modules, 2.13s); root `npm run build` 0 errors (4.62s).
- Sanity: bundle contains nebby-logo ref, Weak-Word Dojo, Endless Nebula; 7 QA shots in docs/qa/kotoba-v22/, 9 nebby-dojo strips present.
- Pushed origin/main via GitHub API (git protocol unavailable from VM); hep untouched.

## 2026-12-30 — Zoro: Directive 3 Batch 0 Shared Master Cast COMPLETE
- Branch `muse/zoro-lessons-batch0-cast` from origin/main; hep untouched, no self-merge. Commit `5efc6a6`.
- 14 cast portraits at `public/images/lessons/cast/<slug>.webp` (1:1 512×512): Miller, Sato, Yamada, Santos, Karina, Watt, Gupta, Tawapon, Schmidt reused exact from `muse/zoro-lesson1-modern-anime` Lesson 1 set; Maria, Kimura, Watanabe, Boy Kid, Girl Kid generated fresh in locked Modern Slice-of-Life Anime style.
- QA contact sheet: `docs/qa/lesson-batches/batch-0-cast-sheet.png` (viewed: style consistent, chest-up framing, pale backdrop, no text/bubbles). Batch 0 checked off in `docs/art-bible/LESSON-BATCH-PLAN.md`. `npm run build` 0 errors.
- Flags: Maria slightly warmer/more painterly and resembles Karina (coral blouse distinguishes); Girl Kid reads ~8–10 rather than 7; Watanabe grey-at-temples subtle.
- Paused — N5-B1 not started, awaiting Ken gate.

## 2026-12-30 — Zoro: Batch 0 small fixes (Ken gate)
- Commit `100390a` on `muse/zoro-lessons-batch0-cast`: Maria redrawn clearly distinct from Karina (curly auburn-copper shoulder hair, freckles, hazel eyes, coral blouse + cream cardigan, clean cel shading); Girl Kid redrawn reading ~7 (round cheeks, chin-length bob + bangs, pink clip/cardigan); Watanabe grey temples now clearly visible (charcoal suit, teal tie, no glasses).
- Contact sheet refreshed `docs/qa/lesson-batches/batch-0-cast-sheet.png` (viewed). `npm run build` 0 errors.
- Paused — N5-B1 not started, awaiting Ken gate.

## 2026-12-31 — Zoro: HIGH fix group A (Batch 0 cast portraits)
- Tawapon redrawn: 19yo Thai male student, youthful, messy black hair, teal hoodie + backpack strap, no glasses, NO lab coat/suit — clearly distinct from Yamada. `public/images/lessons/cast/tawapon.webp` 512x512.
- Maria redrawn: 37yo Brazilian woman, mature, very long wavy dark-brown hair past chest to frame bottom (L16 long-hair point), rust wrap blouse + cream cardigan. `public/images/lessons/cast/maria.webp` 512x512.
- Verified each full-size individually + refreshed `docs/qa/lesson-batches/batch-0-cast-sheet.png` (viewed). `npm run build` 0 errors. No hep, no merge.
- Flag: style guide cast table still lists Tawapon as mid-20s researcher/lab coat and has no Maria row — needs updating to textbook canon (not edited in this HIGH-only fix).

## 2026-12-31 — Zoro: MED fix group A (Batch 0 cast portraits)
- Redrawn 512x512, same paths, Modern Slice-of-Life Anime, no text/bubbles: Gupta reads ~42 (grey temples, stubble, mature face, light-blue shirt/navy tie); Watt ~45 target, reads late-40s (grey-streaked brown hair, round glasses, grey-flecked moustache, beige tweed — clearly distinct from young blond Miller); Yamada ~38 (mature face, rectangular glasses, grey suit, blank ID badge — clearly distinct from 19yo hoodie Tawapon); Boy Kid age ~6 (round cheeks, large head proportion, blue star T-shirt).
- Verified EVERY changed image full-size individually + contact sheet v4 `lesson-batch0-cast-contact-sheet-v4-2026-12-31.png` (viewed). `npm run build` 0 errors. No hep, no merge, LOW untouched.
- Honest flag: Watt reads slightly older than 45 (late-40s/early-50s, older-looking than Schmidt 52 in sheet) and the four new portraits are a touch more painterly/detailed than the older cel portraits; ages/distinctness targets met, style family kept.

## 2026-12-31 — Zoro: LOW fix (Batch 0 cast portraits)
- Sato redrawn reading 29 (mature office worker, black bob, navy blazer); Karina 24 with clear student cue (backpack strap + plain notebook, casual cardigan/tee); Kimura reading 29 (ponytail, green blazer); Girl Kid ~7 (round cheeks, pink clip/cardigan, framed farther back).
- Uniform head scale/framing: Maria zoomed out slightly, Watanabe zoomed in (crop), Boy/Girl/Karina/Gupta scaled to match the portrait set head scale.
- Watt redrawn reading ~45 (not older: light grey streaks only, no deep wrinkles, round glasses, beige tweed) in clean cel; Gupta/Yamada/Boy Kid redrawn in clean cel matching the older portraits, painterly texture reduced, identities kept (Gupta 42 grey temples/stubble; Yamada grey suit/rectangular glasses/blank ID badge; Boy ~6 blue star tee).
- All 512x512 same paths, Modern Slice-of-Life Anime, no text/bubbles. Verified each changed image full-size + contact sheet v5 `lesson-batch0-cast-contact-sheet-v5-2026-12-31.png` (viewed). `npm run build` 0 errors. No hep, no merge.
- Honest flags: Gupta cel is flatter than the soft-gradient portraits; Yamada reads slightly younger than 38 (mid-30s); Kimura reads late-20s.

## 2026-12-31 — Zoro: Re-audit fix F (cast age youthification)
- Maria redrawn reading ~37 (not 28): mature face, defined cheekbones/jaw, subtle under-eye + smile lines, long dark wavy hair, rust wrap top + cream cardigan kept. Sato redrawn reading ~29 and Kimura ~29: mature adult face shape, smaller less-round eyes, faint smile/under-eye lines, outfits/hair kept (Sato black bob/navy blazer; Kimura ponytail/green blazer). Boy Kid redrawn ~6 (round cheeks, smaller shoulders, blue star tee); Girl Kid adjusted ~7 (narrower smaller torso, pink clip/cardigan kept). All 512x512 same paths, uniform head scale/framing, clean cel, no text/bubbles.
- Verified each changed portrait full-size individually + contact sheet v6 `lesson-batch0-cast-contact-sheet-v6-2026-12-31.png` (viewed). `npm run build` 0 errors. No hep, no merge.
- Honest flags: at full size Maria can read late-30s to ~40 and Kimura early-30s (under-eye lines strongest); Sato reads ~29-31. Ages are now clearly older than the youthified versions, not younger.
