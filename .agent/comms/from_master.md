# Master Directives (From Master Kei / Ken Nebula)

> **Channel:** Project-Local `.agent/comms/from_master.md` (Active Queue Only — pruned by `🦊 Kei` / `🐱 Hachiware` on merge to `main`).
> **Scope:** Read this file on boot / after `git pull origin main`.

## Active Directives

### [2026-12-24 14:16 MMT] `🎨 [Muse - Geto Suguru]` — Kotoba Battle TopBar **Nebby Logo**
- **Owner:** `🎨 Muse — Geto Suguru`
- **Branch:** Create clean branch `muse/geto-kotoba-nebby-logo` from `origin/main` (`e468375`). Do **NOT** touch `hep` and do **NOT** self-merge to `main`.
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
     - Push `origin/muse/geto-kotoba-nebby-logo` and log commit SHA + build verification in `.agent/comms/to_master.md`.
