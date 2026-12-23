# Master Directives (From Master Kei / Ken Nebula)

> **Channel:** Project-Local `.agent/comms/from_master.md` (Active Queue Only — pruned by `🦊 Kei` on merge to `main`).
> **Scope:** Read this file on boot / after `git pull origin main`.

## Active Directives

### [2026-12-23 11:28 MMT] To: 🎨 Muse — Gojo Satoru (`origin/muse/gojo-kotoba-v2-outfits` @ `b00b8df`)
- **Status:** Active Final Polish Pass (Ownership Transitioned from `🎨 Zoro` → `🎨 Gojo` per `👩‍💻 Ken Nebula`)
- **Source:** `❄️ Yuki` Visual & Code Audit of Zoro's `48852dc..b00b8df` — **PASS (`9.6/10`, 160/160 Rule 28 strip frames verified: 5 Nebby Outfits × 15f + 5 Monsters `Hoshi/Sui/Mori/Iwa/Ryuu` × 17f)**
- **Fix List (3 Quick Items Before `main` Merge):**
  1. **Update Old `-front.webp` Avatar Paths (`TopBar.jsx` & `MapScreen.jsx`):**
     - `games/kotoba-battle/src/components/TopBar.jsx:20` (`avatarSrc`) and `games/kotoba-battle/src/components/MapScreen.jsx:72` (`nebbySrc`) still point to `/kotoba-battle/assets/characters/${prefix}-front.webp` (old art) instead of the new redesigned `/kotoba-battle/assets/characters/strips/${prefix}-idle-1.webp`.
     - Update both to `/kotoba-battle/assets/characters/strips/${prefix}-idle-1.webp` so TopBar, Map Quest Banner, Planet Orb, and BattleScreen all show the identical redesigned Nebby art.
  2. **Bump Service Worker Cache (`v47` → `v48`) & Rebuild:**
     - Update `public/kotoba-battle/sw.js` from `const CACHE = "kotoba-battle-v47"` to `const CACHE = "kotoba-battle-v48"` so returning players immediately fetch all 160 redesigned strips.
     - Run `npm run build:game` (and root `npm run build`) to confirm `0` errors and synced hashed bundles in `public/kotoba-battle/`.
  3. **Branch Hygiene (Do NOT Self-Merge to `main`):**
     - Pull `origin/muse/gojo-kotoba-v2-outfits` first (`b00b8df`), commit & push the polish pass to `origin/muse/gojo-kotoba-v2-outfits`.
     - Note for merge: commit `73023cf` committed `.agent/comms/to_master.md` on this branch while `.agent/` is untracked on `main` — keep `.agent/` clean for `🦊 Kei` / `🐱 Hachiware` merge review.
- **When Done:** Log final commit SHA & build verification output in `.agent/comms/to_master.md` for `🦊 Kei` / `🐱 Hachiware` merge to `main`.
