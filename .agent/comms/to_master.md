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

## 2026-12-30 — Zoro Directive 3 N5-B1 (Lessons 2-6) DONE
- Branch `muse/zoro-lessons-n5-b1` from origin/main, commit `4a9fd67`, not merged, hep untouched.
- 25 images: L2-L6 each kaiwa 1280x720 + renshuu-c1/c2 + mondai-2-1/2-2 800x600 webp in `public/images/lessons/lesson-0X/`; cast portraits reused exact from Batch 0 branch in `public/images/lessons/cast/`.
- QA contact sheet `docs/qa/lesson-batches/n5-b1-contact-sheet.png` viewed: style consistent, no text/speech bubbles/stick figures. N5-B1 checked off in LESSON-BATCH-PLAN.md. `npm run build` 0 errors.
- Flags: L2 renshuu-c1 far book reads near-desk; L3 mondai-2-2 pointing arm passes in front of Miller; L6 mondai-2-1 tennis reads doubles same-side. Paused before N5-B2 for Ken gate.

## 2026-12-30 — Zoro N5-B1 small fixes DONE
- Branch `muse/zoro-lessons-n5-b1`, commit `4a5b873`, not merged, hep untouched. Ken chose small fixes before N5-B2.
- L2 renshuu-c1: Sato points to blank blue book on distant desk, rows of desks between, near notebook contrast — far reads clearly, no text.
- L3 mondai-2-2: Sato points left toward cafe entrance, arm no longer crosses Miller; Miller arms relaxed.
- L6 mondai-2-1 tennis: net center frame, Sato left / Karina right opposite sides.
- Contact sheet refreshed `docs/qa/lesson-batches/n5-b1-contact-sheet.png`, viewed. `npm run build` 0 errors. Paused before N5-B2.

## 2026-12-31 — Zoro HIGH fixes N5-B1 (L2-6) DONE
- Ken approved HIGH fixes 2026-12-31; branch `muse/zoro-lessons-n5-b1`, not merged, hep untouched, MED/LOW untouched.
- 9 redrawn at same paths/dims (kaiwa 1280x720, scenes 800x600 webp), cast portraits extracted from `origin/muse/zoro-lessons-batch0-cast`, no text/bubbles:
  - L2 kaiwa: Santos visits Yamada's apartment genkan, gives coffee (beans jar + coffee bag visible).
  - L2 mondai-2-1: Miller greets Tanaka (middle-aged, charcoal suit) at office entrance lobby, mutual bow.
  - L3 kaiwa: Maria in basement B1 wine section (racks, escalator down), clerk hands her Japanese wine bottle.
  - L3 renshuu-c2: no station — depicts place sentence 「エレベーターは あそこです」 (Maria gestures to elevator doors far across lobby).
  - L4 kaiwa: Miller phones shop Asuka about hours (office desk + shop clerk answering, blank calendar).
  - L4 renshuu-c1: Miller waking at sunrise, wall clock exactly 6:00, two hands only (blank-face generation + hands drawn in code, verified zoomed).
  - L4 mondai-2-2: Miller in bed at night (moon), wall clock exactly 11:00, two hands only (same method, verified zoomed).
  - L5 kaiwa: Santos at station platform with ticket asking staff; ordinary boxy commuter train (not shinkansen), staff palm gesture "next ordinary train", fare gates behind.
  - L6 kaiwa: Sato invites Miller to hanami — sakura, picnic blanket, Osaka Castle behind.
- Each image verified full-size; contact sheet refreshed `docs/qa/lesson-batches/n5-b1-contact-sheet.png` (red labels = HIGH fixes), viewed.
- `npm run build` 0 errors (built in 3.62s).

## 2026-12-31 — Zoro MED fixes group B N5-B1 (L2-6) DONE
- Ken approved MED fixes 2026-12-31; branch `muse/zoro-lessons-n5-b1`, not merged, hep untouched, LOW untouched.
- 12 redrawn at same paths (800x600 webp), Modern Slice-of-Life Anime cast lock, no text/bubbles; clocks blank-face generation + hands drawn in code, verified zoomed:
  - L2 renshuu-c1: これ/それ/あれ contrast — near spiral notebook (Sato foreground), middle schedule book (Miller), far thick red dictionary on back desk.
  - L2 renshuu-c2: 練習C3 この傘はミラーさんのですか — Sato holds umbrella, Miller present palm "not mine", Yamada claims it (わたしのです).
  - L2 mondai-2-2: 問題2-2 man (Miller) gives chocolates to woman (Sato), she receives bowing thanks.
  - L3 renshuu-c1: 練習C1 トイレはどこですか — Miller asks at reception, Sato points past elevators to restroom doorway (sink visible).
  - L3 mondai-2-1: 練習C2 お国はどちらですか／タイです。うちはバンコクです — Tawapon (glasses, light-blue shirt, no lab coat) points at Thailand highlighted orange on SE-Asia map, red pin center.
  - L3 mondai-2-2: 食堂はそこです／ここは食堂です — Sato points, Miller with tray at company cafeteria serving counter (set meals, ticket machine), not a cafe.
  - L4 renshuu-c2: 練習C2 試験は10時から、12時に終わります — two wall clocks exactly 10:00 / 12:00, exam room behind.
  - L4 mondai-2-1: 問題2-1 ロンドンは午前7時半です — Sato points at clock exactly 7:30 beside London/Big Ben poster (slot's real item, not lunch).
  - L5 mondai-2-1: 問題2-1 ミラーさんは日曜日奈良へ行きました — Sato asks in office, Miller shows photo of Nara deer + five-story pagoda, souvenir bag.
  - L6 renshuu-c1: ミラーさんはけさパンと卵を食べました (問題2-2 / 例文2) — Miller tray with toast + fried egg only, Sato asks; no coffee.
  - L6 renshuu-c2: わたしは駅で新聞を買います (文型2) — Miller buys newspaper at station platform kiosk, coin handover, train behind.
  - L6 mondai-2-1: 練習C3 あした一緒にテニスをしませんか／11時に駅で会いましょう — invitation at station entrance (racket+ball, racket bag, not playing), station clock exactly 11:00.
- Each verified full-size; contact sheet refreshed `docs/qa/lesson-batches/n5-b1-contact-sheet.png` (red labels = MED fixes), viewed; copy `lesson-n5-b1-contact-sheet-v4-2026-12-31.png` in your_files/kotoba-battle.
- Manifest branch NOT edited (coordinator owns); slot->sentence mapping in Zoro MED-B report for coordinator.
- `npm run build` 0 errors (built in 14.37s).

## 2026-12-31 — Zoro LOW fixes N5-B1 (L2-6) DONE
- Ken authorized LOW round 2026-12-31; branch `muse/zoro-lessons-n5-b1`, not merged, hep untouched.
- 6 redrawn same paths/dims (kaiwa 1280x720, scenes 800x600 webp), Modern Slice-of-Life, no text/bubbles/stick figures, verified full-size + contact sheet v5 viewed:
  - L3 kaiwa: Maria canon 37yo, very long dark-brown wavy hair to waist (curly-auburn lookalike removed), wine counter department-store basement, blank bottle labels.
  - L3 renshuu-c2: Maria canon long hair gesturing to elevator over there (エレベーターは あそこです).
  - L5 renshuu-c1: Karina adult university outfit cycling to university campus gate/clock tower (自転車で 大学へ 行きます cue).
  - L5 renshuu-c2: Miller stepping into stopped taxi at dusk residential street (タクシーで うちへ 帰ります).
  - L5 mondai-2-2: Miller returning home, briefcase (no suitcase), genkan/slippers/warm interior.
  - L6 mondai-2-2: Sato+Miller in cinema auditorium, red seat rows, projector beam, popcorn, wordless screen, no text.
- Contact sheet `lesson-n5-b1-contact-sheet-v5-2026-12-31.png` (your_files/kotoba-battle) + repo QA sheet refreshed, viewed. `npm run build` 0 errors.
- Manifest rows for coordinator: lesson-03/kaiwa + renshuu-c2 Maria long-hair depiction; lesson-05/renshuu-c1 -> bunkei-scene 自転車で大学へ; lesson-05/renshuu-c2 depiction; lesson-05/mondai-2-2 return-home theme; lesson-06/mondai-2-2 cinema theme. All verified 2026-12-31 full-size.

## 2026-12-31 — Zoro re-audit fixes N5-B1 (L2-6) DONE
- Branch `muse/zoro-lessons-n5-b1` from origin tip 42022de, not merged, hep untouched.
- Cast sync: all 14 `public/images/lessons/cast/*.webp` exact md5 to Batch0 tip e6dd6d1 (11 files changed, miller/santos/schmidt already identical). N5-B2/B3 have no cast copies.
- 5 redrawn same paths/dims, Modern Slice-of-Life, no text/bubbles/stick figures, verified full-size: L2 renshuu-c1 exactly three dictionaries near (red, Sato hand) / mid (blue, Miller) / far (green, back desk); L2 renshuu-c2 single umbrella, Schmidt present claiming it (hand on chest), Miller palm not-mine; L6 kaiwa Sato invites Miller at station, sakura+castle poster + blank calendar cue, no picnic; L6 mondai-2-1 Sato adult trousers/cardigan (no pleated school skirt) tennis invitation at station, clock exactly 11:00 two hands (code-drawn); L4 mondai-2-2 Miller asleep eyes closed, clock exactly 11:00 two hands (code-drawn, zoom-verified).
- Maria lookalike search B1: none remaining (L3 Maria long dark hair canon).
- Contact sheet `lesson-n5-b1-contact-sheet-v6-2026-12-31.png` (your_files/kotoba-battle) viewed. `npm run build` 0 errors.
