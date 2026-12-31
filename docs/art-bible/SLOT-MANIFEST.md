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
  altitude marker, no numbers). Remaining noted, not in LOW scope:
  L7 kaiwa and L16 kaiwa Maria still curly-auburn lookalike.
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
| cast/sato.webp § | Sato redrawn reading 29: mature office worker, black bob, navy blazer | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/yamada.webp ‡§ | Yamada redrawn in clean cel: grey suit, rectangular glasses, blank ID badge (honest flag: reads slightly younger than 38, mid-30s) | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/santos.webp | Santos portrait, moustache, navy suit | サントスさんは 学生じゃ ありません。 | bunkei-scene |
| cast/karina.webp § | Karina redrawn 24 with clear student cue: backpack strap + plain notebook, casual cardigan/tee, scaled to uniform head scale/framing | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/watt.webp ‡§ | Watt redrawn reading ~45 in clean cel: light grey streaks only, no deep wrinkles, round glasses, beige tweed (distinct from Miller) | ワットさんは さくら大学の 先生です。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/gupta.webp ‡§ | Gupta redrawn in clean cel: 42yo, grey temples, stubble, scaled to uniform head scale/framing (honest flag: cel flatter than soft-gradient portraits) | グプタさんは 会社員ですか。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/tawapon.webp † | Tawapon redrawn: 19-year-old Thai student (was adult doctor in white coat) | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/schmidt.webp | Schmidt portrait, grey hair + moustache, navy suit | — | theme-only |
| cast/maria.webp †§ | Maria 37yo long hair, zoomed out slightly for uniform head scale/framing (LOW framing only) | マリアさんは 髪が 長いです。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/kimura.webp § | Kimura redrawn reading 29 (honest flag: reads late-20s), ponytail, green blazer | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/watanabe.webp § | Watanabe portrait, dark suit, green tie, zoomed in (crop) for uniform head scale/framing | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/boy.webp ‡§ | Boy Kid redrawn in clean cel: age ~6, round cheeks, blue star T-shirt, scaled to uniform head scale/framing | あそこに 男の子が います。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/girl.webp § | Girl Kid redrawn ~7 (round cheeks, pink clip/cardigan), framed farther back, scaled to uniform head scale/framing | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |

> **Cast canon:** style-guide cast table corrected in MED group A
> (Tawapon 19yo Thai student, no lab coat; Maria 37yo long hair; Gupta 42,
> Watt 45, Yamada 38, Boy/Girl Kid 5–8). L19 kaiwa Maria was redrawn in
> MED group D with the new long-hair cast look (37yo, hair to waist),
> verified 2026-12-31 full-size. LOW round (§): Sato 29, Karina 24
> student cue, Kimura 29 (reads late-20s), Girl Kid ~7, uniform framing
> (Maria out / Watanabe in), Watt ~45 + Gupta/Yamada/Boy clean cel;
> honest flags: Gupta cel flatter, Yamada reads mid-30s not 38.

## Lesson 1 — `public/images/lessons/lesson-01/` (actual filenames)

Kaiwa: 「初めまして」 Sato / Yamada / Miller, IMC reception introduction.

| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-01/kaiwa.webp | Yamada introduces Miller to Sato in office | kaiwa「初めまして」 | kaiwa-match |
| lesson-01/renshuu-b-miller.webp | Miller portrait (same as cast) | わたしは マイク・ミラーです。 | bunkei-scene |
| lesson-01/renshuu-b-sato.webp § | Sato portrait synced exact from cast: reads 29 | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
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
| lesson-02/renshuu-c1.webp ‡ | これ/それ/あれ contrast: near spiral notebook (Sato foreground), middle schedule book (Miller), far thick red dictionary on back desk | これは 辞書です。／それは 辞書です。／あれは 辞書です。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-02/renshuu-c2.webp ‡ | Umbrella ownership claims: Sato holds umbrella, Miller palm-up 'not mine', Yamada claims it as his | この 傘は ミラーさんのですか。／いいえ、わたしのです。 (練習C3) | dialogue-scene, verified 2026-12-31 full-size |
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
| lesson-04/mondai-2-2.webp † | Miller asleep at night, clock clearly 11:00 (two hands, verified zoomed) | — | theme-only, verified 2026-12-31 full-size |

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
| lesson-06/kaiwa.webp † | Hanami picnic invitation, Osaka Castle with cherry blossoms | kaiwa「いっしょに 行きませんか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-06/renshuu-c1.webp ‡ | Miller's breakfast tray with toast (bread) + fried egg only; Sato asks him about it, no coffee | ミラーさんは けさ パンと 卵を 食べました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-06/renshuu-c2.webp ‡ | Miller buys a newspaper at station platform kiosk, coin handover, train behind | わたしは 駅で 新聞を 買います。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-06/mondai-2-1.webp ‡ | Tennis invitation at station entrance (racket+ball, racket bag, not playing), station clock exactly 11:00 | あした いっしょに テニスを しませんか。／11時に 駅で 会いましょう。 (練習C3) | dialogue-scene, verified 2026-12-31 full-size |
| lesson-06/mondai-2-2.webp § | Sato + Miller in cinema auditorium, red seat rows, projector beam, popcorn, wordless screen, no text | — | theme-only, verified 2026-12-31 full-size |

## Lessons 7–11 (N5-B2)

### L7 kaiwa「いらっしゃい」 Yamada couple / Santos couple visit
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-07/kaiwa.webp ‡ | Inside Yamada home: Tomoko serving coffee, Maria admiring the spoon; no gift-bag doorway arrival | kaiwa「いらっしゃい」この スプーン、すてきですね。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-07/renshuu-c1.webp | Miller gives bouquet to Kimura in office | わたしは 木村さんに 花を あげます。 | bunkei-scene |
| lesson-07/renshuu-c2.webp | Karina hands chocolate box to Sato (giving direction) | わたしは カリナさんに チョコレートを もらいました。 | bunkei-scene |
| lesson-07/mondai-2-1.webp | Sato writes at desk with papers | わたしは もう メールを 送りました。 | theme-only |
| lesson-07/mondai-2-2.webp | Miller works on laptop at desk | わたしは パソコンで 映画を 見ます。 | theme-only |

### L8 kaiwa「そろそろ 失礼します」 Santos couple leave Yamada home
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-08/kaiwa.webp § | Yamada Ichiro + wife Tomoko waving in doorway, Santos + Maria (37yo long dark-brown hair) bowing goodbye at dusk, exactly 4 adults | kaiwa「そろそろ 失礼します」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-08/renshuu-c1.webp | Sato + Miller look up at cherry blossoms | 桜は きれいです。 | bunkei-scene |
| lesson-08/renshuu-c2.webp | Karina looks at Mt Fuji across a lake | 富士山は 高いです。 | bunkei-scene |
| lesson-08/mondai-2-1.webp | Miller in crowded lively shopping street | — | theme-only |
| lesson-08/mondai-2-2.webp § | Sato clearly adult office outfit (navy blazer/pencil skirt/heels/handbag) walking quiet old street, parked bicycle | — | theme-only, verified 2026-12-31 full-size |

### L9 kaiwa「残念ですが」 Miller phones Kimura, concert invitation
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-09/kaiwa.webp ‡ | Evening phone call at home: Kimura apologetically declines concert invitation (coat/bag ready, prior plan with friend); no tickets/daytime office | kaiwa「残念ですが」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-09/renshuu-c1.webp | Sato eats Italian pasta/pizza at restaurant | わたしは イタリア料理が 好きです。 | bunkei-scene |
| lesson-09/renshuu-c2.webp | Karina writes in notebook at desk | わたしは 日本語が 少し わかります。 | theme-only |
| lesson-09/mondai-2-1.webp ‡ | Karina painting skillfully at easel (replaces grand-piano scene) | カリナさんは 絵が 上手です。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-09/mondai-2-2.webp ‡ | Father hurrying home early (briefcase, dusk street) for his son's birthday, cake waiting at home | きょうは 息子の 誕生日ですから、早く 帰ります。 | bunkei-scene, verified 2026-12-31 full-size |

### L10 kaiwa「ナンプラー、ありますか」 Miller / Asia store
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-10/kaiwa.webp ‡ | Two-moment Asia Store scene: Miller asks where Asia Store is (woman points to white building) + clerk points to nam pla bottles on the BOTTOM shelf | kaiwa「ナンプラー、ありますか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-10/renshuu-c1.webp | Sato points at police box (koban) with officer | あそこに 交番が あります。 | bunkei-scene |
| lesson-10/renshuu-c2.webp | Boy with dog in park, Karina watching | あそこに 男の子が います。 | bunkei-scene |
| lesson-10/mondai-2-1.webp ‡ | Framed photo ON the table, cat UNDER the chair | 机の 上に 写真が あります。／椅子の 下に 猫が います。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-10/mondai-2-2.webp ‡ | Post office (red 〒, post box, scooter) directly beside bank (columns, ATM, coin emblem), no text | 郵便局は 銀行の 隣に あります。 | bunkei-scene, verified 2026-12-31 full-size |

### L11 kaiwa「これ、お願いします」 Wang posts parcel to Australia
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-11/kaiwa.webp † | Wang at post office sending parcel to Australia (was Miller) | kaiwa「これ、お願いします」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-11/renshuu-c1.webp † | Classroom with exactly 7 tables (grounding-verified count; existing file untouched) | 会議室に テーブルが ７つ あります。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-11/renshuu-c2.webp † | Market stall, exactly 4 apples (grounding-verified count; existing file untouched) | — | theme-only, verified 2026-12-31 full-size |
| lesson-11/mondai-2-1.webp | Miller, Sato, Karina with two dogs in park | — | theme-only |
| lesson-11/mondai-2-2.webp | Sato counts/lays out papers at desk | — | theme-only |

## Lessons 12–16 (N5-B3)

### L12 kaiwa「祇園祭は どうでしたか」 Miller returns from Kyoto
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-12/kaiwa.webp § | Bright summer: Miller in summer shirt with suitcase giving Kyoto souvenir and showing phone photo of Gion Festival float/crowd to building manager | kaiwa「祇園祭は どうでしたか」写真を たくさん 撮りました。これです。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-12/renshuu-c1.webp | Sato walks in rain with clear umbrella | きのうは 雨でした。 | bunkei-scene |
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
| lesson-13/mondai-2-2.webp | Man after exercise reaches for water bottle in park | — | theme-only |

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
| lesson-15/mondai-2-1.webp | Miller works on laptop in office | わたしは 日本の 会社に 勤めて います。 | bunkei-scene |
| lesson-15/mondai-2-2.webp ‡ | Kimura family dinner, exactly 3 people: Kimura + father (bank employee, suit/tie) + mother (glasses, textbooks behind) | 3人です。父は 銀行員です。母は 高校で 英語を 教えて います。 | kaiwa-scene, verified 2026-12-31 full-size |

### L16 kaiwa「使い方を 教えて ください」 Maria at bank ATM
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-16/kaiwa.webp | Maria asks bank staff how to use ATM | kaiwa「使い方を 教えて ください」 | kaiwa-match |
| lesson-16/renshuu-c1.webp § | Clear morning sequence: wake, wash face at sink (no food/tray at sink), breakfast at table | 朝 起きて、顔を 洗って、ご飯を 食べます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-16/renshuu-c2.webp | Miller + Kimura walk evening street after concert | コンサートが 終わってから、レストランで 食事しました。 | bunkei-scene |
| lesson-16/mondai-2-1.webp § | Osaka canal takoyaki stall, steam, lively crowd eating/laughing, lanterns blank | 大阪は 食べ物が 美味しくて、にぎやかです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-16/mondai-2-2.webp | Karina jogs on riverside path | — | theme-only |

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
| lesson-18/renshuu-c2.webp | Karina skis down snowy slope | — | theme-only |
| lesson-18/mondai-2-1.webp § | Maria 37yo waist-length dark-brown hair listening to music (old curly-auburn lookalike gone) | わたしの 趣味は 音楽を 聞く ことです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-18/mondai-2-2.webp § | Adult man washing hands before set meal (not boy) | ご飯を 食べる まえに、手を 洗います。 | bunkei-scene, verified 2026-12-31 full-size |

### L19 kaiwa「ダイエットは あしたから します」 party, Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-19/kaiwa.webp †‡§ | Exactly two women, no salad plate/no background guests/no food platters; Matsumoto offers ICE CREAM sundae, Maria (long hair) hand-up wavering + hand on waist = diet premise | kaiwa「ダイエットは あしたから します」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-19/renshuu-c1.webp | Sato + Miller watch sumo in arena | 相撲を 見た ことが あります。 | bunkei-scene |
| lesson-19/renshuu-c2.webp | Gupta hikes with Mt Fuji behind | — | theme-only |
| lesson-19/mondai-2-1.webp ‡ | Cafe summer-vacation planning, wistful at horse brochure photo + fishing photo + blank calendar; nobody riding (want, not done) | 夏休みは 馬に 乗ったり、釣りを したり したいです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-19/mondai-2-2.webp | Man + woman play tennis | 休みの 日は テニスを したり、散歩に 行ったり します。 | bunkei-scene |

### L20 kaiwa「いっしょに 行かない？」 Kobayashi + Tawapon, casual speech
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-20/kaiwa.webp § | Summer cafe Fuji-climb planning: Fuji photo, blank map, blank calendar one day circled red, hiking backpack/boots, Tawapon 19yo Thai student no glasses | kaiwa「いっしょに 行かない？」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-20/renshuu-c1.webp § | Sukiyaki pot steaming at Tanaka house, host Mrs Tanaka offers rice to long-hair Maria | ご飯、食べる？ | bunkei-scene, verified 2026-12-31 full-size |
| lesson-20/renshuu-c2.webp § | Evening izakaya (lanterns, blank menu boards, jackets off), Yamada offers beer mug to Santos | ビール、飲む？……うん、飲む | bunkei-scene, verified 2026-12-31 full-size |
| lesson-20/mondai-2-1.webp ‡ | Two adult colleagues caught in heavy rain, no umbrellas | あっ、雨！傘、持ってる？／ううん。 (問題2-1) | dialogue-scene, verified 2026-12-31 full-size |
| lesson-20/mondai-2-2.webp § | Indoor office, wall clock exactly 5:30 (dots only), no station/train | 今何時？……5時半 | bunkei-scene, verified 2026-12-31 full-size |

### L21 kaiwa「わたしも そう 思います」 Matsumoto + Santos
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-21/kaiwa.webp ‡ | Izakaya beer, wall clock ~8:35, Santos checking watch/coat ready to leave before tonight's 10pm match; TV OFF dark, no live match | kaiwa「わたしも そう 思います」 | kaiwa-match, verified 2026-12-31 full-size |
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
| lesson-22/mondai-2-1.webp † | Sato tries on red sweater before mirror in clothing shop (was red hat) | — | theme-only, verified 2026-12-31 full-size |
| lesson-22/mondai-2-2.webp ‡ | Apartment viewing in tatami washitsu (和室): agent opens fusuma revealing oshiire (押し入れ) with stacked futons, Wang looking in | ダイニングキッチンと 和室ですね。押し入れです。布団を 入れる 所ですよ。 | kaiwa-scene, verified 2026-12-31 full-size |

### L23 kaiwa「どうやって 行きますか」 Karina / library staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-23/kaiwa.webp ‡ | Karina phones the library from a bus stop outside station entrance (blank sign), notebook in hand, bus approaching, tiny distant white building across park trees; not already at library | kaiwa「どうやって 行きますか」本田駅から 12番の バスに 乗って、図書館前で 降りて ください。図書館は 公園の 中の 白い 建物です。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-23/renshuu-c1.webp | Karina borrows book at library counter with card | 図書館で 本を 借りる とき、カードが 要ります。 | bunkei-scene |
| lesson-23/renshuu-c2.webp | Sato presses vending-machine button, coins/change | この ボタンを 押すと、お釣りが出ます。 | bunkei-scene |
| lesson-23/mondai-2-1.webp | Miller sits ill on bed holding head, medicine nearby | — | theme-only |
| lesson-23/mondai-2-2.webp | Sato points directions at street crossing | あの 交差点を 右へ 曲がると、市役所が あります。 | bunkei-scene |

### L24 kaiwa「手伝いに 行きましょうか」 Karina helps Wang move
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-24/kaiwa.webp ‡ | PLANNING Sunday move at cafe table: Karina + Wang + Yamada (car keys) + Miller, blank calendar one day circled red, wrapped bento; no moving boxes/truck | kaiwa「手伝いに 行きましょうか」ワンさん、日曜日 引っ越しですね。手伝いに 行きましょうか。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-24/renshuu-c1.webp § | Sato is the giver handing bouquet to a back-view neutral recipient (face/identity unspecified, not Miller; giving direction fixed) | 佐藤さんは わたしに 花を くれました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-24/renshuu-c2.webp | Karina lends umbrella to Kimura in rain | わたしは 木村さんに 傘を 貸して あげました。 | bunkei-scene |
| lesson-24/mondai-2-1.webp | Miller teaches Karina calligraphy/kanji | わたしは ミラーさんに 漢字を 教えて もらいました。 | bunkei-scene |
| lesson-24/mondai-2-2.webp | Yamada drives young man, station visible | 山田さんは わたしを 駅まで 送って くれました。 | bunkei-scene |

### L25 kaiwa「いろいろ お世話に なりました」 farewell party
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-25/kaiwa.webp | Kimura, Miller, Sato, Santos toast at farewell dinner | kaiwa「いろいろ お世話に なりました」 | kaiwa-match |
| lesson-25/renshuu-c1.webp | Karina stays home reading by rainy window | 雨が 降ったら、出かけません。 | bunkei-scene |
| lesson-25/renshuu-c2.webp § | Adult working woman in long trench coat + trousers + ankle boots walking in rain under clear umbrella (no school skirt/uniform) | 雨が 降っても、出かけます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-25/mondai-2-1.webp | Miller daydreams world travel (globe thought bubble) | もし １億円 あったら、世界旅行を したいです。 | bunkei-scene |
| lesson-25/mondai-2-2.webp | Sato considers laptop in electronics shop | — | theme-only |

## Lessons 26–30 (N4-B1)

### L26 kaiwa「ゴミは どこに 出したら いいですか」 Miller / building manager
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-26/kaiwa.webp | Miller with garbage bag asks manager by sorted bins | kaiwa「ゴミは どこに 出したら いいですか」 | kaiwa-match |
| lesson-26/renshuu-c1.webp † | Medicine scene (c1/c2 swap corrected; was train-platform apology) | — | theme-only, verified 2026-12-31 full-size |
| lesson-26/renshuu-c2.webp † | Train to Tokyo scene (c1/c2 swap corrected; was doctor visit) | — | theme-only, verified 2026-12-31 full-size |
| lesson-26/mondai-2-1.webp | Sato + Miller under awning in rain, looking lost | 道が分からないんです。 | bunkei-scene |
| lesson-26/mondai-2-2.webp | Santos shows empty wallet at cafe counter | 実はお金がないんですが…。 | bunkei-scene |

### L27 kaiwa「ペットも 飼えますか」 Hayashi / real-estate staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-27/kaiwa.webp ‡ | Hayashi with real-estate staff, caged small bird only on desk (the one pet allowed), dog/cat prohibition cards | kaiwa「ペットも 飼えますか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-27/renshuu-c1.webp † | Mt Fuji visible from here (was swimming pool) | ここから山が見えます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-27/renshuu-c2.webp † | Wine/beer drinking-ability scene (was Maria at piano) | — | theme-only, verified 2026-12-31 full-size |
| lesson-27/mondai-2-1.webp | Santos talks animatedly with Sato in office | 私は日本語が話せます。 | theme-only |
| lesson-27/mondai-2-2.webp | Kimura rides horse in field | — | theme-only |

### L28 kaiwa「どうして この 店が 好きなんですか」 Yamada + Miller cafe
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-28/kaiwa.webp † | Miller studies at cafe with music (was Sato alone cooking) | kaiwa「どうして この 店が 好きなんですか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-28/renshuu-c1.webp † | Morning run/jogging (was eating while watching TV) | 毎朝ジョギングをしています。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-28/renshuu-c2.webp † | Serious, kind man portrait scene (was headphones study) | 彼はまじめだし、優しいし、いい人です。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-28/mondai-2-1.webp | Santos walks street talking on phone | — | theme-only |
| lesson-28/mondai-2-2.webp ‡ | Miller jogging at sunrise with daily-habit check calendar (habitual, not one-off); note duplicate sentence with L28 renshuu-c1 morning-run slot | 毎朝 ジョギングを しています。 | bunkei-scene, verified 2026-12-31 full-size |

### L29 kaiwa「かばんを 忘れて しまいました」 Santos / station staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-29/kaiwa.webp †§ | Santos reports forgotten black bag to station staff; tiny smiley mark on desk sign removed by inpainting, sign now completely blank, rest unchanged | kaiwa「かばんを 忘れて しまいました」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-29/renshuu-c1.webp † | Door left open (was Sato pointing at classroom window) | 窓が開いています。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-29/renshuu-c2.webp | Man leaves office corridor at night, lights on | 電気がついています。 | theme-only |
| lesson-29/mondai-2-1.webp ‡ | Empty classroom, cracked/broken open window, curtain blowing, papers scattered (resulting state) | 窓が 割れて います。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-29/mondai-2-2.webp ‡ | Woman stretching relieved at desk in evening beside finished homework stack (all done) | 宿題を 全部 やって しまいました。 | bunkei-scene, verified 2026-12-31 full-size |

### L30 kaiwa「旅行の 準備を して おきます」 Sato / Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-30/kaiwa.webp † | Meeting preparation scene (was party decoration) | kaiwa「旅行の 準備を して おきます」 | theme-only, verified 2026-12-31 full-size |
| lesson-30/renshuu-c1.webp | Santos packs suitcase at night | 旅行の前に、切符を買っておきます。 | theme-only |
| lesson-30/renshuu-c2.webp | Maria buys ticket at station counter | 旅行の前に、切符を買っておきます。 | bunkei-scene |
| lesson-30/mondai-2-1.webp | Karina packs laptop into bag at desk | — | theme-only |
| lesson-30/mondai-2-2.webp | Yamada phones at restaurant table, waiter setting places | — | theme-only |

## Lessons 31–35 (N4-B2)

### L31 kaiwa「将来の 夢と 予定」 Kobayashi + Tawapon
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-31/kaiwa.webp | Kobayashi + Tawapon talk future plans at cafe | kaiwa「将来の 夢と 予定」 | kaiwa-match |
| lesson-31/renshuu-c1.webp | Sato with popcorn + Miller at cinema lobby | 明日、映画を観よう。 | bunkei-scene |
| lesson-31/renshuu-c2.webp | Karina + Maria study together at library table | 一緒に勉強しよう。 | bunkei-scene |
| lesson-31/mondai-2-1.webp | Yamada plans beach trip, swim ring on desk | 週末は海へ行こうと思っています。 | bunkei-scene |
| lesson-31/mondai-2-2.webp § | Santos tipping open plain cigarette pack over bin, cigarettes clearly falling into bin + pack/cigarettes inside bin; honest limit: intention/tomorrow (つもり／明日から) cannot be pictured directly, quitting action only, no calendar/clock faked | 明日からはたばこを吸わないつもりです。 | bunkei-scene, verified 2026-12-31 full-size (modality/time unverifiable in image) |

### L32 kaiwa「病院へ 行った ほうが いいですよ」 Miller ill / Sato
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-32/kaiwa.webp | Miller ill at office desk, Sato advises him | kaiwa「病院へ 行った ほうが いいですよ」 | kaiwa-match |
| lesson-32/renshuu-c1.webp | Sato + Miller share large vegetable salad | もっと野菜を食べたほうがいいですよ。 | bunkei-scene |
| lesson-32/renshuu-c2.webp | Karina yawns tired in bed at night | 疲れているなら、今日は早く寝たほうがいいですよ。 | bunkei-scene |
| lesson-32/mondai-2-1.webp | Maria with umbrella watches storm clouds | 明日は雨が降るでしょう。 | bunkei-scene |
| lesson-32/mondai-2-2.webp | Gupta runs through station under clock | 約束の時間に間に合わないかもしれません。 | bunkei-scene |

### L33 kaiwa「この マークは どういう 意味ですか」 Maria + Tanaka
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-33/kaiwa.webp ‡ | Maria pointing at 立入禁止 sign with no-car/no-bicycle marks below, Tanaka explaining; sign text correct | kaiwa「この マークは どういう 意味ですか」立入禁止 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-33/renshuu-c1.webp ‡ | Karina filling kettle at kitchen sink, water-shutoff notice poster + circled calendar day behind (tomorrow, hearsay framing) | あした、寮の 水が 止まるらしいです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-33/renshuu-c2.webp | Strict teacher lectures classroom | 新しい先生は、とても厳しいらしいです。 | theme-only |
| lesson-33/mondai-2-1.webp | Sato waits on platform checking watch | 電車が遅れているので、10分ぐらい遅れるかもしれません。 | bunkei-scene |
| lesson-33/mondai-2-2.webp | Delivery man hands parcel to Kimura at door | 荷物はおととい送りましたから、きょう着くはずです。 | bunkei-scene |

### L34 kaiwa「私が する とおりに、やって ください」 teacher + Watt, origami
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-34/kaiwa.webp | Watt teaches Kimura origami crane at desk | kaiwa「私が する とおりに、やって ください」 | kaiwa-match |
| lesson-34/renshuu-c1.webp | Miller assembles wooden furniture following manual | 説明書のとおりに、組み立ててください。 | bunkei-scene |
| lesson-34/renshuu-c2.webp | Karina brushes teeth before bathroom mirror | ご飯を食べたあとで、歯を磨きます。 | bunkei-scene |
| lesson-34/mondai-2-1.webp | Sato dips sushi in soy sauce | 醤油を付けて食べます。 | bunkei-scene |
| lesson-34/mondai-2-2.webp § | Yamada holding black coffee, free hand palm-out declining small offered sugar bowl at frame edge, large sugar jar removed | 砂糖を入れないで、コーヒーを飲みます。 | bunkei-scene, verified 2026-12-31 full-size |

### L35 kaiwa「温泉なら、箱根が いいですよ」 Miller + Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-35/kaiwa.webp ‡ | Before the trip: Miller seated with suitcase, Yamada recommending onsen, onsen symbol on laptop + map on desk (advice, not already at onsen) | kaiwa「温泉なら、箱根が いいですよ」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-35/renshuu-c1.webp | Santos shows passport at airport check-in | パスポートを見せれば、飛行機に乗れます。 | bunkei-scene |
| lesson-35/renshuu-c2.webp | Karina + Maria chat over coffee at cafe | たくさん話せば上手になります。 | theme-only |
| lesson-35/mondai-2-1.webp | Sato + Kimura hanami picnic under sakura | ひまなら、花見に行きます。 | bunkei-scene |
| lesson-35/mondai-2-2.webp § | Gupta + Schmidt with realistic serving-size chili crab (platter only slightly larger than side plates), Merlion + Singapore skyline through window, no text; honest limit: conditional なら cannot be pictured directly, Singapore/chili-crab recommendation scene only | シンガポールなら、チリクラブがいいですよ。 | bunkei-scene, verified 2026-12-31 full-size (conditional unverifiable in image) |

## Lessons 36–40 (N4-B3)

### L36 kaiwa「毎日 運動する ように して います」 Sato + Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-36/kaiwa.webp ‡ | Maria (long hair, exercise clothes) stretches/exercises in park while Sato stands with newspaper, not exercising | kaiwa「毎日 運動する ように して います」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-36/renshuu-c1.webp | Woman swims freestyle in indoor pool | 早く泳げるように、毎日練習しています。 | bunkei-scene |
| lesson-36/renshuu-c2.webp | Miller writes memo/note at desk | 忘れないように、メモを書いてください。 | bunkei-scene |
| lesson-36/mondai-2-1.webp | Santos eats large vegetable salad | このごろ野菜を食べるようになりました。 | bunkei-scene |
| lesson-36/mondai-2-2.webp § | Refuser large foreground holding green-tea cup, palm refusal to offered beer mug, coworkers drinking beer smaller in background | 前はよくお酒を飲みましたが、今は飲まなくなりました。 | theme-only, verified 2026-12-31 full-size |

### L37 kaiwa「弟に パソコンを こわされました」 Tanaka + Miller
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-37/kaiwa.webp ‡ | Miller dismayed at spiderweb-cracked laptop, younger brother present bowing apologetic (passive cause readable) | kaiwa「弟に パソコンを こわされました」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-37/renshuu-c1.webp | Watt praises Karina in classroom holding paper | 私は先生にほめられました。 | bunkei-scene |
| lesson-37/renshuu-c2.webp | Dog wakes Miller in bed in morning | 朝早く犬に起こされました。 | bunkei-scene |
| lesson-37/mondai-2-1.webp § | Sato shocked holding empty open bag, thief running in mid-ground clutching a visible brown bifold wallet | 私は泥棒に財布を盗まれました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-37/mondai-2-2.webp ‡ | Crowded train: foot stepped on, brown shoe on top of victim's black shoe flat on floor, correct contact | 電車で 足を 踏まれました。 | bunkei-scene, verified 2026-12-31 full-size |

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
| lesson-39/mondai-2-2.webp | Gupta arrives late at office, Yamada gestures | — | theme-only |

### L40 kaiwa「忘年会に 出席するかどうか」 Miller + Sato
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-40/kaiwa.webp ‡ | Miller + Sato ONLY in restaurant discussing party venue/long table; no Yamada, no decorations | kaiwa「忘年会に 出席するかどうか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-40/renshuu-c1.webp | Karina opens cardboard box at home | 箱の中に何があるか、調べてください。 | bunkei-scene |
| lesson-40/renshuu-c2.webp | Miller tries clothes before mirror | その話は本当かどうか、わかりません。 | theme-only |
| lesson-40/mondai-2-1.webp § | Huge snow peak with tiny climbers on the high ridge and blank altitude marker post in foreground (no numbers); honest limit: height number not shown/unverifiable in image | この山の高さは3,000メートルです。 | bunkei-scene, verified 2026-12-31 full-size (height number unverifiable in image) |
| lesson-40/mondai-2-2.webp | Kimura checks documents with magnifying glass | 間違いがないかどうか、調べてください。 | bunkei-scene |

## Lessons 41–45 (N4-B4)

### L41 kaiwa「課長に お土産を いただきました」 Miller + Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-41/kaiwa.webp † | Miller receives a cup from the section chief (kacho) (was Yamada gift box) | kaiwa「課長に お土産を いただきました」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-41/renshuu-c1.webp | Sato waters balcony flowers | 私は花に水をやります。 | bunkei-scene |
| lesson-41/renshuu-c2.webp | Miller gives wallet to young boy | 私は弟に財布をやります。 | bunkei-scene |
| lesson-41/mondai-2-1.webp | Schmidt (president) presents watch to Miller | 私は社長に時計をいただきました。 | bunkei-scene |
| lesson-41/mondai-2-2.webp | Watt gives ballpoint pen to Karina in classroom | 先生は私にボールペンをくださいました。 | bunkei-scene |

### L42 kaiwa「自分の 店を 持つ ために」 Miller + Tawapon
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-42/kaiwa.webp ‡ | Tawapon as 19yo Thai student (teal hoodie, backpack, no lab coat/glasses) holding coin savings jar, gesturing at clear shop storefront with awning/display window, Miller listening | kaiwa「自分の 店を 持つ ために」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-42/renshuu-c1.webp | Maria saves coins in glass jar | 自分の店を持つために、貯金しています。 | bunkei-scene |
| lesson-42/renshuu-c2.webp | Sato cuts/arranges flowers with scissors | このはさみは花を切るのに使います。 | bunkei-scene |
| lesson-42/mondai-2-1.webp § | Gupta on station platform holding a very large spacious navy travel duffel (folded sweater/pouch visible inside, train behind) | このかばんは大きくて、旅行に便利です。 | theme-only, verified 2026-12-31 full-size |
| lesson-42/mondai-2-2.webp | Couple study house floor plans with model house | 家族のために、家を建てます。 | bunkei-scene |

### L43 kaiwa「今にも 雨が 降りそうです」 Kimura + Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-43/kaiwa.webp ‡ | Storm clouds: Maria (long hair) bringing in laundry basket + clothesline shirt, closed umbrella in hand, Kimura pointing at sky holding milk carton (laundry+umbrella+milk all read) | kaiwa「今にも 雨が 降りそうです」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-43/renshuu-c1.webp | Karina about to eat strawberry cake at cafe | この料理はおいしそうです。 | bunkei-scene |
| lesson-43/renshuu-c2.webp | Maria holds near-empty shampoo bottle in bathroom | シャンプーがなくなりそうです。 | bunkei-scene |
| lesson-43/mondai-2-1.webp | Santos presses on sturdy wooden table | この机は丈夫そうです。 | bunkei-scene |
| lesson-43/mondai-2-2.webp § | Maria leaves supermarket carrying ONLY one plain milk carton, no bag/other groceries | スーパーでミルクを買ってきます。 | bunkei-scene, verified 2026-12-31 full-size |

### L44 kaiwa「部屋を きれいに しましょう」 Maria / shop staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-44/kaiwa.webp ‡ | Maria in too-big cream sweater tugging baggy sleeve, framed mirror with glare showing only her reflection (one Maria), clerk offering folded BLUE sweater | kaiwa「部屋を きれいに しましょう」すみません、この セーターは 少し 大きすぎます。青いのに します。 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-44/renshuu-c1.webp | Miller hungover at table with beer bottles | きのうの晩お酒を飲みすぎました。 | bunkei-scene |
| lesson-44/renshuu-c2.webp § | Sato holds one clearly visible white pill between fingers near her mouth, water glass in other hand, blank bottle + blister pack on table | この薬は飲みやすいです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-44/mondai-2-1.webp | Woman gets hair cut short at salon | 髪を短くします。 | bunkei-scene |
| lesson-44/mondai-2-2.webp | Maria vacuums living room | 部屋をきれいにします。 | bunkei-scene |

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
| lesson-46/renshuu-c1.webp | Karina leaving home through front door | 今、出るところです。 | bunkei-scene |
| lesson-46/renshuu-c2.webp | Yamada writing report at desk with laptop | 今、レポートを書いているところです。 | bunkei-scene |
| lesson-46/mondai-2-1.webp | Train just arrived at platform, passengers boarding | たった今、電車が着いたところです。 | bunkei-scene |
| lesson-46/mondai-2-2.webp ‡ | Yamada + Yamamoto newlywed couple AT HOME on sofa in casual clothes, tea mugs, both gold wedding rings visible (one each), blank wall calendar flipped pages + green summer leaves + moving-in box = married 3 months ago; no wedding dress/veil/bouquet/ceremony | 山田さんと 山本さんは 3ヶ月前に 結婚したばかりです。 | bunkei-scene, verified 2026-12-31 full-size |

### L47 kaiwa「天気予報に よると」 Yamamoto + Yamada (hearsay)
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-47/kaiwa.webp † | Hearsay framing: cold weather forecast discussed indoors (was storm happening outside window) | 天気予報によると、あしたは寒くなるそうです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-47/renshuu-c1.webp † | Bali shown as a photo being shown/discussed, not being there | バリ島はとてもきれいだそうです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-47/renshuu-c2.webp | Maria sick in bed with tissues | せきも出るし、頭も痛い。どうもかぜをひいたようだ。 | bunkei-scene |
| lesson-47/mondai-2-1.webp | Crowd gathers on street, police car/ambulance in distance | 人が大勢集まっていますね。事故のようです。 | bunkei-scene |
| lesson-47/mondai-2-2.webp † | Clara as a child in France, hearsay/photo framing (was adult at Paris cafe) | クララさんは子どものとき、フランスに住んでいたそうです。 | bunkei-scene, verified 2026-12-31 full-size |

### L48 kaiwa「早退させて いただけませんか」 Kimura / bucho
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-48/kaiwa.webp § | Kimura bowing to bucho asking early leave, wall clock corrected to exactly 4:00 (minute hand at 12, hour hand toward 4; was 12:20) | kaiwa「早退させて いただけませんか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-48/renshuu-c1.webp | Mother watches daughter play freely with ball in park | 私は娘を自由に遊ばせました。 | bunkei-scene |
| lesson-48/renshuu-c2.webp † | Parents see older son off at airport, older son leaving for England (verified) | 息子をイギリスへ留学させます。 | bunkei-scene, verified 2026-12-31 full-size |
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
| lesson-50/kaiwa.webp ‡ | Miller (blond, tan suit, burgundy tie, suitcase beside him) bowing deeply in grateful farewell to bucho ONLY, exactly two people; no party crowd/bouquet/gifts/applause | kaiwa「心から 感謝いたします」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-50/renshuu-c1.webp § | Miller pointing at schedule board (calendar/grid with soft colored blocks, NO readable text/letters/numbers), explaining to Sato + bucho | きょうの予定をご説明します。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-50/renshuu-c2.webp ‡ | Vietnamese woman in teal ao dai bowing humbly in arrival greeting to Sato, conical hat souvenir on suitcase, framed Ha Long Bay photo on wall | ベトナムから 参りました。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-50/mondai-2-1.webp ‡ | Older guest bent/struggling gripping large bulging heavy brown bag with both hands, Sato leaning in both hands reaching helpfully to carry it; no refusing gesture | 重そうですね。お持ちしましょうか。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-50/mondai-2-2.webp § | Guest (grey suit, briefcase, face visible) at reception, Sato bowing/welcoming him with open-hand gesture; telephone on table beside staircase retained | 電話は階段の横にございます。 | bunkei-scene, verified 2026-12-31 full-size |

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
- Reminder: `theme-only` slots must not be wired beside a specific sentence,
  and no slot may be wired by filename alone (see warning at top).
