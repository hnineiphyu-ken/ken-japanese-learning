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

## Directive 3 N5-B4 (L17–L21) — DONE (Zoro, 2026-12-30, awaiting Ken/Yuki gate)
- **Branch:** `muse/zoro-lessons-n5-b4` from origin/main `91f0bcd` (pushed, not merged; hep untouched). **Commit:** `c2f579b`.
- **Images:** 25 total — per lesson kaiwa 1280×720 + renshuu-c1/c2 + mondai-2-1/2-2 800×600 webp in `public/images/lessons/lesson-17/` … `lesson-21/`. L17 clinic/no-photo/passport/Sunday sleep/pharmacy; L18 camera hobby/kanji reading/ski/music/handwash; L19 diet party/sumo/Fuji/horse/tennis; L20 Fuji plan cafe/casual meal/beer/rainy home/5:30 clock (dots only); L21 football opinion/rain umbrella/convenient station/shinkansen/party prep.
- **QA:** `docs/qa/lesson-batches/n5-b4-contact-sheet.png` viewed — style consistent, cast locks match Batch 0, no text/bubbles/stick figures. N5-B4 checked off in LESSON-BATCH-PLAN.md. `npm run build` 0 errors.
- **Flags (minor):** Matsumoto/Kobayashi/Yoshiko have no Batch 0 portrait (prompt-described; Matsumoto reads younger with glasses in L21 kaiwa); L18 animal prints detailed not silhouettes; L19 Sato tennis skirt reads school-like; L21 light rain already falling in renshuu-c1.

- 2026-12-30 N5-B4 small fixes (Zoro): L21 kaiwa Matsumoto older adult grey temples+glasses, L19 mondai-2-2 Sato adult navy athletic tennis wear (not school-like), L21 renshuu-c1 dark rain-coming sky dry/no rain yet. Contact sheet refreshed, build 0 errors. SHA 663c8ac

## HIGH Fix Group C N5-B4 L19 — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b4` (not merged, hep untouched).
- **What:** L19 kaiwa regenerated: Matsumoto Yoshiko (dark updo, teal party dress) offers Maria (Batch-0 cast lock: curly auburn hair, freckles, coral top + cream cardigan) a glass sundae dish of pink+white ICE CREAM scoops — strawberry cake removed, no cake anywhere. Diet context: Maria holds only a small salad plate, tempted/wavering expression; party guests/balloons background. No text/bubbles. Same path/dims 1280×720 webp.
- **QA:** verified full-size; refreshed `docs/qa/lesson-batches/n5-b4-contact-sheet.png` viewed; `npm run build` 0 errors.

## MED Fix Group D N5-B4 (L17–L21) — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b4` (pushed, not merged; hep untouched; LOW untouched). 7 images regenerated same paths/dims, each verified full-size.
- **What:** L19 kaiwa Maria now 37yo long dark-brown wavy hair to waist (cast canon), Matsumoto still offers ICE CREAM sundae, no cake; L18 kaiwa Santos points to large prominent HORSE photo (特に馬), cat/dog/bird photos secondary; L21 kaiwa beer now in izakaya, wall clock ~8:35 + Santos checking watch/coat ready to leave before tonight 10pm match, TV OFF dark — no live match; L17 mondai-2-2 pharmacy removed → feverish man in bed at home, medicine/thermometer, steaming bath behind door he must not enter (熱がありますから、おふろに入らないでください); L19 mondai-2-1 no longer riding → cafe summer-vacation planning, wistful at horse brochure photo + fishing photo + blank calendar (馬に乗ったり、釣りをしたりしたいです / never ridden); L20 mondai-2-1 two adult colleagues caught in heavy rain, no umbrellas (あっ、雨！傘、持ってる？ううん); L21 mondai-2-2 invitation at doorway, blank balloon invitation card handed over, balloons inside, nobody decorating (明日のパーティーに来るでしょう？).
- **QA:** contact sheet refreshed `docs/qa/lesson-batches/n5-b4-contact-sheet.png`, viewed; `npm run build` 0 errors. No text/bubbles in regenerated images.
- **Manifest mapping updates (for SLOT-MANIFEST):** lesson-17/mondai-2-2 theme-only → bunkei-scene 熱がありますから、おふろに入らないでください。; lesson-19/mondai-2-1 theme-only → bunkei-scene 夏休みは馬に乗ったり、釣りをしたりしたいです。; lesson-20/mondai-2-1 theme-only → mondai-scene 女：あっ、雨！男：傘、持ってる？女：ううん。; lesson-21/mondai-2-2 → 明日のパーティーに来るでしょう？ (invitation); L18/L19/L21 kaiwa stay kaiwa-match with horse-photo / long-hair Maria / TV-off-future-match notes.

## LOW Fix N5-B4 (L18–L21) — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b4` (pushed, not merged; hep untouched). 10 images regenerated same paths/dims, each verified full-size.
- **What:** L18 mondai-2-1 Maria 37yo waist-length dark-brown hair listening to music (old curly-auburn lookalike gone); L18 mondai-2-2 adult man washing hands before set meal (not boy); L18 renshuu-c1 Miller reading book with clear kanji glyphs 山川本語 visible on open page (teaching content, no other text); L19 kaiwa exactly two women, no salad plate/no background guests/no food platters, Matsumoto offers ICE CREAM sundae, Maria (long hair) hand-up wavering + hand on waist = diet premise; L20 mondai-2-2 indoor office, wall clock exactly 5:30 (dots only), no station/train; L20 renshuu-c1 sukiyaki pot steaming at Tanaka house, host Mrs Tanaka offers rice to long-hair Maria; L20 kaiwa summer cafe Fuji-climb planning (Fuji photo, blank map, blank calendar one day circled red, hiking backpack/boots, Tawapon 19yo Thai student no glasses); L20 renshuu-c2 evening izakaya (lanterns, blank menu boards, jackets off) Yamada offers beer mug to Santos; L21 renshuu-c2 convenient transport hub — elevated train + bus + taxi together at station entrance; L21 mondai-2-1 Miller packing suitcase at home in casual clothes, blank calendar next-week day circled red, no station/boarding (来週出張).
- **QA:** contact sheet refreshed `docs/qa/lesson-batches/n5-b4-contact-sheet.png`, viewed; v5 copy `lesson-n5-b4-contact-sheet-v5-2026-12-31.png` in your_files/kotoba-battle; `npm run build` 0 errors. Minor: tiny illegible background menu/bottle marks L20 kaiwa/c2, tiny calendar digits L21 mondai-2-1.
- **Manifest mapping updates (for SLOT-MANIFEST):** lesson-18/mondai-2-1 stays bunkei-scene わたしの趣味は音楽を聞くことです (long-hair Maria note); lesson-18/mondai-2-2 stays bunkei-scene ご飯を食べるまえに、手を洗います (adult note); lesson-18/renshuu-c1 stays bunkei-scene ミラーさんは漢字を読むことができます (kanji visible note); lesson-19/kaiwa stays kaiwa-match (two-person, no salad/guests note); lesson-20/mondai-2-2 theme-only → bunkei-scene 今何時？……5時半 (indoor office clock 5:30); lesson-20/renshuu-c1 stays bunkei-scene ご飯、食べる？ (sukiyaki at Tanaka house, long-hair Maria note); lesson-20/kaiwa stays kaiwa-match (summer/Fuji/calendar setting-cue note); lesson-20/renshuu-c2 theme-only → bunkei-scene ビール、飲む？……うん、飲む (izakaya offer); lesson-21/renshuu-c2 theme-only → bunkei-scene 日本は交通が便利だと思います (train+bus+taxi hub); lesson-21/mondai-2-1 stays bunkei-scene ミラーさんは来週東京へ出張すると言いました (packing at home next-week note).

## RE-AUDIT Fix N5-B4 (L18–L20) — DONE (Zoro, 2026-12-31, awaiting review)
- **Branch:** `muse/zoro-lessons-n5-b4` from origin tip `20a0f28` (pushed, not merged; hep/main untouched). 4 images regenerated same paths/dims, each verified full-size.
- **What:** L19 kaiwa party guests now present in background (buffet/balloons, 6 guests mingling) with Matsumoto offering ice-cream sundae to long-hair Maria (37, waist-length dark-brown, hand-up wavering, water+small salad only); L19 renshuu-c2 Fuji experience framing — Gupta indoors narrating/showing a printed photo of himself at Fuji summit (photo/memory, not present climb); L20 kaiwa exactly 2 people / exactly 2 drinks, distinct Kobayashi (late-20s, glasses, navy polo, pointing at Fuji photo+blank map) vs Tawapon (19yo Thai student, messy hair, teal hoodie+backpack, younger); L18 renshuu-c2 theme-only ski redrawn to nearest real sentence 日本へ来る前に、日本語を勉強しました (Karina studying, packed suitcase, blank ticket).
- **Maria lookalike search L17–L21:** no curly-auburn Maria remaining (L18 mondai-2-1, L19 kaiwa, L20 renshuu-c1 all long dark-brown canon). No duplicate `cast/` copies on this branch (only lesson-17…21), nothing to sync from batch0 tip `53a9045`.
- **QA:** contact sheet refreshed `docs/qa/lesson-batches/n5-b4-contact-sheet.png`, viewed; v6 copy `lesson-n5-b4-contact-sheet-v6-2026-12-31.png` in your_files/kotoba-battle; `npm run build` 0 errors. Minor: tiny abstract flashcard marks L18 renshuu-c2, tiny background cafe marks L20 kaiwa.
- **Manifest mapping updates (for SLOT-MANIFEST):** lesson-18/renshuu-c2 theme-only → bunkei-scene 日本へ来る前に、日本語を勉強しました。; lesson-19/renshuu-c2 theme-only → bunkei-scene 富士山に登ったことがあります (experience/photo framing; sentence from L20 kaiwa, grammar point L19 たことがあります); lesson-19/kaiwa stays kaiwa-match (party guests present note, supersedes LOW two-person note); lesson-20/kaiwa stays kaiwa-match (exactly 2 people/2 drinks, distinct Kobayashi/Tawapon note). DO-NOT-WIRE remaining in L17–L21: none theme-only.
