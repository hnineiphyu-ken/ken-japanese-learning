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

## 2026-12-30 — Zoro N5-B5 (L22–25) complete
- Branch `muse/zoro-lessons-n5-b5` from origin/main, commit `51854a3`, not merged, hep untouched.
- 20 images: L22–25 each kaiwa 1280×720 + renshuu-c1/c2 + mondai-2-1/2-2 800×600 webp under `public/images/lessons/lesson-XX/`.
- QA contact sheet `docs/qa/lesson-batches/n5-b5-contact-sheet.png` viewed; style consistent, cast locks, no readable text/bubbles/stick figures. N5-B5 checked off in LESSON-BATCH-PLAN.md. `npm run build` 0 errors.
- Flags: tiny illegible line marks on floor-plan/magazine props; L25 mondai-2-1 uses thought cloud for world-travel daydream. N5 batches complete; paused before N4-B1.

## 2026-12-30 — Zoro N5-B5 small fixes
- Commit `e9c8818` on `muse/zoro-lessons-n5-b5`, not merged, hep untouched.
- L22 kaiwa desk/wall floor-plan sheets now blank cream paper (no lines/marks); L22 mondai-2-2 coffee-table magazine blank cover. L25 thought cloud kept.
- Contact sheet refreshed `docs/qa/lesson-batches/n5-b5-contact-sheet.png`, viewed. `npm run build` 0 errors. Paused before N4-B1.

## HIGH Fix Group C N5-B5 L22 — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b5` (not merged, hep untouched).
- **What:** L22 mondai-2-1 regenerated: Sato (Batch-0 cast lock: dark navy-black bob) center-frame in a clothing shop WEARING A BRIGHT RED KNIT SWEATER (red hat removed, no hats anywhere, only red clothing in image), beige pleated skirt; foreground pair points toward/identifies her among muted-color shoppers and garment racks. No text/bubbles. Same path/dims 800×600 webp.
- **QA:** verified full-size; refreshed `docs/qa/lesson-batches/n5-b5-contact-sheet.png` viewed; `npm run build` 0 errors.

## MED Fix Group D N5-B5 (L22–L24) — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b5` (pushed, not merged; hep untouched; LOW untouched). 3 images regenerated same paths/dims, each verified full-size.
- **What:** L23 kaiwa Karina phones the library from a bus stop outside the station entrance (blank sign), notebook in hand, bus approaching, only a tiny distant white building across park trees — not already at the library (本田駅から12番のバスに乗って、図書館前で降りてください…図書館は公園の中の白い建物です); L24 kaiwa PLANNING Sunday move at cafe table — Karina + Wang + Yamada (car keys) + Miller, blank calendar with one day circled red, wrapped bento, no moving boxes/truck (ワンさん、日曜日引っ越しですね。手伝いに行きましょうか…山田さんとミラーさんが来てくれます); L22 mondai-2-2 apartment viewing in tatami 和室, agent opens fusuma revealing 押し入れ with stacked futons, Wang looking in (押し入れです。布団を入れる所ですよ).
- **QA:** contact sheet refreshed `docs/qa/lesson-batches/n5-b5-contact-sheet.png`, viewed; `npm run build` 0 errors. No readable text/bubbles in regenerated images (tiny illegible marks only on bus plate / table magazine).
- **Manifest mapping updates (for SLOT-MANIFEST):** lesson-23/kaiwa theme-only → kaiwa-match「どうやって行きますか」phone-directions note; lesson-24/kaiwa stays kaiwa-match with planning-not-moving-day note; lesson-22/mondai-2-2 theme-only → kaiwa-scene ダイニングキッチンと和室ですね…押し入れです。布団を入れる所ですよ。

## LOW Fix N5-B5 (L24–L25) — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b5` (pushed, not merged; hep untouched). 2 images regenerated same paths/dims, each verified full-size.
- **What:** L24 renshuu-c1 Sato is the giver handing bouquet to a back-view neutral recipient (face/identity unspecified, not Miller — also fixes reversed giving direction); L25 renshuu-c2 adult working woman in long trench coat + trousers + ankle boots walking in rain under clear umbrella (no school skirt/uniform).
- **QA:** contact sheet refreshed `docs/qa/lesson-batches/n5-b5-contact-sheet.png`, viewed; v5 copy `lesson-n5-b5-contact-sheet-v5-2026-12-31.png` in your_files/kotoba-battle; `npm run build` 0 errors. No text/bubbles in regenerated images.
- **Manifest mapping updates (for SLOT-MANIFEST):** lesson-24/renshuu-c1 stays bunkei-scene 佐藤さんはわたしに花をくれました (Sato giver, back-view unspecified recipient note); lesson-25/renshuu-c2 stays bunkei-scene 雨が降っても、出かけます (adult woman trousers/trench note).

## RE-AUDIT Fix N5-B5 (L22–L25) — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b5` from origin tip `7456d17` (pushed, not merged; hep/main untouched). 8 images regenerated same paths/dims, each verified full-size.
- **What:** L24 kaiwa Karina + Wang ONLY planning Sunday move (Yamada/Miller absent, nobody blond/glasses), open bento with onigiri/omelette clearly food (not gift box, no ribbon/wrapping), blank calendar Sunday circled red + blank checklist; L23 kaiwa Karina adult outfit (cream cardigan, white collared blouse, long navy trousers, loafers, tote — no school skirt/uniform) phoning at bus stop, bus approaching, white library across park; L24 mondai-2-1 real kanji stroke scene — Miller teaching Karina, upright correct 山 (large + 2 small grid copies, teaching content only, no other/fake text; manifest note: style-guide no-text exception same as L18 renshuu-c1 kanji glyphs); theme-only redraws to nearest real sentences: L22 mondai-2-1 わたしはカリナさんがかいた絵が好きです (Karina + her Fuji/sakura painting, Sato admiring; red-sweater scene replaced), L23 mondai-2-1 体の調子が悪いとき、「元気茶」を飲みます (ill Miller in bed drinking steaming tea, thermometer/tissues), L25 mondai-2-2 安かったら、パソコンを買いたいです (Sato holding blank price tag + purse at laptop counter, all tags/screens blank).
- **Maria lookalike search L22–L25:** no curly-auburn Maria; found Karina drawn waist-long Maria-like in L24 renshuu-c2 + L25 renshuu-c1 — both redrawn to Karina canon shoulder-length dark wavy hair (umbrella lending to Kimura ponytail/green blazer; rainy-day home reading). L25 kaiwa auburn ponytail is Kimura canon (brown ponytail, green blazer), left as is. No duplicate `cast/` copies on this branch (only lesson-22…25), nothing to sync from batch0 tip `53a9045`.
- **QA:** contact sheet refreshed `docs/qa/lesson-batches/n5-b5-contact-sheet.png`, viewed; v6 copy `lesson-n5-b5-contact-sheet-v6-2026-12-31.png` in your_files/kotoba-battle; `npm run build` 0 errors. Minor: faint abstract chalkboard marks top-right L24 kaiwa.
- **Manifest mapping updates (for SLOT-MANIFEST):** lesson-22/mondai-2-1 theme-only → bunkei-scene わたしはカリナさんがかいた絵が好きです。; lesson-23/mondai-2-1 theme-only → bunkei-scene 体の調子が悪いとき、「元気茶」を飲みます。; lesson-25/mondai-2-2 theme-only → bunkei-scene 安かったら、パソコンを買いたいです。; lesson-24/kaiwa stays kaiwa-match (Karina+Wang only, open bento note); lesson-23/kaiwa stays kaiwa-match (adult outfit note); lesson-24/mondai-2-1 stays bunkei-scene わたしはミラーさんに漢字を教えてもらいました (real 山 stroke sheet note); lesson-24/renshuu-c2 + lesson-25/renshuu-c1 stay bunkei-scene (Karina shoulder-length canon note). DO-NOT-WIRE remaining in L22–L25: none theme-only.
