# Master Directives (From `❄️ Yuki` / Ken Nebula) — Kotoba Battle `v2.2` Release Merge

> **Issued:** `2026-12-28 11:10 MMT`
> **Owner:** `🎨 Muse — Geto Suguru`
> **Reviewer:** `❄️ Yuki` (both `Gojo` `59008d4` and `Zoro` `0cedaa5` PASSED **`9.8/10`** review!)
> **Repo & Branch:** `https://github.com/hnineiphyu-ken/ken-japanese-learning.git` · merge into `main`
> **Hard Rules:** Personal Git identity ONLY (`Ken Nebula <hnineiphyucu@gmail.com>`). Do **NOT** touch `hep`.

---

## Active Directive — Combined Integration & Release Build (`Gojo` + `Zoro`)

1. Start clean on `main`: `git pull --ff-only origin main`.
2. **Merge `origin/muse/gojo-kotoba-nebby-logo` first (`d900e6e` / `59008d4`):**
   - Keep this current `.agent/comms/from_master.md`.
   - Keep Gojo's `games/kotoba-battle/src/components/TopBar.jsx`, `public/kotoba-battle/assets/nebby-logo.webp` (`57 KB`), and clean `.kb-avatar-img` sizing (`width: 100%; height: 100%; object-fit: cover;`, no `scale(2.05)` hack).
3. **Merge `origin/muse/zoro-kotoba-v22-arcade` second (`K1–K3`, `0cedaa5`):**
   - Resolve the tiny expected overlaps cleanly:
     - `games/kotoba-battle/src/styles.css`: keep **BOTH** Gojo's `.kb-avatar-img` fix AND Zoro's new Dojo / Endless / Audio CSS blocks.
     - `.agent/comms/to_master.md`: preserve concise combined summary for both Gojo & Zoro.
     - `public/kotoba-battle/assets/game-*.js` & `game-*.css` & `public/kotoba-battle/index.html`: regenerate fresh below.
4. **Service Worker & Clean Single Bundle:**
   - Bump `public/kotoba-battle/sw.js` cache version to **`kotoba-battle-v54`**.
   - Run **`npm run build:game`** and root **`npm run build`** (`0` errors).
   - Delete any duplicate stale `public/kotoba-battle/assets/game-*.js` / `game-*.css` files so only the **single freshly compiled pair** remains (`emptyOutDir: false`).
5. **Quick Sanity Verification:**
   - Confirm `TopBar.jsx` renders `assets/nebby-logo.webp` cleanly.
   - Confirm `DojoScreen` (Weak-Word Dojo + Dojo Gi sprites), `EndlessScreen` (3-Heart survival + Companion Shield + XP reward), and `AudioReplayButton` (anti-leak disabled on reverse MM→JP) boot with `0` console errors.
6. **Commit & Push `origin/main`**, then log the merge commit SHA, bundle filenames, and build check output in `.agent/comms/to_master.md`.
