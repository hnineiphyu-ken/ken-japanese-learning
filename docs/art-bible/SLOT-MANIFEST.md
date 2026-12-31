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
  the post-redraw scene from MED group A (cast Gupta/Watt/Yamada/Boy;
  Lesson 1 renshuu-c2/c3, mondai-2-3, renshuu-b-gupta), each viewed
  full-size against its target scene before claiming.
- **Status key:**
  - `kaiwa-match` — depicts the lesson 会話 (kaiwa) scene/people.
  - `bunkei-scene` — depicts (approximately) the cited bunkei/reibun sentence;
    safe to wire beside that sentence, **not** beside the 練習C/問題2 item its
    filename suggests.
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
| cast/sato.webp | Sato portrait, black bob, navy suit | — | theme-only |
| cast/yamada.webp ‡ | Yamada redrawn: 38yo mature, rectangular glasses, grey suit, blank ID badge (distinct from Tawapon) | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/santos.webp | Santos portrait, moustache, navy suit | サントスさんは 学生じゃ ありません。 | bunkei-scene |
| cast/karina.webp | Karina portrait, long dark wavy hair, cream cardigan | — | theme-only |
| cast/watt.webp ‡ | Watt redrawn: 45yo target (reads late-40s), grey-streaked brown hair, round glasses, grey-flecked moustache, beige tweed (distinct from Miller) | ワットさんは さくら大学の 先生です。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/gupta.webp ‡ | Gupta redrawn: 42yo, grey temples, stubble, mature face, light-blue shirt, navy tie | グプタさんは 会社員ですか。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/tawapon.webp † | Tawapon redrawn: 19-year-old Thai student (was adult doctor in white coat) | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| cast/schmidt.webp | Schmidt portrait, grey hair + moustache, navy suit | — | theme-only |
| cast/maria.webp † | Maria redrawn: 37 years old, long hair (was short hair, ~25; L16 teaching point) | マリアさんは 髪が 長いです。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/kimura.webp | Kimura portrait, ponytail, green blazer | — | theme-only |
| cast/watanabe.webp | Watanabe portrait, dark suit, green tie | — | theme-only |
| cast/boy.webp ‡ | Boy Kid redrawn: age ~6 (5–8 canon), round cheeks, large head proportion, blue star T-shirt | あそこに 男の子が います。 | bunkei-scene, verified 2026-12-31 full-size |
| cast/girl.webp | Girl kid portrait, pink cardigan, hair clip | — | theme-only |

> **Cast canon flags (honest, not fixed here):** the style-guide cast table
> (`LESSON-ILLUSTRATION-STYLE-GUIDE.md`) still contradicts Tawapon/Maria canon
> — it lists Tawapon as a mid-20s Thai researcher/doctor in a white lab coat
> (canon: 19-year-old Thai student) and has no Maria entry reflecting the
> 37-year-old long-hair canon. Flagged only; the style guide was not edited
> in this update. Separately, L19 kaiwa Maria still has the old curly-auburn
> look vs the new long-hair cast portrait — MED consistency issue, not fixed
> in HIGH scope.

## Lesson 1 — `public/images/lessons/lesson-01/` (actual filenames)

Kaiwa: 「初めまして」 Sato / Yamada / Miller, IMC reception introduction.

| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-01/kaiwa.webp | Yamada introduces Miller to Sato in office | kaiwa「初めまして」 | kaiwa-match |
| lesson-01/renshuu-b-miller.webp | Miller portrait (same as cast) | わたしは マイク・ミラーです。 | bunkei-scene |
| lesson-01/renshuu-b-sato.webp | Sato portrait | — | theme-only |
| lesson-01/renshuu-b-santos.webp | Santos portrait | サントスさんは 学生じゃ ありません。 | bunkei-scene |
| lesson-01/renshuu-b-yamada.webp | Yamada portrait | — | theme-only |
| lesson-01/renshuu-b-watt.webp | Watt portrait | — | theme-only |
| lesson-01/renshuu-b-tawapon.webp † | Tawapon redrawn: 19-year-old Thai student (was white-coat doctor) | — | theme-only, verified 2026-12-31 full-size (cast portrait verified) |
| lesson-01/renshuu-b-schmidt.webp | Schmidt portrait | — | theme-only |
| lesson-01/renshuu-b-gupta.webp ‡ | Gupta portrait, identical to fixed cast/gupta.webp (42yo) | グプタさんは 会社員ですか。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-01/renshuu-b-karina.webp | Karina portrait | — | theme-only |
| lesson-01/renshuu-c1.webp | Sato bows greeting Miller in office | — | theme-only |
| lesson-01/renshuu-c2.webp ‡ | Name confirmation: Miller hand-to-ear mishearing, Lee (35, Korean researcher, long ponytail, sage blazer) hand-on-chest correcting her name; no card/paper | 失礼ですが、お名前は？／イーです。 (練習C2) | bunkei-scene, verified 2026-12-31 full-size |
| lesson-01/renshuu-c3.webp ‡ | Sato introduces Miller to Tanaka (older greying businessman, charcoal suit) in office entrance lobby; Miller bows (練習C3, not a kaiwa duplicate) | 田中さん、おはよう ございます。／こちらは ミラーさんです。 (練習C3) | bunkei-scene, verified 2026-12-31 full-size |
| lesson-01/mondai-2-rei-1.webp | Sato + Yamada greet on street at night | — | theme-only |
| lesson-01/mondai-2-1.webp | Sato + Yamada bow on street, daytime | — | theme-only |
| lesson-01/mondai-2-2.webp | Woman kneels talking to schoolboy with randoseru | — | theme-only |
| lesson-01/mondai-2-3.webp ‡ | Wang (29, Chinese doctor, white coat + stethoscope, mature) talks with Sato in hospital waiting area; distinct from 19yo student Tawapon | ワンさんは 医者です。／ワンさんは 29歳です。 | bunkei-scene, verified 2026-12-31 full-size |

## Lessons 2–6 (N5-B1)

### L2 kaiwa「これから お世話に なります」 Yamada Ichiro / Santos
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-02/kaiwa.webp † | Santos visits neighbour Yamada (apt 408→407), coffee/greeting gift | kaiwa「これから お世話に なります」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-02/renshuu-c1.webp | Classroom, Sato points, Miller at desk with book/dictionary | これは 辞書です。 | bunkei-scene |
| lesson-02/renshuu-c2.webp | Two women in lobby, one holding an umbrella | それは わたしの 傘です。 | bunkei-scene |
| lesson-02/mondai-2-1.webp † | Miller greets Tanaka (redrawn; was key handover at desk) | — | theme-only, verified 2026-12-31 full-size |
| lesson-02/mondai-2-2.webp | Two women at cafe table, chocolates and coffee | — | theme-only |

### L3 kaiwa「これを ください」 Maria / department-store staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-03/kaiwa.webp † | Maria at wine counter in department-store basement (地下1階) | kaiwa「これを ください」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-03/renshuu-c1.webp | Yamada points toward office rooms/doors | ここは 食堂です。 | theme-only |
| lesson-03/renshuu-c2.webp | Elevator over there scene | エレベーターはあそこです。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-03/mondai-2-1.webp | Teacher points at world map in classroom | — | theme-only |
| lesson-03/mondai-2-2.webp | Sato points at a cafe from the street, Miller beside her | — | theme-only |

### L4 kaiwa「そちらは 何時までですか」 Miller / Sato / shop「あすか」
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-04/kaiwa.webp † | Miller phones shop「あすか」asking hours/holiday | kaiwa「そちらは 何時までですか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-04/renshuu-c1.webp † | Miller wakes in bed, clock clearly 6:00 (two hands, verified zoomed) | わたしは 毎朝 6時に 起きます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-04/renshuu-c2.webp | Office, Sato at laptop, Miller arrives with bag | わたしは きのう 勉強しました。 | theme-only |
| lesson-04/mondai-2-1.webp | Sato + Miller eat bento on park bench | — | theme-only |
| lesson-04/mondai-2-2.webp † | Miller asleep at night, clock clearly 11:00 (two hands, verified zoomed) | — | theme-only, verified 2026-12-31 full-size |

### L5 kaiwa「この 電車は 甲子園へ 行きますか」 Santos / station staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-05/kaiwa.webp † | Santos asks about ordinary (non-express) train to Koshien at station | kaiwa「この 電車は 甲子園へ 行きますか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-05/renshuu-c1.webp | Karina rides bicycle under cherry blossoms | — | theme-only |
| lesson-05/renshuu-c2.webp | Miller hails a taxi on city street | わたしは タクシーで うちへ 帰ります。 | bunkei-scene |
| lesson-05/mondai-2-1.webp | Miller in airplane seat by window | わたしは 家族と 日本へ 来ました。 | theme-only |
| lesson-05/mondai-2-2.webp | Miller enters apartment with suitcase | — | theme-only |

### L6 kaiwa「いっしょに 行きませんか」 Sato / Miller (hanami invitation)
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-06/kaiwa.webp † | Hanami picnic invitation, Osaka Castle with cherry blossoms | kaiwa「いっしょに 行きませんか」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-06/renshuu-c1.webp | Karina eats toast breakfast at cafe | — | theme-only |
| lesson-06/renshuu-c2.webp | Miller reads newspaper on park bench | わたしは 駅で 新聞を 買います。 | bunkei-scene |
| lesson-06/mondai-2-1.webp | Two women play tennis | — | theme-only |
| lesson-06/mondai-2-2.webp | Sato + Miller at cinema with popcorn | — | theme-only |

## Lessons 7–11 (N5-B2)

### L7 kaiwa「いらっしゃい」 Yamada couple / Santos couple visit
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-07/kaiwa.webp | Santos couple arrive at Yamada home with flowers/gift | kaiwa「いらっしゃい」 | kaiwa-match |
| lesson-07/renshuu-c1.webp | Miller gives bouquet to Kimura in office | わたしは 木村さんに 花を あげます。 | bunkei-scene |
| lesson-07/renshuu-c2.webp | Karina hands chocolate box to Sato (giving direction) | わたしは カリナさんに チョコレートを もらいました。 | bunkei-scene |
| lesson-07/mondai-2-1.webp | Sato writes at desk with papers | わたしは もう メールを 送りました。 | theme-only |
| lesson-07/mondai-2-2.webp | Miller works on laptop at desk | わたしは パソコンで 映画を 見ます。 | theme-only |

### L8 kaiwa「そろそろ 失礼します」 Santos couple leave Yamada home
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-08/kaiwa.webp | Santos couple bow goodbye outside Yamada house at dusk | kaiwa「そろそろ 失礼します」 | kaiwa-match |
| lesson-08/renshuu-c1.webp | Sato + Miller look up at cherry blossoms | 桜は きれいです。 | bunkei-scene |
| lesson-08/renshuu-c2.webp | Karina looks at Mt Fuji across a lake | 富士山は 高いです。 | bunkei-scene |
| lesson-08/mondai-2-1.webp | Miller in crowded lively shopping street | — | theme-only |
| lesson-08/mondai-2-2.webp | Girl walks quiet old street, bicycle parked | — | theme-only |

### L9 kaiwa「残念ですが」 Miller phones Kimura, concert invitation
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-09/kaiwa.webp | Split scene: Miller phones holding concert tickets, Kimura answers | kaiwa「残念ですが」 | kaiwa-match |
| lesson-09/renshuu-c1.webp | Sato eats Italian pasta/pizza at restaurant | わたしは イタリア料理が 好きです。 | bunkei-scene |
| lesson-09/renshuu-c2.webp | Karina writes in notebook at desk | わたしは 日本語が 少し わかります。 | theme-only |
| lesson-09/mondai-2-1.webp | Kimura plays grand piano | — | theme-only |
| lesson-09/mondai-2-2.webp | Father + son with birthday cake | きょうは 息子の 誕生日ですから、早く 帰ります。 | bunkei-scene |

### L10 kaiwa「ナンプラー、ありますか」 Miller / Asia store
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-10/kaiwa.webp | Miller asks shop clerk at shelf of sauce bottles | kaiwa「ナンプラー、ありますか」 | kaiwa-match |
| lesson-10/renshuu-c1.webp | Sato points at police box (koban) with officer | あそこに 交番が あります。 | bunkei-scene |
| lesson-10/renshuu-c2.webp | Boy with dog in park, Karina watching | あそこに 男の子が います。 | bunkei-scene |
| lesson-10/mondai-2-1.webp | Room with desk, framed photo, cat underneath | 机の 上に 写真が あります。 | bunkei-scene |
| lesson-10/mondai-2-2.webp | Miller walks past post office and red post box | 郵便局は 銀行の 隣に あります。 | bunkei-scene |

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
| lesson-12/kaiwa.webp | Miller with suitcase gives souvenir to building manager | kaiwa「祇園祭は どうでしたか」 | kaiwa-match |
| lesson-12/renshuu-c1.webp | Sato walks in rain with clear umbrella | きのうは 雨でした。 | bunkei-scene |
| lesson-12/renshuu-c2.webp | Karina stressed over exam paper in classroom | きのうの 試験は 難しかったです。 | bunkei-scene |
| lesson-12/mondai-2-1.webp | Miller points at sea/coast and mountains | 海と 山と どちらが 好きですか。 | bunkei-scene |
| lesson-12/mondai-2-2.webp | Split: quiet Kyoto autumn street vs crowded Tokyo crossing | 京都は 東京より 静かです。 | bunkei-scene |

### L13 kaiwa「別々に お願いします」 Yamada + Miller lunch
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-13/kaiwa.webp | Yamada + Miller read menus, waitress serves | kaiwa「別々に お願いします」 | kaiwa-match |
| lesson-13/renshuu-c1.webp | Miller admires white car in showroom | わたしは 車が 欲しいです。 | bunkei-scene |
| lesson-13/renshuu-c2.webp | Sato eats sushi at counter | わたしは すしを 食べたいです。 | bunkei-scene |
| lesson-13/mondai-2-1.webp | Karina with suitcase in Paris, Eiffel Tower | わたしは フランスへ 料理を 習いに 行きます。 | bunkei-scene |
| lesson-13/mondai-2-2.webp | Man after exercise reaches for water bottle in park | — | theme-only |

### L14 kaiwa「みどり町まで お願いします」 Karina taxi ride
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-14/kaiwa.webp | Karina in back seat of taxi talking to driver | kaiwa「みどり町まで お願いします」 | kaiwa-match |
| lesson-14/renshuu-c1.webp | Sato gestures "wait" to Miller carrying papers in office | ちょっと 待って ください。 | bunkei-scene |
| lesson-14/renshuu-c2.webp | Miller helps elderly woman with suitcase on station stairs | 荷物を 持ちましょうか。 | bunkei-scene |
| lesson-14/mondai-2-1.webp | Miller talks on office phone | ミラーさんは 今 電話を かけて います。 | bunkei-scene |
| lesson-14/mondai-2-2.webp | Maria writes a letter at desk | — | theme-only |

### L15 kaiwa「ご家族は？」 Kimura + Miller after a film
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-15/kaiwa.webp | Kimura + Miller at cafe looking at family photo | kaiwa「ご家族は？」 | kaiwa-match |
| lesson-15/renshuu-c1.webp | Karina with camera asks gallery staff by a painting | 写真を 撮っても いいですか。 | bunkei-scene |
| lesson-15/renshuu-c2.webp | Sato stops man smoking under no-smoking sign | ここで タバコを 吸っては いけません。 | bunkei-scene |
| lesson-15/mondai-2-1.webp | Miller works on laptop in office | わたしは 日本の 会社に 勤めて います。 | bunkei-scene |
| lesson-15/mondai-2-2.webp | Family of four eats dinner at home | — | theme-only |

### L16 kaiwa「使い方を 教えて ください」 Maria at bank ATM
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-16/kaiwa.webp | Maria asks bank staff how to use ATM | kaiwa「使い方を 教えて ください」 | kaiwa-match |
| lesson-16/renshuu-c1.webp | Sato washes face at sink in morning | 朝 起きて、顔を 洗って、ご飯を 食べます。 | bunkei-scene |
| lesson-16/renshuu-c2.webp | Miller + Kimura walk evening street after concert | コンサートが 終わってから、レストランで 食事しました。 | bunkei-scene |
| lesson-16/mondai-2-1.webp | Osaka festival food stalls at night, crowds | 大阪は 食べ物が 美味しくて、にぎやかです。 | bunkei-scene |
| lesson-16/mondai-2-2.webp | Karina jogs on riverside path | — | theme-only |

## Lessons 17–21 (N5-B4)

### L17 kaiwa「どう しましたか」 Matsumoto at clinic
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-17/kaiwa.webp | Doctor consults Matsumoto in clinic | kaiwa「どう しましたか」 | kaiwa-match |
| lesson-17/renshuu-c1.webp | Guard stops Sato with camera in museum | ここで 写真を 撮らないで ください。 | bunkei-scene |
| lesson-17/renshuu-c2.webp | Miller shows passport at counter | パスポートを 見せなければ なりません。 | bunkei-scene |
| lesson-17/mondai-2-1.webp | Karina sleeps in, alarm clock beside bed | 日曜日ですから、早く 起きなくても いいです。 | bunkei-scene |
| lesson-17/mondai-2-2.webp | Pharmacist gives medicine to sneezing girl | — | theme-only |

### L18 kaiwa「趣味は 何ですか」 Yamada + Santos, photography
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-18/kaiwa.webp | Yamada + Santos look at photos, Santos holds camera | kaiwa「趣味は 何ですか」 | kaiwa-match |
| lesson-18/renshuu-c1.webp | Miller reads a book in library | ミラーさんは 漢字を 読む ことが できます。 | bunkei-scene |
| lesson-18/renshuu-c2.webp | Karina skis down snowy slope | — | theme-only |
| lesson-18/mondai-2-1.webp | Maria listens to music with headphones on sofa | わたしの 趣味は 音楽を 聞く ことです。 | bunkei-scene |
| lesson-18/mondai-2-2.webp | Boy washes hands at kitchen sink before meal | ご飯を 食べる まえに、手を 洗います。 | bunkei-scene |

### L19 kaiwa「ダイエットは あしたから します」 party, Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-19/kaiwa.webp † | Party scene with ice cream (was cake); Maria still old curly-auburn look vs new long-hair cast portrait (MED consistency, not fixed in HIGH scope) | kaiwa「ダイエットは あしたから します」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-19/renshuu-c1.webp | Sato + Miller watch sumo in arena | 相撲を 見た ことが あります。 | bunkei-scene |
| lesson-19/renshuu-c2.webp | Gupta hikes with Mt Fuji behind | — | theme-only |
| lesson-19/mondai-2-1.webp | Woman rides horse, man leads it | — | theme-only |
| lesson-19/mondai-2-2.webp | Man + woman play tennis | 休みの 日は テニスを したり、散歩に 行ったり します。 | bunkei-scene |

### L20 kaiwa「いっしょに 行かない？」 Kobayashi + Tawapon, casual speech
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-20/kaiwa.webp | Kobayashi + Tawapon plan trip over map at cafe | kaiwa「いっしょに 行かない？」 | kaiwa-match |
| lesson-20/renshuu-c1.webp | Karina serves rice to Maria at meal | ご飯、食べる？ | bunkei-scene |
| lesson-20/renshuu-c2.webp | Yamada + Santos toast beer at izakaya | — | theme-only |
| lesson-20/mondai-2-1.webp | Miller reads book at home on rainy day | 明日は 暇？ | theme-only |
| lesson-20/mondai-2-2.webp | Sato checks watch at station, clock behind | — | theme-only |

### L21 kaiwa「わたしも そう 思います」 Matsumoto + Santos
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-21/kaiwa.webp | Matsumoto + Santos talk over beer, soccer on TV | kaiwa「わたしも そう 思います」 | kaiwa-match |
| lesson-21/renshuu-c1.webp | Sato with umbrella looks at storm clouds from office | 明日 雨が 降ると 思います。 | bunkei-scene |
| lesson-21/renshuu-c2.webp | Miller walks through station concourse | ミラーさんは 来週 東京へ 出張すると 言いました。 | theme-only |
| lesson-21/mondai-2-1.webp | Miller boards shinkansen with suitcase | ミラーさんは 来週 東京へ 出張すると 言いました。 | bunkei-scene |
| lesson-21/mondai-2-2.webp | Maria + Karina decorate room for party, balloons/cake | 明日の パーティーに 行くでしょう？ | bunkei-scene |

## Lessons 22–25 (N5-B5)

### L22 kaiwa「どんな 部屋を お探しですか」 Wang / real-estate agent
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-22/kaiwa.webp | Wang consults agent over room floor plans/photos | kaiwa「どんな 部屋を お探しですか」 | kaiwa-match |
| lesson-22/renshuu-c1.webp | Miller presents strawberry cake to Sato in kitchen | これは ミラーさんが 作った ケーキです。 | bunkei-scene |
| lesson-22/renshuu-c2.webp | Karina + Sato point at man reading on park bench | あそこで 本を 読んで いる 人は だれですか。 | bunkei-scene |
| lesson-22/mondai-2-1.webp † | Sato tries on red sweater before mirror in clothing shop (was red hat) | — | theme-only, verified 2026-12-31 full-size |
| lesson-22/mondai-2-2.webp | Agent shows apartment living room to young man | — | theme-only |

### L23 kaiwa「どうやって 行きますか」 Karina / library staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-23/kaiwa.webp | Karina phones at bus stop holding paper, bus approaching | kaiwa「どうやって 行きますか」 | theme-only |
| lesson-23/renshuu-c1.webp | Karina borrows book at library counter with card | 図書館で 本を 借りる とき、カードが 要ります。 | bunkei-scene |
| lesson-23/renshuu-c2.webp | Sato presses vending-machine button, coins/change | この ボタンを 押すと、お釣りが出ます。 | bunkei-scene |
| lesson-23/mondai-2-1.webp | Miller sits ill on bed holding head, medicine nearby | — | theme-only |
| lesson-23/mondai-2-2.webp | Sato points directions at street crossing | あの 交差点を 右へ 曲がると、市役所が あります。 | bunkei-scene |

### L24 kaiwa「手伝いに 行きましょうか」 Karina helps Wang move
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-24/kaiwa.webp | Karina opens door, Wang with moving boxes outside | kaiwa「手伝いに 行きましょうか」 | kaiwa-match |
| lesson-24/renshuu-c1.webp | Sato gives bouquet to Miller | 佐藤さんは わたしに 花を くれました。 | bunkei-scene |
| lesson-24/renshuu-c2.webp | Karina lends umbrella to Kimura in rain | わたしは 木村さんに 傘を 貸して あげました。 | bunkei-scene |
| lesson-24/mondai-2-1.webp | Miller teaches Karina calligraphy/kanji | わたしは ミラーさんに 漢字を 教えて もらいました。 | bunkei-scene |
| lesson-24/mondai-2-2.webp | Yamada drives young man, station visible | 山田さんは わたしを 駅まで 送って くれました。 | bunkei-scene |

### L25 kaiwa「いろいろ お世話に なりました」 farewell party
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-25/kaiwa.webp | Kimura, Miller, Sato, Santos toast at farewell dinner | kaiwa「いろいろ お世話に なりました」 | kaiwa-match |
| lesson-25/renshuu-c1.webp | Karina stays home reading by rainy window | 雨が 降ったら、出かけません。 | bunkei-scene |
| lesson-25/renshuu-c2.webp | Girl walks out in rain with clear umbrella | 雨が 降っても、出かけます。 | bunkei-scene |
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
| lesson-27/kaiwa.webp | Miller + Sato on balcony overlooking city/Mt Fuji | kaiwa「ペットも 飼えますか」 | theme-only |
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
| lesson-28/mondai-2-2.webp | Maria reads book on train | — | theme-only |

### L29 kaiwa「かばんを 忘れて しまいました」 Santos / station staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-29/kaiwa.webp † | Santos reports forgotten black bag to station staff (was brown bag present, running) | kaiwa「かばんを 忘れて しまいました」 | kaiwa-match, verified 2026-12-31 full-size |
| lesson-29/renshuu-c1.webp † | Door left open (was Sato pointing at classroom window) | 窓が開いています。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-29/renshuu-c2.webp | Man leaves office corridor at night, lights on | 電気がついています。 | theme-only |
| lesson-29/mondai-2-1.webp | Woman searches bag at front door, worried | パスポートをなくしてしまいました。 | theme-only |
| lesson-29/mondai-2-2.webp | Woman picks up fallen bicycle in park | — | theme-only |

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
| lesson-31/mondai-2-2.webp | Santos throws cigarettes into bin | 明日からはたばこを吸わないつもりです。 | bunkei-scene |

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
| lesson-33/kaiwa.webp | Maria + Tanaka look at no-entry / no-bicycle signs | kaiwa「この マークは どういう 意味ですか」 | kaiwa-match |
| lesson-33/renshuu-c1.webp | Karina fills kettle at kitchen sink | あした、寮の水が止まるらしいです。 | theme-only |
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
| lesson-34/mondai-2-2.webp | Yamada drinks black coffee, sugar bowl aside | 砂糖を入れないで、コーヒーを飲みます。 | bunkei-scene |

### L35 kaiwa「温泉なら、箱根が いいですよ」 Miller + Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-35/kaiwa.webp | Yamada + Miller at onsen inn, Mt Fuji view | kaiwa「温泉なら、箱根が いいですよ」 | kaiwa-match |
| lesson-35/renshuu-c1.webp | Santos shows passport at airport check-in | パスポートを見せれば、飛行機に乗れます。 | bunkei-scene |
| lesson-35/renshuu-c2.webp | Karina + Maria chat over coffee at cafe | たくさん話せば上手になります。 | theme-only |
| lesson-35/mondai-2-1.webp | Sato + Kimura hanami picnic under sakura | ひまなら、花見に行きます。 | bunkei-scene |
| lesson-35/mondai-2-2.webp | Gupta + Schmidt eat chili crab | シンガポールなら、チリクラブがいいですよ。 | bunkei-scene |

## Lessons 36–40 (N4-B3)

### L36 kaiwa「毎日 運動する ように して います」 Sato + Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-36/kaiwa.webp | Sato stretches/exercises in park, Maria with clipboard | kaiwa「毎日 運動する ように して います」 | kaiwa-match |
| lesson-36/renshuu-c1.webp | Woman swims freestyle in indoor pool | 早く泳げるように、毎日練習しています。 | bunkei-scene |
| lesson-36/renshuu-c2.webp | Miller writes memo/note at desk | 忘れないように、メモを書いてください。 | bunkei-scene |
| lesson-36/mondai-2-1.webp | Santos eats large vegetable salad | このごろ野菜を食べるようになりました。 | bunkei-scene |
| lesson-36/mondai-2-2.webp | Group drinks beer at izakaya | 前はよくお酒を飲みましたが、今は飲まなくなりました。 | theme-only |

### L37 kaiwa「弟に パソコンを こわされました」 Tanaka + Miller
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-37/kaiwa.webp | Miller upset at laptop, Tanaka beside him at cafe | kaiwa「弟に パソコンを こわされました」 | theme-only |
| lesson-37/renshuu-c1.webp | Watt praises Karina in classroom holding paper | 私は先生にほめられました。 | bunkei-scene |
| lesson-37/renshuu-c2.webp | Dog wakes Miller in bed in morning | 朝早く犬に起こされました。 | bunkei-scene |
| lesson-37/mondai-2-1.webp | Sato's bag snatched, thief runs away on street | 私は泥棒に財布を盗まれました。 | bunkei-scene |
| lesson-37/mondai-2-2.webp | Crowded train, man's foot stepped on | 電車で足を踏まれました。 | bunkei-scene |

### L38 kaiwa「花を 育てるのが 好きです」 Kimura + Miller
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-38/kaiwa.webp | Kimura waters balcony flowers, Miller watches | kaiwa「花を 育てるのが 好きです」 | kaiwa-match |
| lesson-38/renshuu-c1.webp | Two women play tennis | テニスをするのは楽しいです。 | bunkei-scene |
| lesson-38/renshuu-c2.webp | Miller stressed over kanji flashcards at night | 漢字を覚えるのは大変です。 | bunkei-scene |
| lesson-38/mondai-2-1.webp | Woman paints colourful picture on easel | 私は絵をかくのが好きです。 | bunkei-scene |
| lesson-38/mondai-2-2.webp | Santos at front door, realised forgotten key | 鍵をかけるのを忘れました。 | bunkei-scene |

### L39 kaiwa「遅れて、すみません」 Wang apologises to department head
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-39/kaiwa.webp | Wang bows apologising to bucho in office | kaiwa「遅れて、すみません」 | kaiwa-match |
| lesson-39/renshuu-c1.webp | Sato shocked watching TV news on sofa | ニュースを聞いて、びっくりしました。 | bunkei-scene |
| lesson-39/renshuu-c2.webp | Passengers wait snowy platform, shinkansen delayed | 雪で新幹線が遅れました。 | bunkei-scene |
| lesson-39/mondai-2-1.webp | Karina waits at bus stop, traffic jam, checks watch | バスがなかなか来なかったので、大学に遅れました。 | bunkei-scene |
| lesson-39/mondai-2-2.webp | Gupta arrives late at office, Yamada gestures | — | theme-only |

### L40 kaiwa「忘年会に 出席するかどうか」 Miller + Sato
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-40/kaiwa.webp | Sato, Yamada, Miller plan party over papers, decorations | kaiwa「忘年会に 出席するかどうか」 | theme-only |
| lesson-40/renshuu-c1.webp | Karina opens cardboard box at home | 箱の中に何があるか、調べてください。 | bunkei-scene |
| lesson-40/renshuu-c2.webp | Miller tries clothes before mirror | その話は本当かどうか、わかりません。 | theme-only |
| lesson-40/mondai-2-1.webp | Hikers look up at huge mountain | この山の高さは3,000メートルです。 | bunkei-scene |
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
| lesson-42/kaiwa.webp | Tawapon + Miller discuss model house/shop at cafe | kaiwa「自分の 店を 持つ ために」 | kaiwa-match |
| lesson-42/renshuu-c1.webp | Maria saves coins in glass jar | 自分の店を持つために、貯金しています。 | bunkei-scene |
| lesson-42/renshuu-c2.webp | Sato cuts/arranges flowers with scissors | このはさみは花を切るのに使います。 | bunkei-scene |
| lesson-42/mondai-2-1.webp | Gupta with suitcase on station platform | このかばんは大きくて、旅行に便利です。 | theme-only |
| lesson-42/mondai-2-2.webp | Couple study house floor plans with model house | 家族のために、家を建てます。 | bunkei-scene |

### L43 kaiwa「今にも 雨が 降りそうです」 Kimura + Maria
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-43/kaiwa.webp | Kimura + Maria look at dark storm clouds outside cafe | kaiwa「今にも 雨が 降りそうです」 | kaiwa-match |
| lesson-43/renshuu-c1.webp | Karina about to eat strawberry cake at cafe | この料理はおいしそうです。 | bunkei-scene |
| lesson-43/renshuu-c2.webp | Maria holds near-empty shampoo bottle in bathroom | シャンプーがなくなりそうです。 | bunkei-scene |
| lesson-43/mondai-2-1.webp | Santos presses on sturdy wooden table | この机は丈夫そうです。 | bunkei-scene |
| lesson-43/mondai-2-2.webp | Maria leaves supermarket with milk/groceries | スーパーでミルクを買ってきます。 | bunkei-scene |

### L44 kaiwa「部屋を きれいに しましょう」 Maria / shop staff
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-44/kaiwa.webp | Maria tries oversized sweater in clothing shop, mirror | kaiwa「部屋を きれいに しましょう」 | theme-only |
| lesson-44/renshuu-c1.webp | Miller hungover at table with beer bottles | きのうの晩お酒を飲みすぎました。 | bunkei-scene |
| lesson-44/renshuu-c2.webp | Sato takes medicine with water | この薬は飲みやすいです。 | bunkei-scene |
| lesson-44/mondai-2-1.webp | Woman gets hair cut short at salon | 髪を短くします。 | bunkei-scene |
| lesson-44/mondai-2-2.webp | Maria vacuums living room | 部屋をきれいにします。 | bunkei-scene |

### L45 kaiwa「火事や 地震の 場合は」 Miller + Yamada
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-45/kaiwa.webp | Yamada shows Miller emergency exit/stairs in office | kaiwa「火事や 地震の 場合は」 | kaiwa-match |
| lesson-45/renshuu-c1.webp | Gupta runs on platform phoning | 会議に間に合わない場合は、連絡してください。 | bunkei-scene |
| lesson-45/renshuu-c2.webp | Miller works alone in office, park view, Sunday feel | きょうは日曜日なのに、働かなければなりません。 | bunkei-scene |
| lesson-45/mondai-2-1.webp | Karina waits alone at cafe table, stood up | 約束をしたのに、彼女は来ませんでした。 | bunkei-scene |
| lesson-45/mondai-2-2.webp | Sato + Miller evacuate down stairs, exit sign | 火事や地震の場合は、エレベーターを使わないでください。 | bunkei-scene |

## Lessons 46–50 (N4-B5)

### L46 kaiwa「ちょうど 今 届いた ところです」 Sato + Miller
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-46/kaiwa.webp | Sato + Miller with just-delivered parcel in office | kaiwa「ちょうど 今 届いた ところです」 | kaiwa-match |
| lesson-46/renshuu-c1.webp | Karina leaving home through front door | 今、出るところです。 | bunkei-scene |
| lesson-46/renshuu-c2.webp | Yamada writing report at desk with laptop | 今、レポートを書いているところです。 | bunkei-scene |
| lesson-46/mondai-2-1.webp | Train just arrived at platform, passengers boarding | たった今、電車が着いたところです。 | bunkei-scene |
| lesson-46/mondai-2-2.webp | Newlywed couple in wedding dress/suit with bouquet | 山田さんと山本さんは3ヶ月前に結婚したばかりです。 | bunkei-scene |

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
| lesson-48/kaiwa.webp | Kimura bows asking bucho for early leave in office | kaiwa「早退させて いただけませんか」 | kaiwa-match |
| lesson-48/renshuu-c1.webp | Mother watches daughter play freely with ball in park | 私は娘を自由に遊ばせました。 | bunkei-scene |
| lesson-48/renshuu-c2.webp † | Parents see older son off at airport, older son leaving for England (verified) | 息子をイギリスへ留学させます。 | bunkei-scene, verified 2026-12-31 full-size |
| lesson-48/mondai-2-1.webp | Teacher lets students raise hands / speak freely in class | 先生は学生に自由に意見を言わせます。 | bunkei-scene |
| lesson-48/mondai-2-2.webp | Girl takes piano lesson, mother watching | 娘にピアノを習わせます。 | bunkei-scene |

### L49 kaiwa「社長は どちらに いらっしゃいますか」 reception / Miller (honorifics)
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-49/kaiwa.webp | Receptionist Sato guides Miller toward president's door | kaiwa「社長は どちらに いらっしゃいますか」 | kaiwa-match |
| lesson-49/renshuu-c1.webp | Staff bow as president leaves office | 社長はもうお帰りになりました。 | bunkei-scene |
| lesson-49/renshuu-c2.webp | Watt in his study/library with student | ワット先生は研究室にいらっしゃいます。 | bunkei-scene |
| lesson-49/mondai-2-1.webp | Yamada serves Miller Japanese meal in tatami room | どうぞ召し上がってください。 | bunkei-scene |
| lesson-49/mondai-2-2.webp | Sato hands pen to Miller at counter | このボールペンをお使いください。 | bunkei-scene |

### L50 kaiwa「心から 感謝いたします」 Miller farewell to bucho (humble speech)
| Slot | Depicted scene | Nearest textbook sentence | Status |
|---|---|---|---|
| lesson-50/kaiwa.webp | Miller bows deeply to bucho, colleagues, flowers/gift | kaiwa「心から 感謝いたします」 | kaiwa-match |
| lesson-50/renshuu-c1.webp | Miller presents/explains schedule in meeting | きょうの予定をご説明します。 | bunkei-scene |
| lesson-50/renshuu-c2.webp | Karina bows with suitcases at airport, Sato receives | ベトナムから参りました。 | theme-only |
| lesson-50/mondai-2-1.webp | Sato offers to carry man's bag in lobby | お待ちしております。 | theme-only |
| lesson-50/mondai-2-2.webp | Sato stands by telephone beside staircase | 電話は階段の横にございます。 | bunkei-scene |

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
- **Remaining genuinely unverifiable: 5** — the slots the 2026-12-30 audit
  flagged in N4-B1/B2 at contact-sheet resolution without naming them. No
  † slot remains unverifiable. All other depictions read from the 2026-12-30
  v2 contact sheets; small details (exact counts, clock hands, signage text)
  were not all verifiable at contact-sheet resolution. Re-verify those 5 at
  full resolution before wiring.
- Honest flags carried forward: style-guide cast table still contradicts
  Tawapon/Maria canon (flagged, not edited); L19 kaiwa Maria old
  curly-auburn look vs new long-hair cast portrait (MED, not fixed in HIGH
  scope).
- Reminder: `theme-only` slots must not be wired beside a specific sentence,
  and no slot may be wired by filename alone (see warning at top).
