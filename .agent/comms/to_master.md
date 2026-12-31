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

## Directive 1 Ruby Text & Furigana Two-Way Audit + Fix — DONE (Zoro, 2026-12-30, paused for Ken gate before Directive 2)
- **Branch:** `muse/zoro-ruby-text-audit-fix` from origin/main `91f0bcd`, not merged, hep untouched. Fix commit `d889640`.
- **Audit:** `node scripts/audit-ruby.mjs` (rerunnable; imports the same pure engine `src/utils/rubySegments.js` that RubyText.jsx renders). 15,088 Japanese entries across all 50 lessons data (lessonContent/N4, lessonExercises/N4, wordsData/N4, grammarQuizData, conjunctionData, kanjiRubyMap) + JSX raw-slot scan (LessonExercises, Accordion, LessonDetailPage, KotobaPage, QuizPage, LessonsPage, BasicsPage).
- **Before:** Check1 kana/symbol/digit-in-ruby-base = 571 (digit+kanji 567, symbol 4, pure kana 0); Check2 kanji-missing-furigana = 144; kanjiRubyMap self-audit 60/0; raw JSX slots 53 (incl. false positives); parenthesized-furigana entries 34.
- **After:** Check1 = 0, Check2 = 0, kanjiRubyMap 0/0, raw JSX slots = 0. Parenthesized entries (34, e.g. 何歳（おいくつ）) now render ruby on the kanji + plain parenthetical alternative reading, no kana wrapped, no conflict.
- **Fixes:** (1) Engine extracted to pure `rubySegments.js`; sanitize step guarantees ruby base is kanji-only — digit+kanji split (９歳→９+歳/さい, 地下1階, 18,600円, 20歳/たち), mixed fallback split cleanly. (2) kanjiRubyMap: +155 entries (compounds like 空欄補充・読解・現在・意志・結果 + single-kanji safety), fixed 良い:い→よい. (3) UI slots: titles/patterns/speakers/names/ans/mondai options/headings/Accordion jp+title now render RubyText.
- **Verification:** audit exit 0 (0/0), `npm run build` 0 errors. Spot-checks: ９歳です, 何歳（おいくつ）, 良い, 地下1階, 18,600円, 問題4:空欄補充（疑問詞・語彙） segment correctly.
- **Flags:** Decorative single-kanji nav/icon labels outside directive scope (Header/Navigation/Landing watermarks, Quiz type icons 語/文/助/基) intentionally left without furigana as design glyphs. Digit readings themselves are plain text now (furigana only on counter kanji), per Ken rule.

## Directive 1 small fix — title + decorative furigana (Zoro, 2026-12-30, Ken: ထည့်ပေး)
- Commit `bbbc8a0` on `muse/zoro-ruby-text-audit-fix`, not merged, hep untouched.
- Lesson titles 第N課 now RubyText (だい・か, digit plain): LessonDetail topbar + sticky bar + kaiwa heading, ShadowingAudio heading (+文型). LessonsPage/Kotoba/Quiz already had it.
- Decorative kanji now compact small-rt ruby (`.ruby-compact`, 7–7.5px, line-height 1.15, no layout bloat): Header/Navigation nav-jp glyphs (課か/語ご/問もん/基き/五ご/四よん/戦せん), Quiz type icons (語ご/文ぶん/助じょ/基き), Landing portal tag 日本語学習 + quick-link chips.
- Kept glyph-only: Landing 五/四 watermarks (110px, aria-hidden, 3.5% opacity design backdrop — furigana would clutter).
- Verification: audit still 0/0 exit 0, `npm run build` 0 errors, mobile 390×844 screenshot shows だい3か title + sticky bar.

## HIGH ruby readings fix — DONE (Zoro, 2026-12-31, Ken: HIGH first)
- Branch `muse/zoro-ruby-text-audit-fix` (worktree highfix-ruby), not merged, hep untouched.
- Map (`kanjiRubyMap.js`): +大人おとな (+大人しいおとなしい guard), 大好きだいすき, 二十歳はたち, 一日ついたち (+一日中いちにちじゅう guard), 先輩せんぱい, 後輩こうはい (both were missing/wrong in fallback); 〜ヶ月/～ヶ月 〜げつ→〜かげつ.
- Engine (`rubySegments.js`): digit+counter fallback readings (rd alignment still wins where data distinguishes): 人 1/2→り else にん (5人ごにん part にん), 分 last-digit 0/1/3/4/6/8→ぷん (10分/30分), 階 3→がい else かい (1階いっかい part かい), 月→がつ, 歳 20→たち, 日 1→いたち (ついたち part, halfwidth 1日 fixed) unless duration markers (1日に〜回/1日だけ/1日が/いちにち gloss → にち part). rt trimmed so rd word-spacing no longer leaks into furigana (妻つま␣/中␣なか/見␣み class).
- Data rd single-reading cleanup: 食(食) rd kanji 食べます/食べましょう→たべ… (lessonContent + content/n5 L6/L16); slash rd in wordsData → single (〜本ほん, 〜匹ひき, 〜羽わ, 〜杯はい, 〜人にん, 〜階かい, 〜分ふん, 〜日にち, 外そと ×2, 四よん, 七なな, 九きゅう, 零れい, 何なに, 十四じゅうよん, 十七じゅうなな, 十九じゅうきゅう; rom matched); ～ヶ月 rd ～げつ→～かげつ ×2; 何歳 parenthetical rd dropped (なんさい); 物価 rd space fixed. Aggregated + per-lesson copies both fixed.
- Scan: rt containing slash/kanji/space in audit-style collect 165 → 137, remaining 134 speaker + 3 example.prompt are collect artifacts (rendered WITHOUT reading in UI; verified fallback clean: 38 unique speakers 0 bad, 本/食堂/銀行 prompt clean). Real rendered bad rt now 0.
- Verification: `node scripts/audit-ruby.mjs` 0/0 exit 0 (15,088 entries); engine spot-checks for every fixed word (大人おとな/大好だいす+き/二十歳はたち/20歳たち/一日ついたち/一日中いちにちじゅう/先輩せんぱい/後輩こうはい/ヶ月かげつ/5人にん/10分・30分ぷん/3階がい/1階かい/1日いたち vs 1日に何回・1日だけにち/9月1日がつ+いたち); `npm run build` 0 errors.
- **Limitation (not redesigned, per instruction): digit readings stay invisible** — digits are plain text, rt shows only the counter part (20歳たち not はたち, 1人り not ひとり, 1日いたち not ついたち, 1階かい not いっかい). Sound-change on the digit side is not shown. 一日/1日 without rd and without duration markers defaults to date reading ついたち/いたち; a bare duration 一日/1日 with no marker would read as date — data currently distinguishes via rd/markers in all usages checked.

## Ruby re-audit fixes — DONE (Zoro, 2026-12-31, Ken: HIGH first)
- Branch `muse/zoro-ruby-text-audit-fix` from origin tip `415c99f` (worktree `reaudit-fix-ruby`), pushed, not merged, hep untouched.
- **何-counter:** 何階なんかい→なんがい (map + wordsData rd/rom ×2), 何週間なんしゅうかん, 何時間なんじかん (was なんじ+あいだ), 何の本なんのほん, 何本なんぼん, 何匹なんびき, 何杯なんばい, 何で/何と/何ですか なん.
- **Irregular dates / digit+日 all values:** engine `IRREGULAR_DAY_READINGS` — 1ついたち 2ふつか 3みっか 4よっか 5いつか 6むいか 7なのか 8ようか 9ここのか 10とおか 14じゅうよっか 20はつか 24にじゅうよっか, all other values にち; full fused reading in rt over 日 in both fallback and rd-aligned rendering (9月1日ついたち, 11月9日ここのか, 9月14日じゅうよっか, 4月8日ようか). 1日 duration guard kept (1日だけ/1日に何回/rd いちにち → にち), range shorthand 2, 3日 → にち. promptRd/qRd shorthand fixed to full kana (9がつ14にち→くがつじゅうよっか, 11がつ9にち→じゅういちがつここのか, 9がつ1にち→くがつついたち, 4がつ10か→しがつとおか, bracket 4がつ8にち→しがつようか, 3か→みっか; aggregated + per-lesson copies).
- **20歳はたち:** fallback and rd-aligned rt now full はたち (was たち/さい); 聖徳太子 passageRd 20さい→はたち (aggregated + per-lesson).
- **Counter sound changes (fallback, last-digit rule):** 本 3ぼん 6/8/10ぽん, 匹 1/6/8/10ぴき 3びき, 杯 1/6/8/10ぱい 3ばい; 分/階/人/歳 verified in table (10分ぷん, 3階がい, 5人にん, 20歳はたち).
- **Missing rt 28 → 0:** fallback-only scan found 28 unique texts with kanji lacking rt (折飼頼込鹿児甘宿澤割鶴信職江戸博館儀土床就区麹短岡梨頂牧野吉…); fixed via singles/compounds (飼か, 折お, 頼たの, 込こ, 鹿児島かごしま, 新宿しんじゅく, 黒澤くろさわ, 職場しょくば, 江戸東京博物館, お辞儀, 起床/就寝, 千代田区/麹町, 静岡県/山梨県, 頂上, 牧野/吉田, 甘あま, 左折/右折, 土・日ど・にち …). Map 2,937 → 3,077 entries (+140 net, 3 value corrections: 何階, 曇くもり, 開きますあきます).
- **Wrong compounds (~15 named + scan-found):** 鹿児島かごしま, 新宿しんじゅく, 新人しんじん, 来なこな, 大嫌いだいきらい, 出席しゅっせき, 渡辺わたなべ, 七人しちにん, 頑張がんば, 長髪ちょうはつ/短髪たんぱつ, 千葉県ちばけん, 小鳥ことり, 白馬はくば, 引越しひっこし, 速達そくたつ, 出社/来店, 大阪の日本橋にっぽんばし, ブラジル人/ドイツ人じん, 〜月がつ, okurigana/context stems (終わおわ, 入らはいら, 言っいっ, 分かわか, 出さださ, 着られきられ, で/を降りおり vs が降りふり, が開きますあきます vs を開きますひらきます). Engine: digit/・-initial fallback match no longer shadows longer inner compound (２時間半じかんはん, ・日本語, ・金閣寺).
- **Audit extended** (`scripts/audit-ruby.mjs`): sources +topicsData/N4 (15,577 entries); Check3 fallback-only missing-rt must be 0; Check4 reading table 198 exact cases (何-counter, digit+日 1–31 + guards + aligned dates, 20歳, counter tables 本/匹/杯/分/階/人/歳 1–10, 57 compound/missing-rt readings) — regressions fail exit 1.
- **Verification:** audit Check1 0 / Check2 0 / Check3 0 (unique 0) / map 0/0 / reading table 198/198, exit 0; 50-reading spot-check list verified (何階なんがい … 9月14日じゅうよっか); `npm run build` 0 errors.
- **Limitation (honest, no UI redesign): digit readings stay invisible as digits** — digits are plain text with no rt of their own. Irregular fused readings now show in full but sit over the counter kanji only (14日 rt じゅうよっか over 日, plain 14 beside it; 20歳 rt はたち over 歳). Regular counters show only the counter part, so digit-side sound change is not shown (3本 rt ぼん, さん not shown; 1人 rt り not ひとり; 1階 rt かい not いっかい; 8歳 rt さい not はっさい).
- **Remaining blind spots:** ambiguous bare forms rely on rd (fallback picks one reading): ～中じゅう/ちゅう, 金きん/かね, 札さつ/ふだ, 臭いにおい/くさい, 私わたくし/わたし, 日にち/ひ, bare 降ります rain/get-off, 着きます wear/arrive; bare 1日 duration without markers defaults to date ついたち. Data typos outside ruby scope left untouched: 電話番 (missing 号, rd でんわばんごう), 痛い rd いたいたい, 男/女 dialogue rd swapped, 時計売り場 alignment split. Parenthesized-furigana entries 42 (info only, render clean).
