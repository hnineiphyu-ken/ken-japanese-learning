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

## N4-B5 (L46-50) — Zoro, 2026-12-30
- Final batch done: 25 images (5 kaiwa 1280x720 + 20 scenes 800x600 webp) public/images/lessons/lesson-46..50/
- L46 just-done, L47 hearsay, L48 causative, L49 honorifics, L50 humble/farewell
- QA: docs/qa/lesson-batches/n4-b5-contact-sheet.png viewed, style consistent, no text/bubbles
- LESSON-BATCH-PLAN N4-B5 checked off. npm run build 0 errors.
- Flags: L46 groom ring mostly hidden; L47 kaiwa storm already raining slightly strong.

## N4-B5 small fixes — Zoro, 2026-12-30
- `ad9f461`: L47 kaiwa storm gathering not yet raining (dark clouds, wind-bent trees, dry street/glass, no rain streaks); L46 mondai-2-2 newlyweds groom gold ring clearly visible beside bride's ring.
- Contact sheet refreshed docs/qa/lesson-batches/n4-b5-contact-sheet.png, viewed. npm run build 0 errors.

## 2026-12-31 — Zoro: HIGH-only fix group E, N4-B5 (L47 done, L48 pending)
- Redrawn L47 `kaiwa.webp` (1280x720): Yamamoto (wavy hair, no glasses, navy suit) + Yamada (glasses, grey suit) calm indoors; phone forecast icons sun -> snowflake/down-arrow/wind, no text; sunny calm outside, no storm now, no Miller.
- Redrawn L47 `renshuu-c1.webp` (800x600): woman at HOME on sofa in cardigan/skirt holding a Bali beach photo/postcard; Bali only inside the photo, not in Bali.
- Redrawn L47 `mondai-2-2.webp` (800x600): Clara as a CHILD (~7) living in France in the past — French street, bakery, baguette, satchel, nostalgic golden light.
- Verified each full-size; contact sheet v3 `docs/qa/lesson-batches/n4-b5-contact-sheet-v3-2026-12-31.png` viewed (+ copy in your_files/kotoba-battle/lesson-n4-b5-contact-sheet-v3-2026-12-31.png). `npm run build` 0 errors.
- UNFIXED in this pass: L48 `renshuu-c2.webp` (parents sending older son to study in England) — still the old small-child image; needs a follow-up generation pass (4-image-per-response media limit reached with L41+L47x3). HIGH only; no MED/LOW touched. Not merged, hep untouched.

## 2026-12-31 — Zoro: HIGH fix L48 renshuu-c2 COMPLETE (N4-B5 group E closed)
- Redrawn L48 `renshuu-c2.webp` (800x600): parents (mother navy suit/bob, father glasses/charcoal suit/teal tie) waving off their older son (~19-20, tall, navy sweater) at the airport — textbooks under his arm, backpack, rolling suitcase with Union Jack sticker; London poster (Big Ben, Thames, red double-decker bus) on the wall, plane outside, blank boards, no text/bubbles. Replaces the old small-child image.
- Verified full-size individually; contact sheet v4 `docs/qa/lesson-batches/n4-b5-contact-sheet-v4-2026-12-31.png` viewed (+ copy in your_files/kotoba-battle/lesson-n4-b5-contact-sheet-v4-2026-12-31.png). `npm run build` 0 errors.
- N4-B5 HIGH items now all fixed (L47 x3 + L48 x1). HIGH only; no MED/LOW touched. Not merged, hep untouched.

## 2026-12-31 — Zoro: MED fix group G, N4-B5 (L46-50) COMPLETE
- Redrawn L46 `mondai-2-2.webp` (800x600): Yamada + Yamamoto newlywed couple AT HOME on sofa in casual clothes, tea mugs, both gold wedding rings visible (one each), blank wall calendar with flipped pages + green summer leaves + moving-in box = married 3 months ago; NO wedding dress/veil/bouquet/ceremony. 「山田さんと山本さんは3ヶ月前に結婚したばかりです。」
- Redrawn L48 `mondai-2-1.webp` (800x600): university/adult seminar — teacher standing aside with open inviting palm, five ADULT students (20s-30s, laptops/notebooks) freely speaking/discussing opinions; NO children, NO hand-raising. 「先生は学生に自由に意見を言わせます。」
- Redrawn L50 `kaiwa.webp` (1280x720): Miller (blonde, tan suit, burgundy tie, suitcase beside him) bowing deeply in grateful farewell to bucho ONLY — exactly two people; NO party crowd/bouquet/gifts/applause. 「心から 感謝いたします」
- Redrawn L50 `renshuu-c2.webp` (800x600): Vietnamese woman in teal ao dai bowing humbly in arrival greeting to Sato, conical hat souvenir on her suitcase, framed Ha Long Bay photo on wall; Vietnam origin reads instantly. 「ベトナムから参りました。」
- Redrawn L50 `mondai-2-1.webp` (800x600): older guest bent/struggling gripping a large bulging heavy brown bag with both hands, Sato leaning in with both hands reaching helpfully to carry it; NO refusing gesture.
- Verified each full-size individually (incl. L46 ring zoom; duplicate husband ring removed). Contact sheet v5 `docs/qa/lesson-batches/n4-b5-contact-sheet-v5-2026-12-31.png` viewed (+ copy in your_files/kotoba-battle/lesson-n4-b5-contact-sheet-v5-2026-12-31.png). `npm run build` 0 errors.
- Manifest updates needed (SLOT-MANIFEST.md lives on muse/zoro-lessons-slot-manifest, not this branch): L46 mondai-2-2, L48 mondai-2-1, L50 kaiwa, L50 renshuu-c2 (theme-only -> bunkei-scene), L50 mondai-2-1 (theme-only -> bunkei-scene) depicted-scene rows + verified 2026-12-31 full-size.
- MED group G only; LOW untouched. Not merged, hep untouched.

## 2026-12-31 — Zoro: LOW fix group, N4-B5 (L48-L50) COMPLETE
- L48 `kaiwa.webp` (1280x720): wall clock corrected to exactly 4:00 — long minute hand straight up at 12, short hour hand exactly toward 4 (was 12:20). Kimura bowing to bucho asking early leave unchanged. Verified full-size + clock zoom.
- L49 `renshuu-c2.webp` (800x600): spare black eyeglasses removed from desk in front of stacked books; Watt still wearing his own round glasses in his study with student at door. 「ワット先生は研究室にいらっしゃいます。」
- L50 `renshuu-c1.webp` (800x600): Miller pointing at schedule board — calendar/grid with soft colored blocks, NO readable text/letters/numbers — explaining to Sato + bucho. 「きょうの予定をご説明します。」
- L50 `mondai-2-2.webp` (800x600): guest (grey suit, briefcase, face visible) present at reception, Sato bowing/welcoming him with open-hand gesture; telephone on table beside staircase retained. 「電話は階段の横にございます。」
- Verified each full-size individually + L48 clock zoom. Contact sheet v6 `docs/qa/lesson-batches/n4-b5-contact-sheet-v6-2026-12-31.png` viewed (+ copy in your_files/kotoba-battle/lesson-n4-b5-contact-sheet-v6-2026-12-31.png). `npm run build` 0 errors.
- Manifest updates needed (SLOT-MANIFEST.md lives on muse/zoro-lessons-slot-manifest, not this branch): L48 kaiwa (clock 4:00), L49 renshuu-c2 (no spare glasses), L50 renshuu-c1 (schedule grid + pointing), L50 mondai-2-2 (guest welcomed at reception, phone by stairs) rows + verified 2026-12-31 full-size.
- LOW group only. Not merged, hep untouched.

## 2026-12-31 — Zoro: re-audit fix, N4-B5 COMPLETE
- L47 mondai-2-2: present-day narrator + listener indoors, narrator holding large photo album; child Clara in France exists only inside the framed photo (past + hearsay framing clear).
- L47 renshuu-c2: Maria canon (37, very long wavy dark-brown hair past chest, rust top) sick in bed coughing into tissue; red curly hair removed.
- L46 mondai-2-2: wife Yamamoto distinct from Sato (long chestnut side ponytail, rounder face); exactly 3 blank calendar month pages (grid only, no readable text) behind newlyweds, both rings visible.
- L48 renshuu-c2: mother age-plausible vs adult son (~55, grey-streaked bun, mature face); father distinct from bucho (mustache, no glasses, brown jacket).
- L50 kaiwa: bucho same face + thin rectangular glasses as L48 kaiwa / L50 renshuu-c1, distinct from blond Miller.
- L50 mondai-2-1: guest distinct face (curly silver hair, grey beard, round glasses, brown tweed) struggling with heavy bag, Sato helping.
- L50 mondai-2-2: Sato open-palm gesture directly to telephone on table beside staircase, guest looking at phone.
- L46 renshuu-c1: Karina identity clear (24, shoulder-length dark wavy hair, cream cardigan, backpack + textbook tote, leaving home); distinct from Maria (long hair) and Sato (bob/suit).
- Duplicate-cast check on v7 sheet: Sato/Miller/Yamada/bucho repeats are the same recurring characters; wife/Maria/Karina/guest/father/mother all distinct. Minor remaining: L48 renshuu-c1 generic mother still bob-like, L49 renshuu-c1 older man without glasses could read as a bucho variant — not in this re-audit list, untouched.
- Verified each redraw full-size; contact sheet v7 docs/qa/lesson-batches/n4-b5-contact-sheet-v7-2026-12-31.png viewed (+ copy your_files/kotoba-battle/lesson-n4-b5-contact-sheet-v7-2026-12-31.png). npm run build exit 0. Not merged, hep untouched.
