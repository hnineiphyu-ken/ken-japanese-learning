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
Always reuse these exact character descriptions so characters stay recognizable across lessons. Ages/roles are textbook canon from repo lesson data (`src/data/exercises/n5/lesson-1.js` characters, Lesson 3 Maria 37, Lesson 7 Kimura 29) — corrected 2026-12-31 (MED group A); do not regress to the old approximate ages.

| Character | Age / Role | Locked Visual Appearance |
|---|---|---|
| **Mike Miller** (`ミラー`) | **28**, American IMC company employee | Neat golden-blonde hair, friendly blue eyes, light-beige/tan tailored suit, white shirt, burgundy tie. |
| **Sato-san** (`佐藤`) | **29**, Japanese company employee | Neat dark-navy/black shoulder-length bob hair, warm smile, dark-navy blazer, white blouse, navy skirt. |
| **Yamada-san** (`山田`) | **38**, Japanese bank/company employee | Mature adult face (near forty, never a student lookalike), neat short black side-parted hair, thin rectangular glasses, light-grey suit, white shirt, navy tie, blank company ID badge on lanyard. Must stay clearly distinct from 19-year-old Tawapon. |
| **Santos** (`サントス`) | **39**, Brazilian company employee (ブラジルエアー) | Short dark wavy hair, neat mustache, warm tan skin, navy suit, white shirt, dark-blue tie. |
| **Maria Santos** (`マリア`) | **37**, Brazilian housewife | Mature woman, **very long wavy dark-brown hair past the chest** (Lesson 16 teaching point: 髪が 長い), rust wrap blouse + cream cardigan. Never short hair, never drawn ~25. |
| **Karina** (`カリナ`) | **24**, Indonesian student (富士大学) | Dark wavy shoulder-length hair, warm bright smile, neat cream cardigan or white collared blouse. |
| **Watt** (`ワット`) | **45**, British professor (さくら大学の 先生) | Middle-aged: wavy brown hair with grey streaks, round glasses, grey-flecked mustache, mature broader face, warm beige tweed jacket, white shirt, burgundy tie. Must stay clearly distinct from young blond Miller. |
| **Gupta** (`グプタ`) | **42**, Indian IMC employee | Middle-aged: warm brown skin, short black hair with grey at the temples, fuller mature face, light stubble, crisp light-blue button-up shirt & navy tie. Never drawn in his twenties. |
| **Tawapon** (`タワポン`) | **19**, Thai **student** | Youthful teenage student: messy black hair, teal hoodie + backpack strap, no glasses. **NO lab coat, NO suit, never a doctor/researcher** — the doctor is Wang (below). |
| **Schmidt** (`シュミット`) | **52**, German company employee (パワー電気) | Neat silver-grey hair & tidy mustache, kind mature smile, dark navy suit, white shirt, deep red tie. |
| **Kimura-san** (`木村`) | **29**, Japanese company employee | Brown ponytail, green blazer, white blouse. |
| **Lee** (`イー`) | **35**, Korean researcher (AKC) | Adult professional woman, long straight black hair in a low ponytail, sage-green blazer over cream blouse. (Lesson 1 練習C2 name-confirmation: イーです。) |
| **Wang** (`ワン`) | **29**, Chinese **doctor** (神戸病院) | Mature adult professional, neat short black side-parted hair, white doctor's coat over light-blue shirt, stethoscope. Must stay clearly distinct from 19-year-old student Tawapon. |
| **Watanabe-san** (`渡辺`) | Japanese company employee (age not stated in repo lesson data) | Dark suit, teal/green tie, grey at the temples, no glasses. |
| **Boy Kid / Girl Kid** *(for age / family / `mondai` scenes)* | **5–8 yrs**, modern anime children | Boy: round chubby cheeks, large head proportion, short messy dark-brown hair, light-blue T-shirt with one small white star. Girl: chin-length bob + bangs, pink clip/cardigan. Clearly small children, never teenagers (**NEVER** bald stick-figure). |

---

## 4. Standard Formats & Framing per Section

| Section | Aspect Ratio | Target Output | Framing & Background Rules |
|---|---|---|---|
| **`kaiwa`** (Dialogue Hero) | `16:9` | `1280×720` `.webp` | Borderless sunlit contemporary scene (modern Tokyo office, café, station, home). Medium-full shot showing clear action/gesture. |
| **`renshuu-b1 / b2 / b3`** (Portraits) | `1:1` | `512×512` `.webp` | Consistent chest-up bust portrait on a **clean soft warm-white / pastel circular-friendly backdrop** (`#F6F8FC` subtle gradient). Same head scale and lighting across all portraits — no awkward fade-out edges. *(Country flags/maps should be rendered by UI or clean minimal badge, not cramped pasted silhouettes.)* |
| **`renshuu-c*` & `mondai-*`** (Mini-Scenes) | `4:3` | `800×600` `.webp` | Clean borderless modern slice-of-life anime mini-scene showing the exact action/time-of-day clearly (e.g., greeting at night with moon/streetlights, morning sun, bowing colleagues, a polite name-confirmation conversation with empty hands (no cards or paper props)). Zero empty speech bubbles. |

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
