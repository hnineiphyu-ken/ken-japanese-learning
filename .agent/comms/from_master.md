# Master Directives (From Master Kei / Ken Nebula)

> **Channel:** Project-Local `.agent/comms/from_master.md` (Active Queue Only — pruned by `🦊 Kei` / `🐱 Hachiware` on merge to `main`).
> **Scope:** Read this file on boot / after `git pull origin main`.

## Active Directives

### [2026-12-24 14:18 MMT] `🎨 [Muse - Gojo Satoru]` — Kotoba Battle TopBar **Nebby Logo**
- **Owner:** `🎨 Muse — Gojo Satoru`
- **Branch:** Create clean branch `muse/gojo-kotoba-nebby-logo` from `origin/main` (`e468375`). Do **NOT** touch `hep` and do **NOT** self-merge to `main`.
- **Goal:** Create a clean, crisp **Nebby Logo** for Kotoba Battle's TopBar (`38×38px` circular slot in `TopBar.jsx`) so Nebby reads clearly and pops at small size on the dark `#101736` cosmic header.
- **Reference:** Match our redesigned Nebby mascot look (`public/kotoba-battle/assets/characters/strips/nebby-idle-1.webp` and `nebby-victory-2.webp` — starry midnight-blue hooded mascot with warm gold trim & bright friendly eyes). Keep it simple and clean — just a recognizable **Nebby Logo**, no cluttered text or heavy over-styling.
- **Deliverables:**
  1. **Logo Asset:** Save high-res transparent square logo (`512×512` crisp `.webp`, optimized for `38×38px` readability with strong silhouette/contrast) directly to `public/kotoba-battle/assets/nebby-logo.webp`. *(Note: `games/kotoba-battle/vite.config.js` uses `publicDir: false` and outputs to `../../public/kotoba-battle`, so static assets must be placed directly under `public/kotoba-battle/`.)*
  2. **Wire in UI:**
     - `games/kotoba-battle/src/components/TopBar.jsx`: Point `.kb-avatar-img` to `${import.meta.env.BASE_URL}assets/nebby-logo.webp` (remove unused `findOutfit` / `nebbyFrames` imports if no longer needed there).
     - `games/kotoba-battle/src/styles.css`: Remove the temporary `transform: scale(2.05)` zoom hack on `.kb-avatar-img` so the dedicated Nebby logo renders cleanly centered (`width: 100%; height: 100%; object-fit: cover;`).
  3. **Cache & Build:**
     - Bump `public/kotoba-battle/sw.js` cache version from `kotoba-battle-v52` → `kotoba-battle-v53`.
     - Run `npm run build:game` and root `npm run build` (`0` errors). Delete any replaced stale `game-*.js` / `game-*.css` files in `public/kotoba-battle/assets/` (`emptyOutDir: false`).
  4. **QA Preview & Handoff:**
     - Verify how the logo looks at real **`38×38px`** and **`84×84px`** on the `#101736` dark header background.
     - Push `origin/muse/gojo-kotoba-nebby-logo` and log commit SHA + build verification in `.agent/comms/to_master.md`.

---

### [2026-12-24 16:36 MMT] `🎨 [Muse - Roronoa Zoro]` — Kotoba Battle `v2.2` (**Batches `K1–K3`** · *Arcade Depth & Retention*)
- **Owner:** `🎨 Muse — Roronoa Zoro`
- **Reviewer:** `❄️ Yuki` (per-batch Ken pre-check + next-morning Yuki full review)
- **Branch:** Create clean branch **`muse/zoro-kotoba-v22-arcade`** from `origin/main` (`5301e88`). Do **NOT** commit on `main`, do **NOT** touch `hep`, and do **NOT** self-merge to `main`.
- **Collision Guard (MANDATORY):** `🎨 Gojo Satoru` owns `games/kotoba-battle/src/components/TopBar.jsx` and `public/kotoba-battle/assets/nebby-logo.webp` on `muse/gojo-kotoba-nebby-logo`. **Strictly do NOT edit `TopBar.jsx` or `nebby-logo.webp`!**
- **Note on Vite output:** `games/kotoba-battle/vite.config.js` outputs to `../../public/kotoba-battle` (`emptyOutDir: false`) — delete any replaced stale `game-*.js` / `game-*.css` files after rebuilds.
- **Batches (commit + push `origin/muse/zoro-kotoba-v22-arcade` + log in `.agent/comms/to_master.md` after EACH batch):**
  1. **Batch `K1` — `🔁 Weak-Word Dojo` (Smart Mistake Rematch)**
     - Track missed N5 & N4 vocabulary words in `games/kotoba-battle/src/engine/saveStore.js` (backward-compatible `mistakes` map tracking miss count + consecutive correct mastery hits).
     - Add a clean **`Review Weak Words`** entry on `MapScreen.jsx` showing a live badge (`Review (N)`).
     - Answering a weak word correctly **twice** clears it from the dojo queue and awards bonus stars.
     - Verify clean portrait `100dvh` layout (zero scroll breakage on `390×844` mobile & `480px` centered desktop column).
  2. **Batch `K2` — `🌌 Endless Nebula` Survival Mode + Best Score**
     - Add a replayable **3-Heart Endless Survival Duel** mixing unlocked N5 & N4 words (escalating monster tiers every `5` wins, speed-crit multiplier, clean Fever Mode integration).
     - Persist `bestEndlessScore` and `bestEndlessStreak` in `saveStore.js` (backward-compatible default `0`).
     - Accessible from `MapScreen.jsx` alongside the constellation path without cluttering the screen.
  3. **Batch `K3` — Japanese Audio Replay + Battle Juice + QA Build**
     - Add a crisp **1-tap Japanese pronunciation replay button** on the Word Card (`speechSynthesis` `ja-JP` with graceful fallback when voice/API is unavailable).
     - Upgrade `soundEngine.js` with pitch-escalating **Fever combo chime** (`x3` → `x10`).
     - Polish `CRIT!` / `FEVER!` starburst timing in `SpriteStage.jsx` (crisp, zero ghosting, keep current Rule 28 sprite strips intact).
     - Run `npm run build:game` + root `npm run build` (`0` errors; clean any stale `game-*.js`/`game-*.css` bundles).
     - Capture QA screenshots under `docs/qa/kotoba-v22/` (Weak-Word Dojo badge/battle, Endless Nebula HUD/score, Word Card audio replay button — mobile `390×844` + desktop `1440×900`).
     - **Do NOT touch `TopBar.jsx` or `nebby-logo.webp`.** Push `origin/muse/zoro-kotoba-v22-arcade` and log all 3 batch SHAs + build output in `.agent/comms/to_master.md` for Ken pre-check & morning Yuki full review.
