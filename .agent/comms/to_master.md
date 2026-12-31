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

## HIGH Fix — Slot Manifest (2026-12-31, Ken approved HIGH fixes)
- **Branch:** `muse/zoro-lessons-slot-manifest` (from origin/main, not merged; hep untouched).
- **What:** `docs/art-bible/SLOT-MANIFEST.md` — all 276 slots (cast 14 + L1 17 actual filenames + L2–50 kaiwa/renshuu-c1/c2/mondai-2-1/2-2): path, depicted scene, nearest repo-data sentence (Japanese), status (kaiwa-match/bunkei-scene/theme-only/unverifiable). Prominent warning: renshuu/mondai filenames do NOT equal 練習C/問題2 items; UI must wire by manifest, never filename.
- **HIGH-fixed † slots (31):** described from 2026-12-31 redraw brief, marked unverifiable (brief-only) until redrawn files pass visual QA. Includes Tawapon/Maria portraits, L2/L3/L4/L5/L6/L11/L19/L28/L29/L41 kaiwa, L11 counts (7 tables/4 apples), L22 red sweater, L26 c1/c2 swap, L27/L28 renshuu, L30 meeting prep, L47 hearsay, L48 son England.
- **Sources:** v2 contact sheets 2026-12-30 viewed slot by slot, lessonContent.js/lessonContentN4.js, textbook audit 2026-12-30, `git ls-tree` on batch branches. Audit's 5 unnamed unverifiable N4-B1/B2 slots noted for full-res re-check.
- **Verification:** 276 table rows counted, 31 unverifiable; `npm run build` exit 0.

## HIGH Fix — Slot Manifest Verification Update (2026-12-31)
- **Branch:** `muse/zoro-lessons-slot-manifest` (not merged; hep untouched).
- **What:** `docs/art-bible/SLOT-MANIFEST.md` — all 31 † HIGH-fixed slots moved from `unverifiable (brief-only)` to proper status (`kaiwa-match` / `bunkei-scene` / `theme-only` where no repo sentence matches; cast portraits verified), each marked verified 2026-12-31 full-size. Warning + remaining genuinely unverifiable slots kept as-is.
- **Specifics:** L3 renshuu-c2 depicts 「エレベーターはあそこです」 (bunkei-scene, verified); L11 tables=7 / apples=4 grounding-verified, existing files untouched; L4 clocks 6:00/11:00 two hands verified zoomed; L48 renshuu-c2 older son leaving for England verified.
- **Remaining unverifiable: 5** (unnamed N4-B1/B2 audit slots at contact-sheet resolution; no † slot remains unverifiable).
- **Honest flags:** style-guide cast table still contradicts Tawapon/Maria canon (flagged, not edited); L19 kaiwa Maria still old curly-auburn look vs new long-hair cast portrait (MED consistency, not fixed in HIGH scope).
- **Verification:** 31 † rows transformed, 0 `unverifiable (brief-only)` rows left; `npm run build` exit 0.

## 2026-12-31 — Zoro: MED fix group A (style guide canon + slot manifest)
- Style-guide cast table corrected to repo canon: Tawapon 19 Thai student (NO lab coat), Maria 37 Brazilian long hair, Gupta 42, Watt 45, Yamada 38, Boy/Girl Kid 5-8, plus Miller 28, Sato 29, Santos 39, Karina 24, Schmidt 52, Kimura 29, Lee 35, Wang 29 doctor, Watanabe (age not in repo data). Removed "holding a blank name card" example.
- SLOT-MANIFEST: ‡ MED-fixed entries for cast gupta/watt/yamada/boy and lesson-01 renshuu-b-gupta, renshuu-c2 (Lee name confirmation), renshuu-c3 (Tanaka introduction), mondai-2-3 (Wang doctor), all verified 2026-12-31 full-size; cast-canon flag updated to fixed with remaining honest flags (L19 Maria look, L1 watt/yamada portraits not synced).
- `npm run build` 0 errors. No hep, no merge, LOW untouched.

## 2026-12-31 — Zoro: MED manifest integration groups B–G (slot manifest)
- Branch `muse/zoro-lessons-slot-manifest` (not merged, hep untouched). Integrated MED groups B–G into `docs/art-bible/SLOT-MANIFEST.md`: **57 rows** updated (depiction + sentence + status, each `verified 2026-12-31 full-size`, marked ‡) — B N5-B1 L2–6 ×12 (theme-only reclassified bunkei/dialogue-scene; kore/sore/are far dictionary, umbrella Miller/Yamada claims, chocolates thanks, toilet where, Tawapon Thailand/Bangkok, shokudo, exam clocks 10:00/12:00, London 7:30, Miller Nara, bread+egg, newspaper at station, tennis invite 11:00 station), C ×12 (L7 spoon coffee Tomoko, L9 evening phone decline, L9 mondai-2-1 Karina painting 上手 bunkei-scene, L9 mondai-2-2 son birthday father home early, L10 Asia Store bottom shelf, photo on table/cat under chair, post office beside bank, L13 tempura/gyudon separate bills, wants sushi outside shop, France cooking class, L15 cinema-exit family photo, L15 mondai-2-2 Kimura family 3 father bank/mother English teacher kaiwa-scene), D ×10 (L17 fever no bath bunkei, L18 horse photo, L19 Maria long hair ice cream, L19 summer horse/fishing want, L20 rain no umbrella dialogue, L21 TV off future 10pm match, L21 tomorrow party invitation, L22 washitsu oshiire futon, L23 phone directions kaiwa-match, L24 planning move), E ×7 (L27 small bird only, L28 every-morning jogging habitual — duplicate sentence with L28 renshuu-c1 noted, L29 window broken/open state, homework all done, L33 立入禁止 sign, tomorrow dorm water hearsay, L35 onsen advice before trip), F ×11 (L36 Maria exercises, L37 brother broke laptop, foot stepped train, L38 park walk forgot milk, forgot lock, bus late, L40 Miller+Sato only venue, L42 Tawapon student shop, L43 laundry/milk/umbrella, L44 blue sweater mirror, L45 emergency no elevator; L38/L44 kaiwa titles checked vs repo data — titles correct, stale depictions replaced), G ×5 (L46 newlyweds at home 3 months, L48 adult students free opinion, L50 Miller+bucho only, Vietnam ao dai, heavy bag offer).
- Header ‡ definition + status key (`dialogue-scene`/`kaiwa-scene`) + coverage counts updated; stale L19 Maria / cast-canon flags corrected (long-hair redraw verified).
- Contact sheets copied + viewed: `lesson-n4-b3-contact-sheet-v4-2026-12-31.png`, `lesson-n4-b4-contact-sheet-v4-2026-12-31.png` in your_files/kotoba-battle (from n4-b3/n4-b4 branches).
- `npm run build` 0 errors. LOW untouched.

## 2026-12-31 — Zoro: LOW manifest integration (slot manifest)
- Branch `muse/zoro-lessons-slot-manifest` (not merged, hep untouched). Integrated LOW round into `docs/art-bible/SLOT-MANIFEST.md`: **57 rows** updated/touched (56 changed images + lesson-01/mondai-2-rei-1 unchanged note), marked §, each changed slot `verified 2026-12-31 full-size` per its batch log — Batch 0 cast ×10 (Sato 29, Karina 24 student cue, Kimura 29, Girl ~7, Maria/Watanabe framing, Watt ~45 + Gupta/Yamada/Boy clean cel), Lesson 1 portrait sync ×5 (watt/yamada/sato/karina/gupta exact from cast), N5-B1 ×6, N5-B2 ×2, N5-B3 ×5, N5-B4 ×10, N5-B5 ×2, N4-B1 ×1 (L29 kaiwa desk-sign smiley cleaned), N4-B2 ×3, N4-B3 ×4, N4-B4 ×4, N4-B5 ×4.
- Status upgrades only where logs say: lesson-05/renshuu-c1, lesson-20/mondai-2-2, lesson-20/renshuu-c2, lesson-21/renshuu-c2 theme-only → bunkei-scene. No sentences invented.
- Honest unverifiable notes kept: lesson-01/mondai-2-rei-1 depicted sentence unverifiable (left unchanged, theme-only); L31 intention/tomorrow (つもり／明日から) and L35 conditional (なら) cannot be pictured directly; L40 height number not shown (blank altitude marker, no numbers). Remaining noted: L7/L16 kaiwa Maria curly-auburn lookalike (not in LOW scope); cast flags Gupta cel flatter, Yamada reads mid-30s, Kimura late-20s.
- Sources: `git show origin/<branch>:.agent/comms/to_master.md` LOW entries for batch0-cast, lesson1-modern-anime, lessons-n5-b1..b5, lessons-n4-b1..b5. `npm run build` 0 errors.

## 2026-12-31 — Zoro: FINAL manifest re-audit update + combined-merge test
- Branch `muse/zoro-lessons-slot-manifest` from origin tip 30f3969, pushed, not merged, hep untouched.
- SLOT-MANIFEST.md updated row-by-row for ALL re-audit redraws from each branch's latest to_master log (cast e6dd6d1, lesson1 b45e300, N5-B1 3b4a0a4, B2 777d8c6, B3 eda4ec5, B4 4f5c61f, B5 95d2df4, N4-B1 055b0b2, B2 888e465, B3 140e52b, B4 df3e15c, B5 98aa6d9): 65 ¶ rows, 6 explicit DO-NOT-WIRE rows (L7m1/L8c1/L10c2/L11m2/L13m2/L15m1) + DO-NOT-WIRE section, drift fixes (L34 sensei+Watt not Kimura, L41 cup, L9/L10/L15/L21/L24/L42), stale Maria header removed, cast ages honest (Maria ~37 late30s-40, Sato ~29, Kimura early30s, Boy 6, Girl 7), N5-B1 cast md5 sync note, QA prune-before-merge recommendation with per-branch docs/qa sizes (no sheets deleted).
- Combined-merge TEST (temp worktree only, NOT pushed): merge order ruby db29a35 -> batch0 e6dd6d1 -> lesson1 b45e300 -> N5 b1..b5 -> N4 b1..b5 -> manifest; result in final report to Ken/coordinator.
