# SLOT MANIFEST — Lesson Illustration Slots L1–50 + Cast

> **⚠️ WARNING — READ BEFORE WIRING ANY IMAGE INTO THE UI**
>
> **`renshuu-c1` / `renshuu-c2` / `mondai-2-1` / `mondai-2-2` filenames do NOT
> equal 練習C (Renshuu C) or 問題2 (Mondai 2) textbook items.** The 2026-12-30
> batches were generated from lesson *themes*, not from a slot→sentence plan
> (see textbook audit 2026-12-30). Most non-kaiwa slots depict a 文型 (bunkei)
> or 例文-style scene, a theme scene, or nothing in the repo lesson data at all.
>
> **UI wiring must use THIS MANIFEST (depicted scene → nearest sentence),
> never the filename.** Wiring by filename will put wrong images beside
> sentences. If a slot's status is `theme-only` or `unverifiable`, do not
> present it as illustrating a specific sentence.

- **Date:** 2026-12-31. **Scope:** cast portraits (14) + Lesson 1 (17, actual
  filenames) + Lessons 2–50 (5 slots each: `kaiwa`, `renshuu-c1`, `renshuu-c2`,
  `mondai-2-1`, `mondai-2-2`) = **276 slots**.
- **Paths:** slot column is relative to `public/images/lessons/`
  (e.g. `lesson-02/kaiwa.webp` = `public/images/lessons/lesson-02/kaiwa.webp`).
  Files live on the batch branches (`muse/zoro-lesson1-modern-anime`,
  `muse/zoro-lessons-batch0-cast`, `muse/zoro-lessons-n5-b1…b5`,
  `muse/zoro-lessons-n4-b1…b5`), verified with
  `git ls-tree origin/<batch-branch> public/images/lessons`. They are **not**
  on `main` yet.
- **Sources:** v2 contact sheets 2026-12-30 (viewed slot by slot), repo lesson
  data (`src/data/lessonContent.js`, `lessonContentN4.js` — kaiwa title/
  characters, bunkei sentences), textbook audit 2026-12-30. The printed Minna
  textbook is not in the repo, so "nearest textbook sentence" means nearest
  sentence **in repo data**; `—` means none in repo data matches the depiction.
- **† HIGH-fixed 2026-12-31, verified 2026-12-31 full-size:** depiction is
  the post-redraw scene from Ken's approved HIGH-fix list (2026-12-31),
  replacing the 2026-12-30 contact-sheet depiction. All 31 † slots have now
  passed full-size visual verification by their groups (2026-12-31); status
  shows the proper match (`kaiwa-match` for kaiwa fixes, `bunkei-scene` for
  renshuu/mondai fixes depicting that sentence, `theme-only` where no repo
  sentence matches, cast portraits verified) plus
  `verified 2026-12-31 full-size`. No † slot remains brief-only.
- **‡ MED-fixed 2026-12-31, verified 2026-12-31 full-size:** depiction is
  the post-redraw scene from the MED groups, each viewed full-size against
  its target scene before claiming: group A (cast Gupta/Watt/Yamada/Boy;
  Lesson 1 renshuu-c2/c3, mondai-2-3, renshuu-b-gupta) plus groups B–G
  (57 slots: B N5-B1 L2–6 ×12, C L7/L9/L10/L13/L15 ×12, D L17–L24 ×10,
  E L27–L29/L33/L35 ×7, F L36–L45 ×11, G L46/L48/L50 ×5). Group B
  theme-only slots are reclassified `bunkei-scene`/`dialogue-scene`;
  L9 mondai-2-1 is `bunkei-scene` (Karina painting 上手), L15 mondai-2-2
  is `kaiwa-scene` (Kimura family of 3).
- **§ LOW-fixed 2026-12-31, verified 2026-12-31 full-size:** depiction is
  the post-LOW-round scene, each verified full-size in its batch log
  (57 rows touched: Batch 0 cast ×10, Lesson 1 portrait sync ×5, N5-B1 ×6,
  N5-B2 ×2, N5-B3 ×5, N5-B4 ×10, N5-B5 ×2, N4-B1 ×1, N4-B2 ×3, N4-B3 ×4,
  N4-B4 ×4, N4-B5 ×4, plus lesson-01/mondai-2-rei-1 left unchanged with an
  unverifiable-sentence note). Status upgrades only where batch logs say:
  lesson-05/renshuu-c1, lesson-20/mondai-2-2, lesson-20/renshuu-c2 and
  lesson-21/renshuu-c2 theme-only → `bunkei-scene`. Honest limits, not
  guessed: lesson-01/mondai-2-rei-1 depicted sentence unverifiable;
  L31 intention/tomorrow (つもり／明日から) and L35 conditional (なら)
  cannot be pictured directly; L40 height number is not shown (blank
  altitude marker, no numbers). (The LOW-round note "L7/L16 kaiwa Maria
  still curly-auburn lookalike" is superseded: L16 kaiwa redrawn to Maria
  canon in the re-audit ¶ round; L7 Maria confirmed long-dark canon.)
- **¶ RE-AUDIT-fixed 2026-12-31, verified 2026-12-31 full-size:** depiction
  is the post-re-audit redraw from each branch's latest
  `.agent/comms/to_master.md` log (branch tips: cast `e6dd6d1`, Lesson 1
  `b45e300`, N5-B1 `3b4a0a4`, N5-B2 `777d8c6`, N5-B3 `eda4ec5`, N5-B4
  `4f5c61f`, N5-B5 `95d2df4`, N4-B1 `055b0b2`, N4-B2 `888e465`, N4-B3
  `140e52b`, N4-B4 `df3e15c`, N4-B5 `98aa6d9`). 65 ¶ rows updated
  row-by-row; theme-only slots redrawn to a real repo sentence are now
  `bunkei-scene` (no slot is claimed theme-only where it now depicts a
  real sentence). Cast sync: N5-B1 carries all 14 `cast/*.webp` exact-md5
  to Batch 0 tip `e6dd6d1`; Lesson 1 Sato synced exact from cast; other
  batch branches carry no cast copies. Remaining theme-only slots that
  must not be wired to a sentence are listed in the explicit
  **DO-NOT-WIRE** section below. Manifest description errors corrected
  in this round: L34 kaiwa is sensei + Watt (Kimura not in it), L41 kaiwa
  cup shown to Yamada (no handover), L9/L10/L15/L21/L24/L42 drift rows.
- **Status key:**
  - `kaiwa-match` — depicts the lesson 会話 (kaiwa) scene/people.
  - `bunkei-scene` — depicts (approximately) the cited bunkei/reibun sentence;
    safe to wire beside that sentence, **not** beside the 練習C/問題2 item its
    filename suggests.
  - `dialogue-scene` / `kaiwa-scene` — depicts the cited 練習C/問題2
    dialogue or kaiwa-content sentence (not merely the lesson theme);
    wire beside that sentence, not by filename.
  - `theme-only` — lesson-theme scene; no specific repo sentence. Decorative
    use only.
  - `unverifiable` — depiction not visually confirmed. No † HIGH-fixed slot
    remains in this state (all 31 verified 2026-12-31 full-size). Remaining
    genuinely unverifiable: **5** slots the 2026-12-30 audit counted in
    N4-B1/B2 at contact-sheet resolution without naming them; re-check small
    details (counts, clock hands, text) at full resolution before wiring
    those lessons.

## Cast portraits — `public/images/lessons/cast/`

| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| cast/miller.webp | Mike Miller portrait, blond, beige suit, red tie | わたしは マイク・ミラーです。 | bunkei-scene |
| cast/sato.webp §¶ | Sato redrawn reading ~29 (honest: ~29–31), mature adult face, black bob, navy blazer | — | theme-only, verified 2026-12-31 full-size (re-audit ¶) (cast portrait verified) |
| cast/yamada.webp ‡§ | Yamada redrawn in clean cel: grey suit, rectangular glasses, blank ID badge (honest flag: reads slightly younger than 38, mid-30s) | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/santos.webp | Santos portrait, moustache, navy suit | サントスさんは 学生じゃ ありません。 | bunkei-scene |
| cast/karina.webp § | Karina redrawn 24 with clear student cue: backpack strap + plain notebook, casual cardigan/tee, scaled to uniform head scale/framing | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/watt.webp ‡§ | Watt redrawn reading ~45 in clean cel: light grey streaks only, no deep wrinkles, round glasses, beige tweed (distinct from Miller) | ワットさんは さくら大学の 先生です。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/gupta.webp ‡§ | Gupta redrawn in clean cel: 42yo, grey temples, stubble, scaled to uniform head scale/framing (honest flag: cel flatter than soft-gradient portraits) | グプタさんは 会社員ですか。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/tawapon.webp † | Tawapon redrawn: 19-year-old Thai student (was adult doctor in white coat) | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/schmidt.webp | Schmidt portrait, grey hair + moustache, navy suit | — | theme-only |
| cast/maria.webp †§¶ | Maria redrawn reading ~37 (honest: can read late-30s to ~40 at full size), mature face, very long dark wavy hair, rust wrap top + cream cardigan | マリアさんは 髪が 長いです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| cast/kimura.webp §¶ | Kimura redrawn target 29 (honest: reads early-30s at full size, under-eye lines strongest), ponytail, green blazer | — | theme-only, verified 2026-12-31 full-size (re-audit ¶) (cast portrait verified) |
| cast/watanabe.webp § | Watanabe portrait, dark suit, green tie, zoomed in (crop) for uniform head scale/framing | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/boy.webp ‡§¶ | Boy Kid redrawn ~6, round cheeks, smaller shoulders, blue star T-shirt | あそこに 男の子が います。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| cast/girl.webp §¶ | Girl Kid adjusted ~7, narrower smaller torso, pink clip/cardigan | — | theme-only, verified 2026-12-31 full-size (re-audit ¶) (cast portrait verified) |

> **Cast canon (re-audit ¶, Batch 0 `e6dd6d1`):** Maria ~37 (honest: can
> read late-30s to ~40), Sato ~29 (honest ~29–31), Kimura target 29
> (honest: reads early-30s), Boy Kid ~6, Girl Kid ~7; Tawapon 19yo Thai
> student (no lab coat), Karina 24 student cue, Gupta 42, Watt ~45,
> Yamada 38 (honest: reads mid-30s), uniform head scale/framing.
> N5-B1 `cast/` copies are exact-md5 to `e6dd6d1`; Lesson 1 Sato synced
> exact from cast (`b45e300`).

## Lesson 1 — `public/images/lessons/lesson-01/` (actual filenames)

Kaiwa: 「初めまして」 Sato / Yamada / Miller, IMC reception introduction.

| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-01/kaiwa.webp | Yamada introduces Miller to Sato in office | kaiwa「初めまして」 | kaiwa-match |
| lesson-01/renshuu-b-miller.webp | Miller portrait (same as cast) | わたしは マイク・ミラーです。 | bunkei-scene |
| lesson-01/renshuu-b-sato.webp §¶ | Sato portrait synced exact (md5-identical) from Batch 0 cast e6dd6d1: reads ~29 | — | theme-only, verified 2026-12-31 full-size (re-audit ¶) (cast portrait verified) |
| lesson-01/renshuu-b-santos.webp | Santos portrait | サントスさんは 学生じゃ ありません。 | bunkei-scene |
| lesson-01/renshuu-b-yamada.webp § | Yamada portrait synced exact from cast (md5-identical): clean cel, grey suit, blank ID badge | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| lesson-01/renshuu-b-watt.webp § | Watt portrait synced exact from cast (md5-identical): ~45 clean cel | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| lesson-01/renshuu-b-tawapon.webp † | Tawapon redrawn: 19-year-old Thai student (was white-coat doctor) | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| lesson-01/renshuu-b-schmidt.webp | Schmidt portrait | — | theme-only |
| lesson-01/renshuu-b-gupta.webp ‡§ | Gupta portrait synced exact from cast: 42yo, clean cel | グプタさんは 会社員ですか。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-01/renshuu-b-karina.webp § | Karina portrait synced exact from cast: 24, student cue backpack strap + notebook | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| lesson-01/renshuu-c1.webp | Sato bows greeting Miller in office | — | theme-only |
| lesson-01/renshuu-c2.webp ‡ | Name confirmation: Miller hand-to-ear mishearing, Lee (35, Korean researcher, long ponytail, sage blazer) hand-on-chest correcting her name; no card/paper | 失礼ですが、お名前は？／イーです。 (練習C2) | bunkei-scene, verified 2026-12-31 full-size |
| lesson-01/renshuu-c3.webp ‡ | Sato introduces Miller to Tanaka (older greying businessman, charcoal suit) in office entrance lobby; Miller bows (練習C3, not a kaiwa duplicate) | 田中さん、おはよう ございます。／こちらは ミラーさんです。 (練習C3) | bunkei-scene, verified 2026-12-31 full-size |
| lesson-01/mondai-2-rei-1.webp § | Sato + Yamada greet on street at night; LEFT UNCHANGED in LOW round — depicted sentence unverifiable from manifest, noted not guessed | — | theme-only, sentence unverifiable (2026-12-31 note; do not wire to a specific sentence) |
| lesson-01/mondai-2-1.webp | Sato + Yamada bow on street, daytime | — | theme-only |
| lesson-01/mondai-2-2.webp | Woman kneels talking to schoolboy with randoseru | — | theme-only |
| lesson-01/mondai-2-3.webp ‡ | Wang (29, Chinese doctor, white coat + stethoscope, mature) talks with Sato in hospital waiting area; distinct from 19yo student Tawapon | ワンさんは 医者です。／ワンさんは 29歳です。 | bunkei-scene, verified 2026-12-31 full-size |

## Lessons 2–6 (N5-B1)

### L2 kaiwa「これから お世話に なります」 Yamada Ichiro / Santos
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-02/kaiwa.webp † | Santos visits neighbour Yamada (apt 408→407), coffee/greeting gift | kaiwa「これから お世話に なります」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-02/renshuu-c1.webp ‡¶ | Exactly three dictionaries: near red (Sato hand), mid blue (Miller), far green on back desk — これ/それ/あれ contrast | これは 辞書です。／それは 辞書です。／あれは 辞書です。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-02/renshuu-c2.webp ‡¶ | Single umbrella: Schmidt present claiming it (hand on chest), Miller palm-out 'not mine' | この 傘は あなたのですか。／いいえ、ちがいます。シュミットさんのです。 | dialogue-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-02/mondai-2-1.webp † | Miller greets Tanaka (redrawn; was key handover at desk) | — | theme-only, verified 2026-12-31 full-size |
| lesson-02/mondai-2-2.webp ‡ | Miller gives chocolates to Sato; she receives them bowing in thanks | チョコレート、どうぞ。／ありがとうございます。 (問題2-2) | dialogue-scene, verified 2026-12-31 full-size |

### L3 kaiwa「これを ください」 Maria / department-store staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-03/kaiwa.webp †§ | Maria canon 37yo, very long dark-brown wavy hair to waist (curly-auburn lookalike removed), wine counter department-store basement, blank bottle labels | kaiwa「これを ください」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-03/renshuu-c1.webp ‡ | Miller asks at reception where the toilet is; Sato points past elevators to restroom doorway (sink visible) | トイレは どこですか。 (練習C1) | dialogue-scene, verified 2026-12-31 full-size |
| lesson-03/renshuu-c2.webp § | Maria canon long hair gesturing to elevator over there | エレベーターは あそこです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-03/mondai-2-1.webp ‡ | Tawapon (19yo Thai student, glasses, light-blue shirt, no lab coat) points at Thailand highlighted orange on SE-Asia map, red pin at Bangkok | お国は どちらですか。／タイです。うちは バンコクです。 (練習C2) | dialogue-scene, verified 2026-12-31 full-size |
| lesson-03/mondai-2-2.webp ‡ | Sato points out the company cafeteria; Miller with tray at serving counter (set meals, ticket machine), not a cafe | 食堂は そこです。／ここは 食堂です。 | bunkei-scene, verified 2026-12-31 full-size |

### L4 kaiwa「そちらは 何時までですか」 Miller / Sato / shop「あすか」
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-04/kaiwa.webp † | Miller phones shop「あすか」asking hours/holiday | kaiwa「そちらは 何時までですか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-04/renshuu-c1.webp † | Miller wakes in bed, clock clearly 6:00 (two hands, verified zoomed) | わたしは 毎朝 6時に 起きます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-04/renshuu-c2.webp ‡ | Exam room with two wall clocks exactly 10:00 and 12:00 (start/finish) | 試験は 10時からです。12時に 終わります。 (練習C2) | dialogue-scene, verified 2026-12-31 full-size |
| lesson-04/mondai-2-1.webp ‡ | Sato points at clock exactly 7:30 beside London/Big Ben poster | ロンドンは 午前 7時半です。 (問題2-1) | dialogue-scene, verified 2026-12-31 full-size |
| lesson-04/mondai-2-2.webp †¶ | Miller asleep, eyes closed, clock exactly 11:00 (two hands, code-drawn, zoom-verified) | 11時に 寝ます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L5 kaiwa「この 電車は 甲子園へ 行きますか」 Santos / station staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-05/kaiwa.webp † | Santos asks about ordinary (non-express) train to Koshien at station | kaiwa「この 電車は 甲子園へ 行きますか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-05/renshuu-c1.webp § | Karina adult university outfit cycling to university campus gate/clock tower | 自転車で 大学へ 行きます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-05/renshuu-c2.webp § | Miller stepping into stopped taxi at dusk residential street | タクシーで うちへ 帰ります。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-05/mondai-2-1.webp ‡ | In office Sato asks Miller, who shows photo of Nara deer + five-story pagoda, souvenir bag beside him | ミラーさんは 日曜日 奈良へ 行きました。 (問題2-1) | dialogue-scene, verified 2026-12-31 full-size |
| lesson-05/mondai-2-2.webp § | Miller returning home with briefcase (no suitcase), genkan/slippers/warm interior | — | theme-only, verified 2026-12-31 full-size |

### L6 kaiwa「いっしょに 行きませんか」 Sato / Miller (hanami invitation)
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-06/kaiwa.webp †¶ | Sato invites Miller at the station, sakura + Osaka Castle poster and blank calendar cue; NO picnic scene | kaiwa「いっしょに 行きませんか」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-06/renshuu-c1.webp ‡ | Miller's breakfast tray with toast (bread) + fried egg only; Sato asks him about it, no coffee | ミラーさんは けさ パンと 卵を 食べました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-06/renshuu-c2.webp ‡ | Miller buys a newspaper at station platform kiosk, coin handover, train behind | わたしは 駅で 新聞を 買います。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-06/mondai-2-1.webp ‡¶ | Adult Sato (trousers/cardigan, no pleated school skirt) tennis invitation at station entrance, station clock exactly 11:00 (two hands, code-drawn) | あした いっしょに テニスを しませんか。／11時に 駅で 会いましょう。 (練習C3) | dialogue-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-06/mondai-2-2.webp § | Sato + Miller in cinema auditorium, red seat rows, projector beam, popcorn, wordless screen, no text | — | theme-only, verified 2026-12-31 full-size |

## Lessons 7–11 (N5-B2)

### L7 kaiwa「いらっしゃい」 Yamada couple / Santos couple visit
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-07/kaiwa.webp ‡ | Inside Yamada home: Tomoko serving coffee, Maria admiring the spoon; no gift-bag doorway arrival | kaiwa「いらっしゃい」この スプーン、すてきですね。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-07/renshuu-c1.webp | Miller gives bouquet to Kimura in office | わたしは 木村さんに 花を あげます。 | bunkei-scene |
| lesson-07/renshuu-c2.webp | Karina hands chocolate box to Sato (giving direction) | わたしは カリナさんに チョコレートを もらいました。 | bunkei-scene |
| lesson-07/mondai-2-1.webp | Sato writes at desk with papers | — | **DO-NOT-WIRE** theme-only (scissors-naming dialogue only; depiction does not show it) |
| lesson-07/mondai-2-2.webp | Miller works on laptop at desk | わたしは パソコンで 映画を 見ます。 | theme-only |

### L8 kaiwa「そろそろ 失礼します」 Santos couple leave Yamada home
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-08/kaiwa.webp § | Yamada Ichiro + wife Tomoko waving in doorway, Santos + Maria (37yo long dark-brown hair) bowing goodbye at dusk, exactly 4 adults | kaiwa「そろそろ 失礼します」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-08/renshuu-c1.webp | Sato + Miller look up at cherry blossoms | 桜は きれいです。 | **DO-NOT-WIRE** theme-only (sakura adjective; companion unspecified in sentence) |
| lesson-08/renshuu-c2.webp | Karina looks at Mt Fuji across a lake | 富士山は 高いです。 | bunkei-scene |
| lesson-08/mondai-2-1.webp | Miller in crowded lively shopping street | — | theme-only |
| lesson-08/mondai-2-2.webp §¶ | Adult Sato (long pencil skirt/heels) on quiet old Nara street, parked bicycle | 奈良は 静かな 町です。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L9 kaiwa「残念ですが」 Miller phones Kimura, concert invitation
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-09/kaiwa.webp ‡¶ | Kimura coat + bag on, apologetic phone decline, friend waiting in doorway = prior-plan cue | kaiwa「残念ですが」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-09/renshuu-c1.webp | Sato eats Italian pasta/pizza at restaurant | わたしは イタリア料理が 好きです。 | bunkei-scene |
| lesson-09/renshuu-c2.webp ¶ | Maria canon 37, long dark hair, studying blank katakana flash cards (was Karina writing; theme-only → real sentence) | マリアさんは かたかなが 少し わかります。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-09/mondai-2-1.webp ‡ | Karina painting skillfully at easel (replaces grand-piano scene) | カリナさんは 絵が 上手です。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-09/mondai-2-2.webp ‡ | Father hurrying home early (briefcase, dusk street) for his son's birthday, cake waiting at home | きょうは 息子の 誕生日ですから、早く 帰ります。 | bunkei-scene, verified 2026-12-31 full-size |

### L10 kaiwa「ナンプラー、ありますか」 Miller / Asia store
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-10/kaiwa.webp ‡¶ | Single unified Asia Store scene, Miller once, clerk points to fish-sauce (nam pla) bottles on the BOTTOM shelf; no invented girl, no two-moment split | kaiwa「ナンプラー、ありますか」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-10/renshuu-c1.webp | Sato points at police box (koban) with officer | あそこに 交番が あります。 | bunkei-scene |
| lesson-10/renshuu-c2.webp | Boy with dog in park, woman watching | あそこに 男の子が います。 | **DO-NOT-WIRE** theme-only (woman identity unspecified — do not wire as Karina) |
| lesson-10/mondai-2-1.webp ‡ | Framed photo ON the table, cat UNDER the chair | 机の 上に 写真が あります。／椅子の 下に 猫が います。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-10/mondai-2-2.webp ‡ | Post office (red 〒, post box, scooter) directly beside bank (columns, ATM, coin emblem), no text | 郵便局は 銀行の 隣に あります。 | bunkei-scene, verified 2026-12-31 full-size |

### L11 kaiwa「これ、お願いします」 Wang posts parcel to Australia
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-11/kaiwa.webp † | Wang at post office sending parcel to Australia (was Miller) | kaiwa「これ、お願いします」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-11/renshuu-c1.webp †¶ | Corporate MEETING ROOM (presentation screen, carpet, glass wall — not a classroom), exactly 7 tables, count-verified | 会議室に テーブルが ７つ あります。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-11/renshuu-c2.webp † | Market stall, exactly 4 apples (grounding-verified count; existing file untouched) | — | theme-only, verified 2026-12-31 full-size |
| lesson-11/mondai-2-1.webp | Miller, Sato, Karina with two dogs in park | — | theme-only |
| lesson-11/mondai-2-2.webp | Sato counts/lays out papers/envelopes at desk | — | **DO-NOT-WIRE** theme-only (5 envelopes vs postcard-count sentences — count/object mismatch) |

## Lessons 12–16 (N5-B3)

### L12 kaiwa「祇園祭は どうでしたか」 Miller returns from Kyoto
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-12/kaiwa.webp § | Bright summer: Miller in summer shirt with suitcase giving Kyoto souvenir and showing phone photo of Gion Festival float/crowd to building manager | kaiwa「祇園祭は どうでしたか」写真を たくさん 撮りました。これです。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-12/renshuu-c1.webp ¶ | Adult Sato (office trousers/blazer/heels, no pleated skirt) walking in rain with clear umbrella | きのうは 雨でした。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-12/renshuu-c2.webp | Karina stressed over exam paper in classroom | きのうの 試験は 難しかったです。 | bunkei-scene |
| lesson-12/mondai-2-1.webp | Miller points at sea/coast and mountains | 海と 山と どちらが 好きですか。 | bunkei-scene |
| lesson-12/mondai-2-2.webp | Split: quiet Kyoto autumn street vs crowded Tokyo crossing | 京都は 東京より 静かです。 | bunkei-scene |

### L13 kaiwa「別々に お願いします」 Yamada + Miller lunch
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-13/kaiwa.webp ‡ | Tempura set (Miller) + gyudon (Yamada) on table, waitress with blank bill tray, both men holding own wallets asking for separate bills | kaiwa「別々に お願いします」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-13/renshuu-c1.webp | Miller admires white car in showroom | わたしは 車が 欲しいです。 | bunkei-scene |
| lesson-13/renshuu-c2.webp ‡ | Sato outside sushi shop looking longingly at window sushi display, not yet eating (desire, not fulfilment) | わたしは すしを 食べたいです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-13/mondai-2-1.webp ‡ | Karina learning cooking in a Paris cooking class, chef instructor guiding her whisking, Eiffel Tower through window | わたしは フランスへ 料理を 習いに 行きます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-13/mondai-2-2.webp | Man after exercise reaches for water bottle in park | — | **DO-NOT-WIRE** theme-only (thirst cue only, dialogue partner absent) |

### L14 kaiwa「みどり町まで お願いします」 Karina taxi ride
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-14/kaiwa.webp § | Karina in taxi back seat pointing right, traffic signal + flower shop clearly visible ahead | kaiwa「みどり町まで お願いします」あの 信号を 右へ 曲がって ください／あの 花屋の 前で 止めて ください。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-14/renshuu-c1.webp | Sato gestures "wait" to Miller carrying papers in office | ちょっと 待って ください。 | bunkei-scene |
| lesson-14/renshuu-c2.webp | Miller helps elderly woman with suitcase on station stairs | 荷物を 持ちましょうか。 | bunkei-scene |
| lesson-14/mondai-2-1.webp | Miller talks on office phone | ミラーさんは 今 電話を かけて います。 | bunkei-scene |
| lesson-14/mondai-2-2.webp § | Maria (37yo long dark-brown hair) writing address on blank form at post-office counter, envelope/parcel beside, clerk waiting, no readable text | — | theme-only, verified 2026-12-31 full-size |

### L15 kaiwa「ご家族は？」 Kimura + Miller after a film
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-15/kaiwa.webp ‡ | Cinema lobby exit after the film: Miller showing family photo on phone to Kimura, no cafe | kaiwa「ご家族は？」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-15/renshuu-c1.webp | Karina with camera asks gallery staff by a painting | 写真を 撮っても いいですか。 | bunkei-scene |
| lesson-15/renshuu-c2.webp | Sato stops man smoking under no-smoking sign | ここで タバコを 吸っては いけません。 | bunkei-scene |
| lesson-15/mondai-2-1.webp | Miller works on laptop in generic office | — | **DO-NOT-WIRE** theme-only (generic office; IMC identity unverifiable visually — do not wire to わたしは 日本の 会社に 勤めて います) |
| lesson-15/mondai-2-2.webp ‡ | Kimura family dinner, exactly 3 people: Kimura + father (bank employee, suit/tie) + mother (glasses, textbooks behind) | 3人です。父は 銀行員です。母は 高校で 英語を 教えて います。 | kaiwa-scene, verified 2026-12-31 full-size |

### L16 kaiwa「使い方を 教えて ください」 Maria at bank ATM
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-16/kaiwa.webp ¶ | Maria canon 37yo, very long dark-brown waist-length hair, no freckles (curly red-haired lookalike removed), bank ATM, staff pointing at screen, Maria holding card + handbag | kaiwa「使い方を 教えて ください」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-16/renshuu-c1.webp § | Clear morning sequence: wake, wash face at sink (no food/tray at sink), breakfast at table | 朝 起きて、顔を 洗って、ご飯を 食べます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-16/renshuu-c2.webp ¶ | Two-part sequence: applauding concert (violin/piano) left, restaurant meal right — concert THEN meal | コンサートが 終わってから、レストランで 食事しました。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-16/mondai-2-1.webp § | Osaka canal takoyaki stall, steam, lively crowd eating/laughing, lanterns blank | 大阪は 食べ物が 美味しくて、にぎやかです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-16/mondai-2-2.webp ¶ | Maria 37, very long dark hair in park (was Karina jogging; theme-only → real sentence) | マリアさんは 髪が 長いです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

## Lessons 17–21 (N5-B4)

### L17 kaiwa「どう しましたか」 Matsumoto at clinic
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-17/kaiwa.webp | Doctor consults Matsumoto in clinic | kaiwa「どう しましたか」 | kaiwa-match |
| lesson-17/renshuu-c1.webp | Guard stops Sato with camera in museum | ここで 写真を 撮らないで ください。 | bunkei-scene |
| lesson-17/renshuu-c2.webp | Miller shows passport at counter | パスポートを 見せなければ なりません。 | bunkei-scene |
| lesson-17/mondai-2-1.webp | Karina sleeps in, alarm clock beside bed | 日曜日ですから、早く 起きなくても いいです。 | bunkei-scene |
| lesson-17/mondai-2-2.webp ‡ | Feverish man in bed at home, medicine/thermometer, steaming bath behind door he must not enter (no pharmacy) | 熱が ありますから、おふろに 入らないで ください。 | bunkei-scene, verified 2026-12-31 full-size |

### L18 kaiwa「趣味は 何ですか」 Yamada + Santos, photography
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-18/kaiwa.webp ‡ | Yamada + Santos look at photos; Santos points to large prominent HORSE photo, cat/dog/bird photos secondary | kaiwa「趣味は 何ですか」特に 馬が 好きです。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-18/renshuu-c1.webp § | Miller reading book with clear kanji glyphs 山川本語 visible on open page (teaching content, no other text) | ミラーさんは 漢字を 読む ことが できます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-18/renshuu-c2.webp ¶ | Karina studying Japanese before coming to Japan: packed suitcase, blank ticket (was skiing; theme-only → real sentence) | 日本へ 来る 前に、日本語を 勉強しました。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-18/mondai-2-1.webp § | Maria 37yo waist-length dark-brown hair listening to music (old curly-auburn lookalike gone) | わたしの 趣味は 音楽を 聞く ことです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-18/mondai-2-2.webp § | Adult man washing hands before set meal (not boy) | ご飯を 食べる まえに、手を 洗います。 | bunkei-scene, verified 2026-12-31 full-size |

### L19 kaiwa「ダイエットは あしたから します」 party, Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-19/kaiwa.webp †‡§¶ | Party WITH guests: 6 background guests mingling, buffet/balloons; Matsumoto offers ice-cream sundae, Maria (37, waist-length dark-brown hair) hand-up wavering, water + small salad only (supersedes LOW two-person/no-guests note) | kaiwa「ダイエットは あしたから します」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-19/renshuu-c1.webp | Sato + Miller watch sumo in arena | 相撲を 見た ことが あります。 | bunkei-scene |
| lesson-19/renshuu-c2.webp ¶ | Experience/photo framing: Gupta indoors narrating/showing a printed photo of himself at Fuji summit (memory, not a present climb; was hiking with Fuji behind) | 富士山に 登った ことが あります。 (sentence from L20 kaiwa; L19 grammar たことがあります) | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-19/mondai-2-1.webp ‡ | Cafe summer-vacation planning, wistful at horse brochure photo + fishing photo + blank calendar; nobody riding (want, not done) | 夏休みは 馬に 乗ったり、釣りを したり したいです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-19/mondai-2-2.webp | Man + woman play tennis | 休みの 日は テニスを したり、散歩に 行ったり します。 | bunkei-scene |

### L20 kaiwa「いっしょに 行かない？」 Kobayashi + Tawapon, casual speech
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-20/kaiwa.webp §¶ | Exactly 2 people / exactly 2 drinks: distinct Kobayashi (late-20s, glasses, navy polo, pointing at Fuji photo + blank map) vs Tawapon (19yo Thai student, messy hair, teal hoodie + backpack) planning Fuji climb | kaiwa「いっしょに 行かない？」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-20/renshuu-c1.webp § | Sukiyaki pot steaming at Tanaka house, host Mrs Tanaka offers rice to long-hair Maria | ご飯、食べる？ | bunkei-scene, verified 2026-12-31 full-size |
| lesson-20/renshuu-c2.webp § | Evening izakaya (lanterns, blank menu boards, jackets off), Yamada offers beer mug to Santos | ビール、飲む？……うん、飲む | bunkei-scene, verified 2026-12-31 full-size |
| lesson-20/mondai-2-1.webp ‡ | Two adult colleagues caught in heavy rain, no umbrellas | あっ、雨！傘、持ってる？／ううん。 (問題2-1) | dialogue-scene, verified 2026-12-31 full-size |
| lesson-20/mondai-2-2.webp § | Indoor office, wall clock exactly 5:30 (dots only), no station/train | 今何時？……5時半 | bunkei-scene, verified 2026-12-31 full-size |

### L21 kaiwa「わたしも そう 思います」 Matsumoto + Santos
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-21/kaiwa.webp ‡ | Izakaya beer, wall clock ~8:35, Santos checking watch/coat ready to leave before tonight's 10pm match; TV OFF dark, no live match — invitation is to watch later at Santos's home, not a match in progress | kaiwa「わたしも そう 思います」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-21/renshuu-c1.webp | Sato with umbrella looks at storm clouds from office | 明日 雨が 降ると 思います。 | bunkei-scene |
| lesson-21/renshuu-c2.webp § | Convenient transport hub: elevated train + bus + taxi together at station entrance | 日本は交通が便利だと思います | bunkei-scene, verified 2026-12-31 full-size |
| lesson-21/mondai-2-1.webp § | Miller packing suitcase at home in casual clothes, blank calendar next-week day circled red, no station/boarding | ミラーさんは 来週 東京へ 出張すると 言いました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-21/mondai-2-2.webp ‡ | Invitation at doorway: blank balloon invitation card handed over, balloons inside, nobody decorating | 明日の パーティーに 来るでしょう？ | dialogue-scene, verified 2026-12-31 full-size |

## Lessons 22–25 (N5-B5)

### L22 kaiwa「どんな 部屋を お探しですか」 Wang / real-estate agent
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-22/kaiwa.webp | Wang consults agent over room floor plans/photos | kaiwa「どんな 部屋を お探しですか」 | kaiwa-match |
| lesson-22/renshuu-c1.webp | Miller presents strawberry cake to Sato in kitchen | これは ミラーさんが 作った ケーキです。 | bunkei-scene |
| lesson-22/renshuu-c2.webp | Karina + Sato point at man reading on park bench | あそこで 本を 読んで いる 人は だれですか。 | bunkei-scene |
| lesson-22/mondai-2-1.webp †¶ | Karina with her Fuji/sakura painting, Sato admiring it (red-sweater scene replaced; theme-only → real sentence) | わたしは カリナさんが かいた 絵が 好きです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-22/mondai-2-2.webp ‡ | Apartment viewing in tatami washitsu (和室): agent opens fusuma revealing oshiire (押し入れ) with stacked futons, Wang looking in | ダイニングキッチンと 和室ですね。押し入れです。布団を 入れる 所ですよ。 | kaiwa-scene, verified 2026-12-31 full-size |

### L23 kaiwa「どうやって 行きますか」 Karina / library staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-23/kaiwa.webp ‡¶ | Adult Karina (cream cardigan, white collared blouse, long navy trousers, loafers, tote — no school skirt/uniform) phones library from bus stop, bus approaching, white library across park | kaiwa「どうやって 行きますか」本田駅から 12番の バスに 乗って、図書館前で 降りて ください。図書館は 公園の 中の 白い 建物です。 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-23/renshuu-c1.webp | Karina borrows book at library counter with card | 図書館で 本を 借りる とき、カードが 要ります。 | bunkei-scene |
| lesson-23/renshuu-c2.webp | Sato presses vending-machine button, coins/change | この ボタンを 押すと、お釣りが出ます。 | bunkei-scene |
| lesson-23/mondai-2-1.webp ¶ | Ill Miller in bed drinking steaming Genki-cha, thermometer/tissues (theme-only → real sentence) | 体の 調子が 悪い とき、「元気茶」を 飲みます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-23/mondai-2-2.webp | Sato points directions at street crossing | あの 交差点を 右へ 曲がると、市役所が あります。 | bunkei-scene |

### L24 kaiwa「手伝いに 行きましょうか」 Karina helps Wang move
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-24/kaiwa.webp ‡¶ | Karina + Wang ONLY planning Sunday move (Yamada/Miller absent, nobody blond/glasses), open bento with onigiri/omelette clearly food (not gift box), blank calendar Sunday circled red + blank checklist | kaiwa「手伝いに 行きましょうか」ワンさん、日曜日 引っ越しですね。手伝いに 行きましょうか。 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-24/renshuu-c1.webp § | Sato is the giver handing bouquet to a back-view neutral recipient (face/identity unspecified, not Miller; giving direction fixed) | 佐藤さんは わたしに 花を くれました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-24/renshuu-c2.webp ¶ | Karina canon shoulder-length dark wavy hair (was waist-long Maria-like) lends umbrella to Kimura (ponytail/green blazer) in rain | わたしは 木村さんに 傘を 貸して あげました。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-24/mondai-2-1.webp ¶ | Miller teaching Karina kanji: upright correct 山 stroke sheet (large + 2 small grid copies) — teaching-content text exception, same as L18 renshuu-c1 kanji glyphs; no other/fake text | わたしは ミラーさんに 漢字を 教えて もらいました。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-24/mondai-2-2.webp | Yamada drives young man, station visible | 山田さんは わたしを 駅まで 送って くれました。 | bunkei-scene |

### L25 kaiwa「いろいろ お世話に なりました」 farewell party
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-25/kaiwa.webp | Kimura, Miller, Sato, Santos toast at farewell dinner | kaiwa「いろいろ お世話に なりました」 | kaiwa-match |
| lesson-25/renshuu-c1.webp ¶ | Karina canon shoulder-length dark wavy hair (was waist-long Maria-like) stays home reading by rainy window | 雨が 降ったら、出かけません。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-25/renshuu-c2.webp § | Adult working woman in long trench coat + trousers + ankle boots walking in rain under clear umbrella (no school skirt/uniform) | 雨が 降っても、出かけます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-25/mondai-2-1.webp | Miller daydreams world travel (globe thought bubble) | もし １億円 あったら、世界旅行を したいです。 | bunkei-scene |
| lesson-25/mondai-2-2.webp ¶ | Sato holding blank price tag + purse at laptop counter, all tags/screens blank (theme-only → real sentence) | 安かったら、パソコンを 買いたいです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

## Lessons 26–30 (N4-B1)

### L26 kaiwa「ゴミは どこに 出したら いいですか」 Miller / building manager
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-26/kaiwa.webp | Miller with garbage bag asks manager by sorted bins | kaiwa「ゴミは どこに 出したら いいですか」 | kaiwa-match |
| lesson-26/renshuu-c1.webp † | Medicine scene (c1/c2 swap corrected; was train-platform apology) | — | theme-only, verified 2026-12-31 full-size |
| lesson-26/renshuu-c2.webp †¶ | ONE ordinary commuter train only, staff pointing directly at it | 東京駅に 行くには、どの 電車に 乗ったら いいですか。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-26/mondai-2-1.webp | Sato + Miller under awning in rain, looking lost | 道が分からないんです。 | bunkei-scene |
| lesson-26/mondai-2-2.webp | Santos shows empty wallet at cafe counter | 実はお金がないんですが…。 | bunkei-scene |

### L27 kaiwa「ペットも 飼えますか」 Hayashi / real-estate staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-27/kaiwa.webp ‡ | Hayashi with real-estate staff, caged small bird only on desk (the one pet allowed), dog/cat prohibition cards | kaiwa「ペットも 飼えますか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-27/renshuu-c1.webp † | Mt Fuji visible from here (was swimming pool) | ここから山が見えます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-27/renshuu-c2.webp †¶ | Wine held smiling + untouched beer mug on table, palm-out refusal, no floating hand | ワインは 飲みますが、ビールは 飲みません。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-27/mondai-2-1.webp | Santos talks animatedly with Sato in office | 私は日本語が話せます。 | theme-only |
| lesson-27/mondai-2-2.webp ¶ | Piano playing (horse scene replaced; theme-only → real sentence) | 私は ピアノが ひけます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L28 kaiwa「どうして この 店が 好きなんですか」 Yamada + Miller cafe
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-28/kaiwa.webp †¶ | Miller + Yamada quiet cafe conversation, NO headphones | kaiwa「どうして この 店が 好きなんですか」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-28/renshuu-c1.webp † | Morning run/jogging (was eating while watching TV) | 毎朝ジョギングをしています。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-28/renshuu-c2.webp † | Serious, kind man portrait scene (was headphones study) | 彼はまじめだし、優しいし、いい人です。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-28/mondai-2-1.webp ¶ | Eating a meal while watching TV (walking-phone scene replaced; theme-only → real sentence) | テレビを 見ながら、ご飯を 食べます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-28/mondai-2-2.webp ‡ | Miller jogging at sunrise with daily-habit check calendar (habitual, not one-off); note duplicate sentence with L28 renshuu-c1 morning-run slot | 毎朝 ジョギングを しています。 | bunkei-scene, verified 2026-12-31 full-size |

### L29 kaiwa「かばんを 忘れて しまいました」 Santos / station staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-29/kaiwa.webp †§ | Santos reports forgotten black bag to station staff; tiny smiley mark on desk sign removed by inpainting, sign now completely blank, rest unchanged | kaiwa「かばんを 忘れて しまいました」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-29/renshuu-c1.webp †¶ | Wide OPEN sliding window, curtain billowing, no door (was door left open / Sato pointing) | 窓が 開いて います。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-29/renshuu-c2.webp | Man leaves office corridor at night, lights on | 電気がついています。 | theme-only |
| lesson-29/mondai-2-1.webp ‡ | Empty classroom, cracked/broken open window, curtain blowing, papers scattered (resulting state) | 窓が 割れて います。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-29/mondai-2-2.webp ‡ | Woman stretching relieved at desk in evening beside finished homework stack (all done) | 宿題を 全部 やって しまいました。 | bunkei-scene, verified 2026-12-31 full-size |

### L30 kaiwa「旅行の 準備を して おきます」 Sato / Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-30/kaiwa.webp † | Meeting preparation scene (was party decoration) | kaiwa「旅行の 準備を して おきます」 | theme-only, verified 2026-12-31 full-size |
| lesson-30/renshuu-c1.webp ¶ | Advance ticket-buying at travel-agency desk with calendar + suitcase, distinct from renshuu-c2 station counter (was packing suitcase) | 旅行の 前に、切符を 買って おきます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-30/renshuu-c2.webp | Maria buys ticket at station counter | 旅行の前に、切符を買っておきます。 | bunkei-scene |
| lesson-30/mondai-2-1.webp ¶ | Map pinned on wall (theme-only → real sentence) | 壁に 地図が はって あります。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-30/mondai-2-2.webp ¶ | Hotel reservation by phone/laptop with suitcase (theme-only → real sentence) | ホテルを 予約して おきます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

## Lessons 31–35 (N4-B2)

### L31 kaiwa「将来の 夢と 予定」 Kobayashi + Tawapon
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-31/kaiwa.webp | Kobayashi + Tawapon talk future plans at cafe | kaiwa「将来の 夢と 予定」 | kaiwa-match |
| lesson-31/renshuu-c1.webp | Sato with popcorn + Miller at cinema lobby | 明日、映画を観よう。 | bunkei-scene |
| lesson-31/renshuu-c2.webp ¶ | Karina + Maria canon (37, very long wavy dark-brown hair past chest, cream cardigan + rust wrap top; red-curly lookalike removed) study together at library table | 一緒に 勉強しよう。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-31/mondai-2-1.webp | Yamada plans beach trip, swim ring on desk | 週末は海へ行こうと思っています。 | bunkei-scene |
| lesson-31/mondai-2-2.webp § | Santos tipping open plain cigarette pack over bin, cigarettes clearly falling into bin + pack/cigarettes inside bin; honest limit: intention/tomorrow (つもり／明日から) cannot be pictured directly, quitting action only, no calendar/clock faked | 明日からはたばこを吸わないつもりです。 | bunkei-scene, verified 2026-12-31 full-size (modality/time unverifiable in image) |

### L32 kaiwa「病院へ 行った ほうが いいですよ」 Miller ill / Sato
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-32/kaiwa.webp | Miller ill at office desk, Sato advises him | kaiwa「病院へ 行った ほうが いいですよ」 | kaiwa-match |
| lesson-32/renshuu-c1.webp | Sato + Miller share large vegetable salad | もっと野菜を食べたほうがいいですよ。 | bunkei-scene |
| lesson-32/renshuu-c2.webp | Karina yawns tired in bed at night | 疲れているなら、今日は早く寝たほうがいいですよ。 | bunkei-scene |
| lesson-32/mondai-2-1.webp ¶ | Maria canon (37, very long wavy dark-brown hair, cream cardigan + rust wrap top; lookalike removed) with umbrella watches storm clouds | 明日は 雨が 降るでしょう。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-32/mondai-2-2.webp ¶ | Gupta runs through station under readable clock (12/3/6/9 numerals + ticks, hands 12:05) | 約束の 時間に 間に合わないかもしれません。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L33 kaiwa「この マークは どういう 意味ですか」 Maria + Tanaka
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-33/kaiwa.webp ‡ | Maria pointing at 立入禁止 sign with no-car/no-bicycle marks below, Tanaka explaining; sign text correct | kaiwa「この マークは どういう 意味ですか」立入禁止 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-33/renshuu-c1.webp ‡ | Karina filling kettle at kitchen sink, water-shutoff notice poster + circled calendar day behind (tomorrow, hearsay framing) | あした、寮の 水が 止まるらしいです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-33/renshuu-c2.webp ¶ | Hearsay/photo framing: two students whispering over a held PHOTO of the stern new teacher, teacher not present in person (was teacher lecturing classroom) | 新しい 先生は、とても 厳しいらしいです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-33/mondai-2-1.webp | Sato waits on platform checking watch | 電車が遅れているので、10分ぐらい遅れるかもしれません。 | bunkei-scene |
| lesson-33/mondai-2-2.webp | Delivery man hands parcel to Kimura at door | 荷物はおととい送りましたから、きょう着くはずです。 | bunkei-scene |

### L34 kaiwa「私が する とおりに、やって ください」 teacher + Watt, origami
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-34/kaiwa.webp | Origami lesson: the sensei (female instructor, 先生) teaches Watt to fold a crane — Watt is the student, Kimura is NOT in this kaiwa (manifest description corrected 2026-12-31) | kaiwa「私が する とおりに、やって ください」まず、私が 折る とおりに、紙を 折って ください。 | kaiwa-match |
| lesson-34/renshuu-c1.webp | Miller assembles wooden furniture following manual | 説明書のとおりに、組み立ててください。 | bunkei-scene |
| lesson-34/renshuu-c2.webp | Karina brushes teeth before bathroom mirror | ご飯を食べたあとで、歯を磨きます。 | bunkei-scene |
| lesson-34/mondai-2-1.webp | Sato dips sushi in soy sauce | 醤油を付けて食べます。 | bunkei-scene |
| lesson-34/mondai-2-2.webp § | Yamada holding black coffee, free hand palm-out declining small offered sugar bowl at frame edge, large sugar jar removed | 砂糖を入れないで、コーヒーを飲みます。 | bunkei-scene, verified 2026-12-31 full-size |

### L35 kaiwa「温泉なら、箱根が いいですよ」 Miller + Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-35/kaiwa.webp ‡ | Before the trip: Miller seated with suitcase, Yamada recommending onsen, onsen symbol on laptop + map on desk (advice, not already at onsen) | kaiwa「温泉なら、箱根が いいですよ」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-35/renshuu-c1.webp | Santos shows passport at airport check-in | パスポートを見せれば、飛行機に乗れます。 | bunkei-scene |
| lesson-35/renshuu-c2.webp ¶ | Karina + Maria canon (37, very long wavy dark-brown hair, cream cardigan + rust wrap top; lookalike removed) chat over coffee at cafe | たくさん 話せば 上手に なります。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-35/mondai-2-1.webp | Sato + Kimura hanami picnic under sakura | ひまなら、花見に行きます。 | bunkei-scene |
| lesson-35/mondai-2-2.webp § | Gupta + Schmidt with realistic serving-size chili crab (platter only slightly larger than side plates), Merlion + Singapore skyline through window, no text; honest limit: conditional なら cannot be pictured directly, Singapore/chili-crab recommendation scene only | シンガポールなら、チリクラブがいいですよ。 | bunkei-scene, verified 2026-12-31 full-size (conditional unverifiable in image) |

## Lessons 36–40 (N4-B3)

### L36 kaiwa「毎日 運動する ように して います」 Sato + Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-36/kaiwa.webp ‡¶ | Adult Sato (navy blazer + long trousers, newspaper) stands while Maria canon 37 long dark hair stretches/exercises in park | kaiwa「毎日 運動する ように して います」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-36/renshuu-c1.webp | Woman swims freestyle in indoor pool | 早く泳げるように、毎日練習しています。 | bunkei-scene |
| lesson-36/renshuu-c2.webp | Miller writes memo/note at desk | 忘れないように、メモを書いてください。 | bunkei-scene |
| lesson-36/mondai-2-1.webp | Santos eats large vegetable salad | このごろ野菜を食べるようになりました。 | bunkei-scene |
| lesson-36/mondai-2-2.webp §¶ | Before/after split: past drinking beer happily (empty mugs) vs now green tea + palm refusal (theme-only → real sentence) | 前は よく お酒を 飲みましたが、今は 飲まなくなりました。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L37 kaiwa「弟に パソコンを こわされました」 Tanaka + Miller
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-37/kaiwa.webp ‡¶ | Tanaka + Miller conversation in office, Miller recounting, cracked laptop on desk, younger brother ONLY in small bordered inset panel | kaiwa「弟に パソコンを こわされました」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-37/renshuu-c1.webp | Watt praises Karina in classroom holding paper | 私は先生にほめられました。 | bunkei-scene |
| lesson-37/renshuu-c2.webp | Dog wakes Miller in bed in morning | 朝早く犬に起こされました。 | bunkei-scene |
| lesson-37/mondai-2-1.webp § | Sato shocked holding empty open bag, thief running in mid-ground clutching a visible brown bifold wallet | 私は泥棒に財布を盗まれました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-37/mondai-2-2.webp ‡¶ | Crowded train: adult commuter woman (trench coat, long trousers, heels, plain tote — no school skirt/loafers/charm), man's shoe on her shoe, correct contact | 電車で 足を 踏まれました。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L38 kaiwa「花を 育てるのが 好きです」 Kimura + Miller
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-38/kaiwa.webp ‡ | Kimura + Miller park walk; Miller with camera realising he forgot the milk (empty tote pointed at, milk carton in Kimura's bag); no balcony watering | kaiwa「花を 育てるのが 好きです」牛乳を 買うのを 忘れました。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-38/renshuu-c1.webp | Two women play tennis | テニスをするのは楽しいです。 | bunkei-scene |
| lesson-38/renshuu-c2.webp | Miller stressed over kanji flashcards at night | 漢字を覚えるのは大変です。 | bunkei-scene |
| lesson-38/mondai-2-1.webp | Woman paints colourful picture on easel | 私は絵をかくのが好きです。 | bunkei-scene |
| lesson-38/mondai-2-2.webp ‡ | Leaving home, door ajar/unlocked behind him, forehead-slap realisation, no key in hand | 鍵を かけるのを 忘れました。 | bunkei-scene, verified 2026-12-31 full-size |

### L39 kaiwa「遅れて、すみません」 Wang apologises to department head
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-39/kaiwa.webp | Wang bows apologising to bucho in office | kaiwa「遅れて、すみません」 | kaiwa-match |
| lesson-39/renshuu-c1.webp § | TV clearly shows news studio anchor at desk with dotted world-map backdrop and blank lower-third bar (no readable text), Sato shocked on sofa | ニュースを聞いて、びっくりしました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-39/renshuu-c2.webp | Passengers wait snowy platform, shinkansen delayed | 雪で新幹線が遅れました。 | bunkei-scene |
| lesson-39/mondai-2-1.webp ‡ | Waiting at bus stop checking wristwatch, no bus, distant traffic jam + cones/barricade accident (bus late) | バスが なかなか 来なかったので、大学に 遅れました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-39/mondai-2-2.webp ¶ | Stopped train, red signal, cones/barricade, accident car at crossing, waiting passengers (theme-only → real sentence) | 事故で 電車が 止まりました。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L40 kaiwa「忘年会に 出席するかどうか」 Miller + Sato
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-40/kaiwa.webp ‡ | Miller + Sato ONLY in restaurant discussing party venue/long table; no Yamada, no decorations | kaiwa「忘年会に 出席するかどうか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-40/renshuu-c1.webp | Karina opens cardboard box at home | 箱の中に何があるか、調べてください。 | bunkei-scene |
| lesson-40/renshuu-c2.webp ¶ | Miller holding navy trousers asking clerk by fitting room (theme-only → real sentence; replaces その話は本当かどうか mapping) | この ズボンを はいて みても いいですか。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-40/mondai-2-1.webp § | Huge snow peak with tiny climbers on the high ridge and blank altitude marker post in foreground (no numbers); honest limit: height number not shown/unverifiable in image | この山の高さは3,000メートルです。 | bunkei-scene, verified 2026-12-31 full-size (height number unverifiable in image) |
| lesson-40/mondai-2-2.webp | Kimura checks documents with magnifying glass | 間違いがないかどうか、調べてください。 | bunkei-scene |

## Lessons 41–45 (N4-B4)

### L41 kaiwa「課長に お土産を いただきました」 Miller + Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-41/kaiwa.webp † | Miller holds the Kyoto souvenir CUP (indigo/gold floral mug) in both hands showing it off; Yamada beside him comments/gestures empty-handed — no gift box, no handover from Yamada (cup came from kacho per dialogue) | kaiwa「課長に お土産を いただきました」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-41/renshuu-c1.webp | Sato waters balcony flowers | 私は花に水をやります。 | bunkei-scene |
| lesson-41/renshuu-c2.webp | Miller gives wallet to young boy | 私は弟に財布をやります。 | bunkei-scene |
| lesson-41/mondai-2-1.webp | Schmidt (president) presents watch to Miller | 私は社長に時計をいただきました。 | bunkei-scene |
| lesson-41/mondai-2-2.webp | Watt gives ballpoint pen to Karina in classroom | 先生は私にボールペンをくださいました。 | bunkei-scene |

### L42 kaiwa「自分の 店を 持つ ために」 Miller + Tawapon
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-42/kaiwa.webp ‡ | Tawapon as 19yo Thai student (teal hoodie, backpack, no lab coat/glasses) holding coin savings jar, gesturing at clear shop storefront with awning/display window, Miller listening | kaiwa「自分の 店を 持つ ために」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-42/renshuu-c1.webp ¶ | Maria canon (37, very long dark-brown hair to waist, no freckles/curly auburn) saves coins in glass jar | 自分の 店を 持つ ために、貯金して います。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-42/renshuu-c2.webp | Sato cuts/arranges flowers with scissors | このはさみは花を切るのに使います。 | bunkei-scene |
| lesson-42/mondai-2-1.webp §¶ | Gupta with ONE very large duffel (sweater/pouch/book fitting inside, no backpack/suitcase), train behind (theme-only → real sentence) | この かばんは 大きくて、旅行に 便利です。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-42/mondai-2-2.webp | Couple study house floor plans with model house | 家族のために、家を建てます。 | bunkei-scene |

### L43 kaiwa「今にも 雨が 降りそうです」 Kimura + Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-43/kaiwa.webp ‡ | Storm clouds: Maria (long hair) bringing in laundry basket + clothesline shirt, closed umbrella in hand, Kimura pointing at sky holding milk carton (laundry+umbrella+milk all read) | kaiwa「今にも 雨が 降りそうです」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-43/renshuu-c1.webp | Karina about to eat strawberry cake at cafe | この料理はおいしそうです。 | bunkei-scene |
| lesson-43/renshuu-c2.webp ¶ | Maria canon (37, very long dark-brown hair to waist) holds near-empty shampoo bottle in bathroom | シャンプーが なくなりそうです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-43/mondai-2-1.webp | Santos presses on sturdy wooden table | この机は丈夫そうです。 | bunkei-scene |
| lesson-43/mondai-2-2.webp §¶ | Maria canon (37, very long dark-brown hair to waist) leaves supermarket carrying ONLY one plain milk carton, no bag/other groceries | スーパーで ミルクを 買って きます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L44 kaiwa「部屋を きれいに しましょう」 Maria / shop staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-44/kaiwa.webp ‡ | Maria in too-big cream sweater tugging baggy sleeve, framed mirror with glare showing only her reflection (one Maria), clerk offering folded BLUE sweater | kaiwa「部屋を きれいに しましょう」すみません、この セーターは 少し 大きすぎます。青いのに します。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-44/renshuu-c1.webp | Miller hungover at table with beer bottles | きのうの晩お酒を飲みすぎました。 | bunkei-scene |
| lesson-44/renshuu-c2.webp § | Sato holds one clearly visible white pill between fingers near her mouth, water glass in other hand, blank bottle + blister pack on table | この薬は飲みやすいです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-44/mondai-2-1.webp | Woman gets hair cut short at salon | 髪を短くします。 | bunkei-scene |
| lesson-44/mondai-2-2.webp ¶ | Maria canon (37, very long dark-brown hair to waist) vacuums living room | 部屋を きれいに します。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L45 kaiwa「火事や 地震の 場合は」 Miller + Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-45/kaiwa.webp | Yamada shows Miller emergency exit/stairs in office | kaiwa「火事や 地震の 場合は」 | kaiwa-match |
| lesson-45/renshuu-c1.webp | Gupta runs on platform phoning | 会議に間に合わない場合は、連絡してください。 | bunkei-scene |
| lesson-45/renshuu-c2.webp § | Miller works alone in empty weekend office, wall calendar blank grid with light-red Sunday column circled in bold red (no readable text), picnickers in park through window | きょうは日曜日なのに、働かなければなりません。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-45/mondai-2-1.webp | Karina waits alone at cafe table, stood up | 約束をしたのに、彼女は来ませんでした。 | bunkei-scene |
| lesson-45/mondai-2-2.webp ‡ | Emergency: smoke wisps + red alarm light, prohibition pictogram over elevator (do not use), Miller + Sato calmly descending stairs under green exit pictogram | 火事や 地震の 場合は、エレベーターを 使わないで ください。 | bunkei-scene, verified 2026-12-31 full-size |

## Lessons 46–50 (N4-B5)

### L46 kaiwa「ちょうど 今 届いた ところです」 Sato + Miller
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-46/kaiwa.webp | Sato + Miller with just-delivered parcel in office | kaiwa「ちょうど 今 届いた ところです」 | kaiwa-match |
| lesson-46/renshuu-c1.webp ¶ | Karina identity clear (24, shoulder-length dark wavy hair, cream cardigan, backpack + textbook tote) leaving home; distinct from Maria/Sato | 今、出る ところです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-46/renshuu-c2.webp | Yamada writing report at desk with laptop | 今、レポートを書いているところです。 | bunkei-scene |
| lesson-46/mondai-2-1.webp | Train just arrived at platform, passengers boarding | たった今、電車が着いたところです。 | bunkei-scene |
| lesson-46/mondai-2-2.webp ‡¶ | Newlyweds at home, wife Yamamoto distinct from Sato (long chestnut side ponytail, rounder face), exactly 3 blank calendar month pages behind them, both gold rings visible | 山田さんと 山本さんは 3ヶ月前に 結婚したばかりです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L47 kaiwa「天気予報に よると」 Yamamoto + Yamada (hearsay)
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-47/kaiwa.webp † | Hearsay framing: cold weather forecast discussed indoors (was storm happening outside window) | 天気予報によると、あしたは寒くなるそうです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-47/renshuu-c1.webp † | Bali shown as a photo being shown/discussed, not being there | バリ島はとてもきれいだそうです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-47/renshuu-c2.webp ¶ | Maria canon (37, very long wavy dark-brown hair past chest, rust top; red curly hair removed) sick in bed coughing into tissue | せきも 出るし、頭も 痛い。どうも かぜを ひいたようだ。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-47/mondai-2-1.webp | Crowd gathers on street, police car/ambulance in distance | 人が大勢集まっていますね。事故のようです。 | bunkei-scene |
| lesson-47/mondai-2-2.webp †¶ | Present-day narrator + listener indoors, narrator holding large photo album; child Clara in France exists ONLY inside the framed photo (past + hearsay framing) | クララさんは 子どもの とき、フランスに 住んで いたそうです。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

### L48 kaiwa「早退させて いただけませんか」 Kimura / bucho
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-48/kaiwa.webp § | Kimura bowing to bucho asking early leave, wall clock corrected to exactly 4:00 (minute hand at 12, hour hand toward 4; was 12:20) | kaiwa「早退させて いただけませんか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-48/renshuu-c1.webp | Mother watches daughter play freely with ball in park | 私は娘を自由に遊ばせました。 | bunkei-scene |
| lesson-48/renshuu-c2.webp †¶ | Parents see older son off at airport for England; mother age-plausible vs adult son (~55, grey-streaked bun), father distinct from bucho (mustache, no glasses, brown jacket) | 息子を イギリスへ 留学させます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-48/mondai-2-1.webp ‡ | University/adult seminar: teacher standing aside open inviting palm, five ADULT students (20s-30s, laptops/notebooks) freely speaking/discussing opinions; no children, no hand-raising | 先生は 学生に 自由に 意見を 言わせます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-48/mondai-2-2.webp | Girl takes piano lesson, mother watching | 娘にピアノを習わせます。 | bunkei-scene |

### L49 kaiwa「社長は どちらに いらっしゃいますか」 reception / Miller (honorifics)
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-49/kaiwa.webp | Receptionist Sato guides Miller toward president's door | kaiwa「社長は どちらに いらっしゃいますか」 | kaiwa-match |
| lesson-49/renshuu-c1.webp | Staff bow as president leaves office | 社長はもうお帰りになりました。 | bunkei-scene |
| lesson-49/renshuu-c2.webp § | Watt wearing his own round glasses in his study with student at door; spare black eyeglasses removed from desk in front of stacked books | ワット先生は研究室にいらっしゃいます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-49/mondai-2-1.webp | Yamada serves Miller Japanese meal in tatami room | どうぞ召し上がってください。 | bunkei-scene |
| lesson-49/mondai-2-2.webp | Sato hands pen to Miller at counter | このボールペンをお使いください。 | bunkei-scene |

### L50 kaiwa「心から 感謝いたします」 Miller farewell to bucho (humble speech)
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-50/kaiwa.webp ‡¶ | Miller bowing deeply in grateful farewell to bucho ONLY (bucho same face + thin rectangular glasses as L48 kaiwa/L50 renshuu-c1, distinct from blond Miller), exactly two people | kaiwa「心から 感謝いたします」 | kaiwa-match, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-50/renshuu-c1.webp § | Miller pointing at schedule board (calendar/grid with soft colored blocks, NO readable text/letters/numbers), explaining to Sato + bucho | きょうの予定をご説明します。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-50/renshuu-c2.webp ‡ | Vietnamese woman in teal ao dai bowing humbly in arrival greeting to Sato, conical hat souvenir on suitcase, framed Ha Long Bay photo on wall | ベトナムから 参りました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-50/mondai-2-1.webp ‡¶ | Older guest with distinct face (curly silver hair, grey beard, round glasses, brown tweed) struggling with large heavy bag, Sato leaning in to help carry it | 重そうですね。お持ちしましょうか。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |
| lesson-50/mondai-2-2.webp §¶ | Sato open-palm gesture directly to telephone on table beside staircase, guest looking at phone | 電話は 階段の 横に ございます。 | bunkei-scene, verified 2026-12-31 full-size (re-audit ¶) |

## DO-NOT-WIRE — explicit list (2026-12-31 re-audit)

These slots are `theme-only` / identity-unverifiable and **must not be
wired beside a specific sentence** (decorative use only, or leave unwired).
Former theme-only slots redrawn to a real repo sentence in the ¶ round
are now `bunkei-scene` in their rows; slots still marked `theme-only`
in their rows (e.g. L1 greeting scenes, L2m1, L5m2, L6m2, L11c2 apples,
L26c1, L30 kaiwa) remain decorative-only under the same rule.

| Slot | Why do-not-wire |
|---|---|
| lesson-07/mondai-2-1.webp (L7m1) | Scissors-naming dialogue only; depiction (Sato writing) does not show it |
| lesson-08/renshuu-c1.webp (L8c1) | Sakura adjective sentence; companion in image unspecified in sentence |
| lesson-10/renshuu-c2.webp (L10c2) | Woman identity unspecified — do not wire as Karina |
| lesson-11/mondai-2-2.webp (L11m2) | 5 envelopes vs postcard-count sentences — count/object mismatch |
| lesson-13/mondai-2-2.webp (L13m2) | Thirst cue only, dialogue partner absent |
| lesson-15/mondai-2-1.webp (L15m1) | Generic office; IMC identity unverifiable visually |
| lesson-01/mondai-2-rei-1.webp | Depicted sentence unverifiable (noted, not guessed) |
| lesson-30/kaiwa.webp | Meeting-preparation scene; does not depict the kaiwa travel-prep dialogue people/scene exactly — wire only as theme, not as kaiwa-match |

Cast portraits and Lesson 1 `renshuu-b-*` portraits marked `theme-only`
are portraits, not sentence scenes; wire as character portraits only.

## QA contact-sheet bloat — prune-before-merge recommendation

**Do NOT delete any QA sheets in this manifest round.** Recommendation
for whoever merges: prune superseded contact-sheet versions before/at
merge, keeping only the latest sheet per batch (older v3–v6 sheets are
review history, not runtime assets). Current `docs/qa/` size per branch
tip (includes ~4.6 MB / 7 files already on `main`):

| Branch | docs/qa files | docs/qa size |
|---|---|---|
| batch0-cast `e6dd6d1` | 8 | 5.4 MB |
| lesson1 `b45e300` | 26 | 9.5 MB |
| n5-b1 `3b4a0a4` | 8 | 8.4 MB |
| n5-b2 `777d8c6` | 8 | 9.0 MB |
| n5-b3 `eda4ec5` | 8 | 9.0 MB |
| n5-b4 `4f5c61f` | 8 | 7.9 MB |
| n5-b5 `95d2df4` | 8 | 7.4 MB |
| n4-b1 `055b0b2` | 8 | 8.4 MB |
| n4-b2 `888e465` | 8 | 8.5 MB |
| n4-b3 `140e52b` | 11 | 17.6 MB |
| n4-b4 `df3e15c` | 12 | 21.5 MB |
| n4-b5 `98aa6d9` | 13 | 30.3 MB |

Merged union will carry every versioned sheet from every branch unless
pruned; the versioned duplicates (not the latest sheet per batch) are
the prune candidates. Sizes measured 2026-12-31 via
`git ls-tree -r -l origin/<branch> docs/qa`.

## Coverage & counts

- Slots covered: **276** (cast 14 + L1 17 + L2–50 × 5 = 245).
- † HIGH-fixed 2026-12-31, **verified 2026-12-31 full-size: 31**
  (cast tawapon, cast maria, L1 renshuu-b-tawapon, L2 kaiwa, L2 mondai-2-1,
  L3 kaiwa, L4 kaiwa, L4 renshuu-c1, L4 mondai-2-2, L5 kaiwa, L6 kaiwa,
  L11 kaiwa, L11 renshuu-c1, L11 renshuu-c2, L19 kaiwa, L22 mondai-2-1,
  L26 renshuu-c1, L26 renshuu-c2, L27 renshuu-c1, L27 renshuu-c2, L28 kaiwa,
  L28 renshuu-c1, L28 renshuu-c2, L29 kaiwa, L29 renshuu-c1, L30 kaiwa,
  L41 kaiwa, L47 kaiwa, L47 renshuu-c1, L47 mondai-2-2, L48 renshuu-c2).
  Cast portraits verified; L4 clocks 6:00/11:00 two hands verified zoomed;
  L11 tables=7 / apples=4 grounding-verified, existing files untouched;
  L48 renshuu-c2 older son leaving for England verified. L3 renshuu-c2
  (not a † slot) also verified 2026-12-31 full-size depicting
  「エレベーターはあそこです」 and reclassified `bunkei-scene`.
- ‡ MED-fixed groups B–G 2026-12-31, **verified 2026-12-31 full-size: 57**
  rows updated (B 12, C 12, D 10, E 7, F 11, G 5) with post-redraw
  depiction + sentence + status. Notes: L28 mondai-2-2 duplicates the
  L28 renshuu-c1 sentence 毎朝ジョギングをしています (habitual jogging in
  both slots); L38/L44 kaiwa headings checked against repo lesson data
  (「花を 育てるのが 好きです」/「部屋を きれいに しましょう」 are the
  correct kaiwa titles — the stale balcony-watering / oversized-sweater-only
  depictions are replaced by the park-walk-forgot-milk and blue-sweater
  mirror scenes).
- **Remaining genuinely unverifiable: 5** — the slots the 2026-12-30 audit
  flagged in N4-B1/B2 at contact-sheet resolution without naming them. No
  † slot remains unverifiable. All other depictions read from the 2026-12-30
  v2 contact sheets; small details (exact counts, clock hands, signage text)
  were not all verifiable at contact-sheet resolution. Re-verify those 5 at
  full resolution before wiring.
- Honest flags carried forward: style-guide cast table was corrected in
  MED group A; L19 kaiwa Maria long-hair look fixed in MED group D
  (verified 2026-12-31 full-size).
- ¶ RE-AUDIT-fixed 2026-12-31, **verified 2026-12-31 full-size: 65 rows**
  updated row-by-row from branch logs (cast 5, Lesson 1 Sato sync 1,
  N5-B1 5, N5-B2/B3 9, N5-B4/B5 13, N4-B1/B2 14, N4-B3/B4 11, N4-B5 8),
  plus 6 explicit DO-NOT-WIRE rows (L7m1/L8c1/L10c2/L11m2/L13m2/L15m1)
  and 3 description-drift corrections (L34 sensei+Watt, L41 cup, L21).
  No slot remains claimed `theme-only` where the ¶ redraw now depicts a
  real repo sentence.
- Reminder: `theme-only` / DO-NOT-WIRE slots must not be wired beside a
  specific sentence, and no slot may be wired by filename alone (see
  warning at top).
