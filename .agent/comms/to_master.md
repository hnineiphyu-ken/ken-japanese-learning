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

## 2026-12-30 — Directive 3 N4-B3 (L36–40) DONE — Zoro
- Branch `muse/zoro-lessons-n4-b3` from origin/main, commit `6f1c621`, 25 images (kaiwa 1280×720 + 4 scenes 800×600 per lesson), QA `docs/qa/lesson-batches/n4-b3-contact-sheet.png` viewed, plan checked off, `npm run build` 0 errors. Not merged, hep untouched. Paused for Ken gate before N4-B4.
- Flags: L39 mondai-2-1 distant accident indistinct (traffic jam clear); L36 kaiwa Sato stretches in blazer.

## 2026-12-30 — Directive 3 N4-B3 small fixes DONE — Zoro
- Branch `muse/zoro-lessons-n4-b3`, fix commit `64d22c2`: L36 kaiwa Sato now in teal athletic zip jacket + leggings + running shoes stretching in park (no blazer); L39 mondai-2-1 traffic jam cause clear — stopped bumper-to-bumper cars with brake lights, orange cones + striped barricade narrowing lane ahead, no graphic accident.
- QA contact sheet refreshed `docs/qa/lesson-batches/n4-b3-contact-sheet.png`, viewed; `npm run build` 0 errors. Not merged, hep untouched. Paused for Ken gate before N4-B4.

## 2026-12-31 — MED fix group F N4-B3 (L36–40) DONE — Zoro
- Branch `muse/zoro-lessons-n4-b3`, fix commit `65b24dd`: 7 MED slots redrawn (LOW untouched) — L36 kaiwa Maria (long hair, exercise clothes) stretches in park while Sato stands with newspaper, not exercising; L37 kaiwa Miller dismayed at spiderweb-cracked laptop, younger brother present bowing apologetic (passive cause readable); L37 mondai-2-2 train foot stepped on, brown shoe on top of victim black shoe flat on floor, correct contact; L38 kaiwa Kimura+Miller park walk, Miller with camera realizing he forgot milk (empty tote pointed at, milk carton in Kimura's bag), no balcony watering; L38 mondai-2-2 leaving home, door ajar/unlocked behind him, forehead-slap realization, no key in hand; L39 mondai-2-1 waiting at bus stop checking wristwatch, no bus, distant traffic jam + cones/barricade accident; L40 kaiwa Miller+Sato ONLY in restaurant discussing party venue/long table.
- QA: each redraw verified full-size; contact sheet NEW `docs/qa/lesson-batches/n4-b3-contact-sheet-v4-2026-12-31.png` viewed. `npm run build` 0 errors. Not merged, hep untouched.

## 2026-12-31 — LOW fix N4-B3 (L36–40) DONE — Zoro
- Branch `muse/zoro-lessons-n4-b3`, fix commit `b3f90a9`: 4 LOW slots redrawn — L36 mondai-2-2 refuser large foreground holding green-tea cup, palm refusal to offered beer mug, coworkers drinking beer smaller in background; L37 mondai-2-1 Sato shocked holding empty open bag, thief running in mid-ground clutching a visible brown bifold wallet; L39 renshuu-c1 TV clearly shows news studio anchor at desk with dotted world-map backdrop and blank lower-third bar (no readable text), Sato shocked on sofa; L40 mondai-2-1 huge snow peak with tiny climbers on the high ridge and blank altitude marker post in foreground (no numbers).
- QA: each redraw verified full-size; contact sheet NEW `docs/qa/lesson-batches/n4-b3-contact-sheet-v5-2026-12-31.png` viewed (+ copy your_files/kotoba-battle/lesson-n4-b3-contact-sheet-v5-2026-12-31.png). `npm run build` 0 errors. Not merged, hep untouched.

## 2026-12-31 — RE-AUDIT fix N4-B3 (L36–40) DONE — Zoro
- Branch `muse/zoro-lessons-n4-b3` (from origin tip `eef74a2`), 6 slots redrawn, each verified full-size: L36 kaiwa Sato adult outfit (navy blazer + long trousers, newspaper; Maria canon 37 long dark hair stretching); L36 mondai-2-2 before/after split (past: drinking beer happily, empty mugs; now: green tea, palm refusal) = 前はよくお酒を飲みましたが、今は飲まなくなりました。; L37 kaiwa Tanaka + Miller conversation in office, Miller recounting, cracked laptop on desk, brother ONLY in small bordered inset panel; L37 mondai-2-2 adult commuter woman (trench coat, long trousers, heels, plain tote — no school skirt/loafers/charm), man's shoe on her shoe; L39 mondai-2-2 redrawn to real L39 bunkei 事故で電車が止まりました。 (stopped train, red signal, cones/barricade, accident car at crossing, waiting passengers); L40 renshuu-c2 redrawn to real L40 sentence このズボンをはいてみてもいいですか。 (in repo data reibun/grammar; Miller holding navy trousers asking clerk by fitting room) — replaces theme-only その話は本当かどうか、わかりません。 mapping.
- Theme-only in B3: all 3 (L36 mondai-2-2, L39 mondai-2-2, L40 renshuu-c2) now depict real repo sentences; no DO-NOT-WIRE remaining in B3. L40 mondai-2-1 height number still not shown in image (known limit, unchanged).
- Duplicate cast check: md5 over 25 webp = no duplicate files; intentional same-person only (L36 mondai-2-2 before/after, L37 kaiwa inset brother, mirrors).
- QA: contact sheet NEW `docs/qa/lesson-batches/lesson-n4-b3-contact-sheet-v6-2026-12-31.png` viewed (+ copy your_files/kotoba-battle/). `npm run build` 0 errors. Not merged, hep untouched.
