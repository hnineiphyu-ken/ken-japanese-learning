# Master Directives (From `❄️ Yuki` / Ken Nebula)

> **Updated:** `2026-12-30 16:36 MMT`
> **Owner:** `🎨 Muse — Roronoa Zoro` *(Batch continuation also open to `🎨 Geto`)*
> **Repo:** `https://github.com/hnineiphyu-ken/ken-japanese-learning.git`
> **Hard Rules:** Personal Git identity ONLY (`Ken Nebula <hnineiphyucu@gmail.com>`). Work strictly on your assigned feature branch from `origin/main`. Do **NOT** touch `hep` and do **NOT** self-merge to `main`.

---

## Directive 1 — `🎨 [Muse - Roronoa Zoro]` — Track A: Ruby Text & Furigana Full Two-Way Audit + Fix *(Do First)*
- **Branch:** Create clean branch **`muse/zoro-ruby-text-audit-fix`** from `origin/main`.
- **Problem Reported by Ken:**
  1. **Plain Kana Wrongly Wrapped as Ruby:** Some plain Hiragana / Katakana / normal text is wrongly rendered with `<ruby><rt>` styling instead of normal text. **Rule: `<ruby>` furigana MUST appear ONLY above Kanji characters (never above plain Hiragana/Katakana).**
  2. **Missing Furigana on Kanji (CRITICAL):** Conversely, Kanji words/phrases that **SHOULD** display furigana MUST NOT be left missing furigana anywhere in the app!
- **Required Scope & Checklist:**
  1. **Write & Run Automated Two-Way Ruby Audit Script** across ALL 50 lessons & UI data (`src/data/lessonContent.js`, `lessonContentN4.js`, `lessonExercises.js`, `lessonExercisesN4.js`, `wordsData.js`, `wordsDataN4.js`, `grammarQuizData.js`, `conjunctionData.js`, `kanjiRubyMap.js`) and all JSX pages (`src/utils/RubyText.jsx`, `src/components/LessonExercises.jsx`, `src/pages/LessonDetailPage.jsx`, `KotobaPage.jsx`, `QuizPage.jsx`, `LessonsPage.jsx`, `BasicsPage.jsx`):
     - **Check 1 (Zero False Positives — No Kana in `<ruby>`):** Detect every `<ruby>` node whose base contains Hiragana/Katakana/symbols (e.g., `renderFallbackKanji()` falling back to wrapping a whole mixed phrase when `alignSegments()` returns `null`, bad entries like `'良い': 'い'` in `kanjiRubyMap.js`, misaligned okurigana `indexOf` anchors, or UI slots wrapping plain `rd` in `<RubyText>` / `.ruby-text`).
     - **Check 2 (Zero False Negatives — No Missing Furigana on Kanji):** Detect every Japanese text slot containing Kanji (`[\u4e00-\u9faf々ヶヵ]`) where:
       - A Kanji character ends up **without** `<rt>` furigana after `RubyText` runs (missing entry in `kanjiRubyMap.js` or missing/broken `rd`), OR
       - A JSX component renders raw Japanese text containing Kanji directly (`{item.jp}`) instead of `<RubyText text={...} />`, OR
       - Inline parenthesized furigana like `何歳（おいくつ）` (`35` hits in `lessonExercises.js`) conflicts with `<RubyText>` rendering.
  2. **Fix Engine + Data + UI:**
     - Harden `src/utils/RubyText.jsx` so plain Hiragana/Katakana is **never** wrapped in `<ruby>`, even in fallback mode (split mixed chunks cleanly so only Kanji stems receive `<rt>`).
     - Fix all invalid/missing entries in `src/data/kanjiRubyMap.js` and lesson/exercise data files.
     - Ensure every Kanji-bearing Japanese UI slot renders clean `<RubyText>` with accurate furigana, and every plain-kana slot renders clean normal text.
  3. **Verify & Report:**
     - Run the audit script proving: **`0` plain-kana `<ruby>` violations** AND **`0` unannotated Kanji missing furigana** across all 50 lessons.
     - Run `npm run build` (`0` errors).
     - Push `origin/muse/zoro-ruby-text-audit-fix` and log exact before/after counts + commit SHA in `.agent/comms/to_master.md`.

---

## Directive 2 — `🎨 [Muse - Roronoa Zoro]` — Complete Lesson 1 Gate 2 *(Reassigned from Gojo)*
- **Branch:** Create clean branch **`muse/zoro-lesson1-modern-anime`** from `origin/main` (check if `origin/muse/gojo-lesson1-modern-anime` exists first to reuse Gojo's approved Gate 1 pilot images: `kaiwa` `16:9`, `Miller/Sato/Santos` `1:1` portraits, `mondai-2-rei-1` & `mondai-2-2` `4:3` scenes — if Gojo has not pushed them yet, match `docs/art-bible/lesson-style-ref-kaiwa.jpg` & `docs/art-bible/LESSON-ILLUSTRATION-STYLE-GUIDE.md` directly).
- **Scope:** Complete all remaining Lesson 1 portraits & mini-scenes (`renshuu-b*`, `renshuu-c*`, `mondai-2-*`) in the exact locked **Modern Slice-of-Life Anime** style (zero 90s trace, zero bald stick-figures, zero empty speech bubbles), save optimized `.webp` files cleanly, output a full Lesson 1 QA contact sheet (`docs/qa/lesson-01/lesson1-full-contact-sheet.png`), run `npm run build` (`0` errors), push `origin/muse/zoro-lesson1-modern-anime`, and report SHA in `.agent/comms/to_master.md`.

---

## Directive 3 — `🎨 [Muse - Roronoa Zoro]` *(continuation open to `🎨 Geto`)* — Track B: Remaining 49 Lessons Modern Anime Illustrations (`Batch 0` → `N5` → `N4`)
- **Full Self-Contained Batch Plan:** Read **`docs/art-bible/LESSON-BATCH-PLAN.md`** and **`docs/art-bible/LESSON-ILLUSTRATION-STYLE-GUIDE.md`** (reference image: `docs/art-bible/lesson-style-ref-kaiwa.jpg`).
- **Execution Order:**
  1. Complete **Directive 1 (Ruby Text Audit & Fix)** and **Directive 2 (Lesson 1 Gate 2)**.
  2. Start **Batch 0 (Shared Master Cast Portraits)** on `muse/zoro-lessons-batch0-cast` (reuse approved Lesson 1 portraits and generate the remaining recurring cast portraits in the exact same style).
  3. Proceed batch-by-batch through **`N5-B1` (`L2–6`) → `N5-B5` (`L22–25`)**, then **`N4-B1` (`L26–30`) → `N4-B5` (`L46–50`)** — **1 branch + 1 QA Contact Sheet gate per batch**, checking off each completed batch in `docs/art-bible/LESSON-BATCH-PLAN.md` so `Zoro` or `Geto` can resume seamlessly at any point.
