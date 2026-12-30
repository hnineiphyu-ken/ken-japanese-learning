# Master Directives (From `❄️ Yuki` / Ken Nebula) — Lesson Illustrations (Modern Anime Style)

> **Issued:** `2026-12-30 16:24 MMT`
> **Owner:** `🎨 Muse — Gojo Satoru`
> **Reviewer:** `❄️ Yuki` & `👩‍💻 Ken Nebula`
> **Repo & Branch:** `https://github.com/hnineiphyu-ken/ken-japanese-learning.git` · create clean branch **`muse/gojo-lesson1-modern-anime`** from `origin/main` (`fe36fb8`).
> **Hard Rules:** Personal Git identity ONLY (`Ken Nebula <hnineiphyucu@gmail.com>`). Do **NOT** touch `hep` and do **NOT** self-merge to `main`.

---

## Active Directive — Regenerate Lesson 1 Illustrations in Locked Modern Anime Style

Ken reviewed the previous Lesson 1 draft contact sheet and rejected the mixed styles (1990s *Minna no Nihongo* colorized trace in `kaiwa`, inconsistent portraits, and bald 90s stick-figures + empty speech bubbles in `renshuu-c*` / `mondai-*`).

Ken has **approved** our new **Modern Slice-of-Life Anime** style anchor:
- **Visual Reference:** `docs/art-bible/lesson-style-ref-kaiwa.jpg`
- **Style Guide & Cast Lock:** `docs/art-bible/LESSON-ILLUSTRATION-STYLE-GUIDE.md`

### Execution Plan (2-Gate Workflow — No Wasted Bulk Work)

#### Gate 1 — Style & Consistency Pilot (6 Images FIRST, Wait for Ken/Yuki Approval)
Read `docs/art-bible/LESSON-ILLUSTRATION-STYLE-GUIDE.md` and inspect `docs/art-bible/lesson-style-ref-kaiwa.jpg` first. Then generate **fresh (zero `img2img` trace)** pilot assets in **one unified modern anime style**:
1. **`kaiwa`** (`16:9`, `1280×720` `.webp`) — Use or match `docs/art-bible/lesson-style-ref-kaiwa.jpg` directly (Sato, Yamada, Mike Miller in sunlit modern Tokyo office).
2. **`renshuu-b` Portraits (3 samples, `1:1`, `512×512` `.webp`)** — `Mike Miller`, `Sato-san`, `Santos` (consistent chest-up crop, clean `#F6F8FC` backdrop, same cel-shaded linework & lighting).
3. **`renshuu-c` / `mondai` Mini-Scenes (2 samples, `4:3`, `800×600` `.webp`)** —
   - One **time-of-day greeting** scene (`mondai-2-rei-1`: evening/night greeting under moonlight & warm streetlamp with two modern anime characters — **NO bald stick-figures**, **NO empty speech bubbles**).
   - One **age/child** scene (`renshuu-c2` or `mondai-2-2`: friendly adult talking with a cute modern anime child — **NO 90s bald baby**).
4. **Save a labeled 6-image QA Contact Sheet** (`docs/qa/lesson-01/pilot-contact-sheet.png`), push to `origin/muse/gojo-lesson1-modern-anime`, and report in `.agent/comms/to_master.md` for Ken/Yuki sign-off.

#### Gate 2 — Full Lesson 1 Set (ONLY After Gate 1 Sign-Off)
- Complete the remaining Lesson 1 portraits (`b1–b3`) and mini-scenes (`c1–c3`, `mondai-2-*`) using the exact approved Gate 1 style & cast lock.
- Output optimized `.webp` files cleanly, wire into Lesson 1 UI if requested, run `npm run build` (`0` errors), and report in `.agent/comms/to_master.md`.
