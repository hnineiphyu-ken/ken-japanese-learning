# Ken Japanese Learning — Modern Anime Lesson Illustrations Batch Plan (`L1–L50`)

> **Status:** Active (`2026-12-30`) · **Owner:** `🎨 Roronoa Zoro` (pick-up / continuation open to `🎨 Geto` & `🎨 Gojo`)
> **Mandatory Style Anchor:** `docs/art-bible/LESSON-ILLUSTRATION-STYLE-GUIDE.md` + `docs/art-bible/lesson-style-ref-kaiwa.jpg`
> **Approved Pilot Benchmark:** Gojo's Lesson 1 Gate 1 Contact Sheet (`kaiwa` `16:9` + `Miller/Sato/Santos` `1:1` portraits + `mondai-2-rei-1` & `mondai-2-2` `4:3` scenes — **PASS `9.9/10`**)

---

## 1. Universal Rules for Every Batch (Read Before Generating)
1. **100% Fresh Modern Slice-of-Life Anime:** Strictly match `docs/art-bible/lesson-style-ref-kaiwa.jpg` (clean fine dark-brown/navy lineart, warm soft cel-shading, natural modern anime faces).
2. **Hard Bans:**
   - **ZERO** `img2img` / colorized 1990s *Minna no Nihongo* textbook scans.
   - **ZERO** bald stick-figures / 90s egg-head cartoons (always use modern anime adults or cute modern anime kids).
   - **ZERO** baked Japanese/English text, empty white speech bubbles, or black comic scan borders.
3. **Standard Output Paths & Dimensions:**
   - Shared Cast Portraits (`Batch 0`): `public/images/lessons/cast/<slug>.webp` (`1:1`, `512×512`, soft `#F6F8FC` backdrop, consistent chest-up framing).
   - Per-Lesson Assets: `public/images/lessons/lesson-XX/` (e.g. `lesson-02/kaiwa.webp`, `lesson-02/renshuu-c1.webp`, `lesson-02/mondai-2-1.webp`).
     - `kaiwa`: `16:9` (`1280×720` `.webp`) — 1 hero dialogue illustration per lesson.
     - `renshuu-c*` / `mondai-*`: `4:3` (`800×600` `.webp`) — `3–6` high-impact storytelling mini-scenes per lesson (reuse `cast/*.webp` portraits for character-only prompts instead of regenerating faces).
4. **Branch & QA Gate per Batch:**
   - Create **1 clean feature branch per batch** from `origin/main` (do **NOT** touch `hep`, do **NOT** self-merge to `main`).
   - Generate a labeled **QA Contact Sheet** at `docs/qa/lesson-batches/<batch-id>-contact-sheet.png` showing every image in the batch.
   - Check off the batch in the Tracker Table below, run `npm run build` (`0` errors), push the branch, and report SHA + Contact Sheet path in `.agent/comms/to_master.md`.
5. **Seamless Multi-Agent Handoff (`Zoro` / `Geto` / `Gojo`):**
   - Any Muse agent resuming this plan simply pulls `origin/main`, finds the **next `[ ] Pending` batch** in the table below, checks `cast/*.webp` for existing character references, and executes that batch without needing Ken to re-explain anything.

---

## 2. Batch Execution Tracker (`L1–L50`)

### Pilot & Shared Cast Foundation
| Status | Batch ID | Scope | Branch | Key Deliverables |
|---|---|---|---|---|
| `[~]` Handed to `Zoro` | **Pilot-L1** | **N5 Lesson 1** (Gojo Gate 1 Passed `9.9/10`; **Zoro completes Gate 2**) | `muse/zoro-lesson1-modern-anime` | Reuse Gojo Gate 1 approved assets + complete remaining Lesson 1 set (`kaiwa` + `b` portraits + `c/mondai` scenes) + QA Contact Sheet |
| `[ ]` Pending | **Batch-0** | **Shared Master Cast Portraits** (`12–15` recurring characters) | `muse/zoro-lessons-batch0-cast` | `public/images/lessons/cast/*.webp` (`Miller, Sato, Yamada, Santos, Karina, Watt, Gupta, Tawapon, Schmidt, Maria, Kimura, Watanabe, Boy/Girl Kids`) + `docs/qa/lesson-batches/batch-0-cast-sheet.png` |

### JLPT N5 Batches (`Lessons 2 – 25`)
| Status | Batch ID | Lessons & Core Themes | Branch | Per-Batch Target |
|---|---|---|---|---|
| `[ ]` Pending | **N5-B1** | **L2–L6** (Objects `これ/それ`, Places `ここ/そこ`, Time/Daily Schedule, Going/Coming, Food/Actions) | `muse/zoro-lessons-n5-b1` | `5 kaiwa` (`16:9`) + `15–25` key `renshuu/mondai` scenes (`4:3`) + QA Contact Sheet |
| `[ ]` Pending | **N5-B2** | **L7–L11** (Tools/Giving-Receiving, Adjectives/Towns, Likes/Skills, Existence `います/あります`, Counters) | `muse/zoro-lessons-n5-b2` | `5 kaiwa` + `15–25` key scenes + QA Contact Sheet |
| `[ ]` Pending | **N5-B3** | **L12–L16** (Past/Comparisons/Seasons, Wants `たい`, Te-form Requests, Permissions/Work, Daily Routine) | `muse/zoro-lessons-n5-b3` | `5 kaiwa` + `15–25` key scenes + QA Contact Sheet |
| `[ ]` Pending | **N5-B4** | **L17–L21** (Nai-form/Health, Hobbies/Dictionary-form, Experiences `たことがある`, Plain Style, Opinions) | `muse/zoro-lessons-n5-b4` | `5 kaiwa` + `15–25` key scenes + QA Contact Sheet |
| `[x]` Done 2026-12-30 (20 images, branch muse/zoro-lessons-n5-b5) | **N5-B5** | **L22–L25** (Noun Modification/Clothes & Homes, When/Directions, Giving/Receiving Favors, Conditionals `たら`) | `muse/zoro-lessons-n5-b5` | `4 kaiwa` + `12–20` key scenes + QA Contact Sheet |

### JLPT N4 Batches (`Lessons 26 – 50`) — Start After N5 Complete
| Status | Batch ID | Lessons & Core Themes | Branch | Per-Batch Target |
|---|---|---|---|---|
| `[ ]` Pending | **N4-B1** | **L26–L30** (Explanations `んです`, Potential Form, Simultaneous Actions, Resultant States, Preparations) | `muse/zoro-lessons-n4-b1` | `5 kaiwa` + `15–20` key scenes + QA Contact Sheet |
| `[ ]` Pending | **N4-B2** | **L31–L35** (Volitional/Plans, Advice `ほうがいい`, Imperatives/Signs, Following Instructions, Conditionals `ば`) | `muse/zoro-lessons-n4-b2` | `5 kaiwa` + `15–20` key scenes + QA Contact Sheet |
| `[ ]` Pending | **N4-B3** | **L36–L40** (Goals `ように`, Passive Voice, Nominalization `の`, Cause/Reason, Embedded Questions) | `muse/zoro-lessons-n4-b3` | `5 kaiwa` + `15–20` key scenes + QA Contact Sheet |
| `[ ]` Pending | **N4-B4** | **L41–L45** (Polite Giving/Receiving, Purpose `ために`, Appearance `そう`, Excess/Ease, Assumptions `場合は`) | `muse/zoro-lessons-n4-b4` | `5 kaiwa` + `15–20` key scenes + QA Contact Sheet |
| `[ ]` Pending | **N4-B5** | **L46–L50** (Just Done `ところ`, Hearsay `そうだ`, Causative, Honorifics `尊敬語`, Humble Form `謙譲語`) | `muse/zoro-lessons-n4-b5` | `5 kaiwa` + `15–20` key scenes + QA Contact Sheet |
