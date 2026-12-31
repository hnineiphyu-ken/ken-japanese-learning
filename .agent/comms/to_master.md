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

## Directive 3 N5-B2 (L7–L11) — DONE (Zoro, 2026-12-30, awaiting Ken gate)
- **Branch:** `muse/zoro-lessons-n5-b2` from origin/main (not merged, hep untouched). **Commit:** `c31398b`.
- **What:** 25 images (5/lesson: kaiwa 1280×720 + renshuu-c1/c2 + mondai-2-1/2-2 800×600 webp) at `public/images/lessons/lesson-07/` … `lesson-11/`. L7 tools/giving-receiving, L8 adjectives/towns, L9 likes/skills, L10 existence/positions, L11 counters (7 tables / 4 apples / 3 people+2 dogs / 5 envelopes verified exact).
- **Style:** Modern slice-of-life anime per style guide, cast locks consistent, zero text/speech bubbles/stick figures.
- **QA:** `docs/qa/lesson-batches/n5-b2-contact-sheet.png` viewed; N5-B2 checked off in LESSON-BATCH-PLAN.md; `npm run build` 0 errors.
- **Flags (minor):** L9 kaiwa tickets read slightly like blank papers; L9 piano sheet music faint abstract notation; L10 post office uses red 〒 symbol; L11 market background produce piles distant.

## Directive 3 N5-B2 Small Fixes — DONE (Zoro, 2026-12-30, awaiting Ken gate)
- **Branch:** `muse/zoro-lessons-n5-b2` (not merged, hep untouched). **Commit:** `b58b1ea`.
- **What:** L9 kaiwa tickets now colored coral/teal concert-ticket stubs with perforation + music-note motif, no text; L9 piano (mondai-2-1) sheet music blank cream pages, no notation; L11 market (renshuu-c2) background produce piles removed/neutral crates+awnings, exactly 4 red apples foreground unambiguous. L10 red 〒 symbol kept (not lettering).
- **QA:** refreshed `docs/qa/lesson-batches/n5-b2-contact-sheet.png` viewed; `npm run build` 0 errors.

## HIGH Fix Group C N5-B2 L11 — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b2` (not merged, hep untouched).
- **What:** L11 kaiwa regenerated: WANG (short black hair, dark teal sweater, no glasses — not blonde Miller) at post-office counter handing parcel to postal clerk; parcel label blank with kangaroo-silhouette motif only (Australia cue, zero letters/text/bubbles). Same path/dims 1280×720 webp.
- **Counts re-verified, no change needed:** L11 renshuu-c1 tables = exactly 7 and renshuu-c2 apples = exactly 4, confirmed full-res visually + visual-grounding count (7 and 4); foreground unambiguous, no background extra tables/apples. Files untouched.
- **QA:** refreshed `docs/qa/lesson-batches/n5-b2-contact-sheet.png` viewed; `npm run build` 0 errors.

## MED Fix Group C N5-B2 (L7/L9/L10) — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b2` (not merged, hep untouched). LOW untouched.
- **What (7 images redrawn, same paths/dims, verified full-size):** L7 kaiwa inside Yamada home, Tomoko serving coffee, Maria admiring the spoon (この スプーン、すてきですね), no gift-bag doorway; L9 kaiwa evening phone call at home, Kimura apologetically declining (coat/bag ready, prior plan with friend), no tickets/daytime office; L9 mondai-2-1 piano replaced with Karina painting skillfully (カリナさんは 絵が 上手です reibun); L9 mondai-2-2 redrawn to father hurrying home early for son's birthday (きょうは 息子の 誕生日ですから、早く 帰ります bunkei — note: this sentence IS in repo data); L10 kaiwa two-moment: Miller asks where Asia Store is (woman points to white building) + clerk points to nam pla bottles on the BOTTOM shelf; L10 mondai-2-1 framed photo ON table, cat UNDER chair; L10 mondai-2-2 post office (red 〒, post box, scooter) beside bank (columns, ATM, coin emblem), no text.
- **QA:** each verified full-size; contact sheet v4 viewed; `npm run build` 0 errors.
- **Manifest updates needed (slot-manifest branch):** lesson-07/kaiwa depiction, lesson-09/kaiwa depiction, lesson-09/mondai-2-1 -> カリナさんは 絵が 上手です (bunkei-scene), lesson-09/mondai-2-2 depiction (sentence unchanged), lesson-10/kaiwa depiction, lesson-10/mondai-2-1 + mondai-2-2 depictions (sentences unchanged).

## 2026-12-31 — Zoro LOW fixes N5-B2 (L7-11) DONE
- Ken authorized LOW round 2026-12-31; branch `muse/zoro-lessons-n5-b2`, not merged, hep untouched.
- 2 redrawn same paths/dims, Modern Slice-of-Life, no text/bubbles/stick figures, verified full-size + contact sheet v5 viewed:
  - L8 kaiwa: Tomoko added — Yamada Ichiro + wife Tomoko waving in doorway, Santos + Maria (37yo long dark-brown hair) bowing goodbye at dusk (そろそろ 失礼します), exactly 4 adults.
  - L8 mondai-2-2: Sato clearly adult office outfit (navy blazer/pencil skirt/heels/handbag) walking quiet old street, parked bicycle.
- Contact sheet `lesson-n5-b2-contact-sheet-v5-2026-12-31.png` (your_files/kotoba-battle) + repo QA sheet refreshed, viewed. `npm run build` 0 errors.
- Manifest rows for coordinator: lesson-08/kaiwa depiction (+Tomoko, Maria long hair); lesson-08/mondai-2-2 depiction Sato adult quiet street. Verified 2026-12-31 full-size.
- Remaining note: L7 kaiwa Maria still curly-auburn lookalike (not in this LOW task list).

## 2026-12-31 — Zoro LOW Maria lookalike fix N5-B2 L7 kaiwa DONE
- Ken authorized LOW round 2026-12-31 ("LOW တွေ ဆက်ပြင်ပါ"); branch `muse/zoro-lessons-n5-b2`, not merged, hep untouched.
- L7 kaiwa redrawn same path/dims 1280x720 webp: Maria now canon 37yo, very long dark-brown waist-length hair (was curly-auburn lookalike), same Yamada-home scene — Tomoko serving coffee, Maria admiring spoon, Santos + Yamada seated. Modern Slice-of-Life, no text/bubbles. Verified full-size.
- Contact sheet `lesson-n5-b2-contact-sheet-v6-2026-12-31.png` (your_files/kotoba-battle) + repo QA sheet refreshed, viewed. `npm run build` 0 errors.
- Manifest row for coordinator: lesson-07/kaiwa depiction Maria canon long dark-brown hair. Verified 2026-12-31 full-size.

## 2026-12-31 — Zoro re-audit fixes N5-B2 (L7-11) DONE
- Branch `muse/zoro-lessons-n5-b2` from origin tip 22d1a72, not merged, hep untouched. No cast copies on this branch.
- 5 redrawn same paths/dims, Modern Slice-of-Life, no text/bubbles/stick figures, verified full-size: L11 renshuu-c1 corporate meeting room (presentation screen, carpet, glass wall, not classroom) exactly 7 tables count-verified; L10 kaiwa single unified Asia-store scene, Miller once, clerk points to bottom-shelf fish-sauce bottles, no invented girl; L9 kaiwa Kimura coat+bag on, apologetic phone decline, friend waiting in doorway = prior plan; L8 mondai-2-2 Sato adult office outfit (long pencil skirt/heels) quiet Nara street (奈良は静かな町です); L9 renshuu-c2 theme-only redrawn to repo sentence マリアさんはかたかなが少しわかります — Maria 37 long dark hair studying blank flash cards.
- Maria lookalike search B2: no curly-auburn short-hair Maria remaining (L7/L8/L9 Maria long dark canon; Karina shoulder-wavy is Karina).
- DO-NOT-WIRE (theme/identity unverifiable, left as-is): L7 mondai-2-1 (scissors naming only), L8 renshuu-c1 (sakura adjective, companion unspecified), L10 renshuu-c2 (woman identity unspecified), L11 mondai-2-2 (5 envelopes vs postcard-count sentences).
- Contact sheet `lesson-n5-b2-contact-sheet-v7-2026-12-31.png` (your_files/kotoba-battle) viewed. `npm run build` 0 errors.
