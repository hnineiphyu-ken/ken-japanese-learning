# Ken Japanese Learning — Modern Anime Lesson Illustration Style Guide (Art Bible)

> **Status:** Approved by `👩‍💻 Ken Nebula` (`2026-12-30`)
> **Canonical Visual Anchor:** `docs/art-bible/lesson-style-ref-kaiwa.jpg`
> **Applies To:** All lesson illustrations (`kaiwa`, `renshuu-b*`, `renshuu-c*`, `mondai-*`) across N5 & N4.

---

## 1. Core Art Direction (Locked)
- **Style:** Clean, refined **Modern Japanese Slice-of-Life Anime** (inspired by Kyoto Animation / high-end contemporary Japanese textbook art).
- **Linework:** Crisp, fine dark-brown or deep-navy lineart (clean and uniform weight).
- **Shading & Lighting:** Clean cel-shading with soft, warm natural daylight gradients. Inviting, airy, high-readability palette (warm cream, soft sky blue, navy, tan, light wood).
- **Proportions:** Natural modern anime proportions and expressive, friendly eyes across **every** image in a lesson.

---

## 2. Hard Bans (Zero Exceptions)
1. **NO `img2img` / Colorized Textbook Traces:** Never trace, upscale, or colorize scanned *Minna no Nihongo* illustrations. Always generate **100% fresh original scenes** from text descriptions of the teaching situation (modern setting, modern props, zero copyright risk).
2. **NO Style Mixing Within a Lesson:** Never drop from modern anime into 1990s retro cartoons or **bald stick-figure / egg-head characters** (`renshuu-c*` and `mondai-*` MUST use the exact same modern anime style; use cute modern anime children for child/age scenes).
3. **NO Baked Text, Empty Speech Bubbles, or Scan Borders:** Never draw speech bubbles, `?` icons inside white bubbles, Japanese/English text, or black comic panel boxes inside the artwork. Keep illustrations clean and borderless — the web UI handles text and dialogue overlays.
4. **NO Glossy Plastic 3D / Over-Rendered AI Look:** Keep shading flat-cel + soft gradient, never shiny/airbrushed realism.

---

## 3. Recurring Main Cast Reference (Consistent Across Lessons 1–50)
Always reuse these exact character descriptions so characters stay recognizable across lessons:

| Character | Age / Role | Locked Visual Appearance |
|---|---|---|
| **Mike Miller** (`ミラー`) | Late 20s, American office worker (IMC) | Neat golden-blonde hair, friendly blue eyes, light-beige/tan tailored suit, white shirt, burgundy tie. |
| **Sato-san** (`佐藤`) | Mid-20s, Japanese office worker | Neat dark-navy/black shoulder-length bob hair, warm smile, dark-navy blazer, white blouse, navy skirt. |
| **Yamada-san** (`山田`) | Early 30s, Japanese office senior | Neat short black hair, sleek modern thin-frame glasses, light-grey suit, white shirt, navy tie, company ID badge. |
| **Santos** (`サントス`) | Early 30s, Brazilian office worker | Short dark wavy hair, neat mustache, warm tan skin, navy suit, white shirt, dark-blue tie. |
| **Karina** (`カリナ`) | Early 20s, Indonesian university student | Dark wavy shoulder-length hair, warm bright smile, neat cream cardigan or white collared blouse. |
| **Watt** (`ワット`) | Late 30s, British university professor | Wavy brown hair, neat mustache, round glasses, warm beige tweed jacket over light shirt & burgundy tie. |
| **Gupta** (`グプタ`) | Early 30s, Indian engineer/worker | Short black hair, warm brown skin, friendly expression, crisp light-blue button-up shirt & navy tie. |
| **Tawapon** (`タワポン`) | Mid-20s, Thai researcher/doctor | Neat black hair, modern rectangular glasses, crisp white lab coat over light-blue collared shirt. |
| **Schmidt** (`シュミット`) | Late 40s, German engineer | Neat silver-grey hair & tidy mustache, kind mature smile, dark navy suit, white shirt, deep red tie. |
| **Young Child / Kid** *(for age / family / `mondai` scenes)* | 5–8 yrs, modern anime child | Cute modern slice-of-life anime kid with natural hair and casual modern clothes (**NEVER** bald stick-figure). |

---

## 4. Standard Formats & Framing per Section

| Section | Aspect Ratio | Target Output | Framing & Background Rules |
|---|---|---|---|
| **`kaiwa`** (Dialogue Hero) | `16:9` | `1280×720` `.webp` | Borderless sunlit contemporary scene (modern Tokyo office, café, station, home). Medium-full shot showing clear action/gesture. |
| **`renshuu-b1 / b2 / b3`** (Portraits) | `1:1` | `512×512` `.webp` | Consistent chest-up bust portrait on a **clean soft warm-white / pastel circular-friendly backdrop** (`#F6F8FC` subtle gradient). Same head scale and lighting across all portraits — no awkward fade-out edges. *(Country flags/maps should be rendered by UI or clean minimal badge, not cramped pasted silhouettes.)* |
| **`renshuu-c*` & `mondai-*`** (Mini-Scenes) | `4:3` | `800×600` `.webp` | Clean borderless modern slice-of-life anime mini-scene showing the exact action/time-of-day clearly (e.g., greeting at night with moon/streetlights, morning sun, bowing colleagues, holding a blank name card). Zero empty speech bubbles. |

---

## 5. Reusable Prompt Templates (Copy & Fill)

### A. `kaiwa` Scene (`16:9`)
```text
Modern Japanese slice-of-life anime illustration (Kyoto Animation / high-end contemporary Japanese textbook style), matching docs/art-bible/lesson-style-ref-kaiwa.jpg.
Crisp fine dark-brown/navy lineart, clean cel-shading with soft warm natural daylight, expressive natural anime faces, cohesive airy palette.
Scene: [DESCRIBE CONTEMPORARY SETTING + EXACT CHARACTERS FROM CAST TABLE + CLEAR ACTION/GESTURE].
16:9 medium-full shot, borderless, clean background depth so characters pop clearly at web-card size.
Strictly NO 1990s retro cartoon style, NO glossy 3D AI look, NO text, NO speech bubbles, NO comic panel borders, NO watermarks.
```

### B. `renshuu-b*` Character Portrait (`1:1`)
```text
Modern Japanese slice-of-life anime bust portrait (Kyoto Animation / contemporary Japanese textbook style), matching docs/art-bible/lesson-style-ref-kaiwa.jpg.
Crisp fine lineart, clean cel-shading, soft warm lighting, consistent chest-up framing centered in a 1:1 square.
Character: [CHARACTER DESCRIPTION FROM CAST TABLE], friendly natural expression facing slightly toward viewer.
Background: Clean soft pale warm-white/sky tint (#F6F8FC) with zero clutter.
Strictly NO text, NO speech bubbles, NO harsh cut-off borders, NO 1990s cartoon look, NO glossy 3D realism.
```

### C. `renshuu-c*` & `mondai-*` Mini-Scene (`4:3`)
```text
Modern Japanese slice-of-life anime mini-scene (Kyoto Animation / contemporary Japanese textbook style), matching docs/art-bible/lesson-style-ref-kaiwa.jpg.
Crisp fine lineart, clean cel-shading, warm approachable colors, clear storytelling pose so the language situation reads instantly without words.
Scene: [DESCRIBE ACTION, TIME OF DAY, AND CHARACTERS FROM CAST TABLE — USE CUTE MODERN ANIME KIDS FOR CHILD SCENES].
4:3 clean borderless illustration.
Strictly NO bald stick-figures, NO 1990s retro textbook cartoons, NO empty speech bubbles, NO text, NO black panel borders.
```
