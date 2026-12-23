# Master Directives (From Master Kei / Ken Nebula)

> **Channel:** Project-Local `.agent/comms/from_master.md` (Active Queue Only — pruned by `🦊 Kei` / `🐱 Hachiware` on merge to `main`).
> **Scope:** Read this file on boot / after `git pull origin main`.

## Active Directives

### Directive #1 — Kotoba Battle N4 Aurora Galaxy Art (Phase B · 100 Frames in 3 Batches)
- **Owner:** `🎨 Muse — Roronoa Zoro`
- **Branch:** Create a clean branch `muse/zoro-kotoba-n4-art` from `origin/main` (NEVER commit directly to `main`).
- **Pre-Flight:** `git pull origin main` first. Kotoba Battle N4 Aurora Galaxy (`Planets 26–50`, Lessons 26–50, `918` vocab entries) is already live on `main` using safe N5 placeholder fallbacks gated behind `N4_ART_READY = false` in `games/kotoba-battle/src/stage/spriteManifest.js`.
- **Target Output Dir:** `public/kotoba-battle/assets/characters/strips/` *(NOTE: `games/kotoba-battle/vite.config.js` sets `publicDir: false` — write `.webp` strips directly to `public/kotoba-battle/assets/characters/strips/`, then run `npm run build:game` for JS/CSS bundle sync).*

#### Rule 28 Technical Spec (Mandatory for ALL 100 Frames)
- **Format:** `.webp`, `256×256` transparent cells, character grounded bottom-center, uniform scale matching N5 strips (`star-slime`, `nebby`).
- **Clean Cutout:** Zero chroma fringe, zero halo, zero stray pixels.
- **QA Gate (Per Batch):** Render a Dark-Space `#0E1329` contact sheet preview after every batch to verify silhouette clarity, facing direction, and frame-to-frame consistency before moving to the next batch.
- **Facing Rules:**
  - All 5 N4 Monsters (`kaze`, `ame`, `kage`, `tetsu`, `tsuki`): **facing LEFT** (toward Nebby).
  - Nebby `Aurora Sage` (`nebby-aurora-sage`): **facing RIGHT** (toward enemy), except `hurt` recoil leans left.

#### 3-Batch Execution Plan (Total: 100 `.webp` strip frames)

- **Batch 1 (34 frames) — Wind & Rain Tiers (`kaze` + `ame`):**
  1. **`kaze` (Kaze — Wind Sprite, Ch.6 P26–30, Aurora Teal `#14b8a6` / `#5eead4`) — 17 frames:**
     - `kaze-devil-idle-{1..4}.webp` (4f)
     - `kaze-devil-attack-{1..3}.webp` (3f)
     - `kaze-devil-hurt-{1..2}.webp` (2f)
     - `kaze-devil-defeat-{1..2}.webp` (2f)
     - `kaze-devil-victory-{1..3}.webp` (3f)
     - `kaze-friend-happy-{1..3}.webp` (3f)
  2. **`ame` (Ame — Rain Spirit, Ch.7 P31–35, Aurora Cyan-Blue `#0284c7` / `#7dd3fc`) — 17 frames:**
     - `ame-devil-idle-{1..4}.webp` (4f)
     - `ame-devil-attack-{1..3}.webp` (3f)
     - `ame-devil-hurt-{1..2}.webp` (2f)
     - `ame-devil-defeat-{1..2}.webp` (2f)
     - `ame-devil-victory-{1..3}.webp` (3f)
     - `ame-friend-happy-{1..3}.webp` (3f)
  - *Batch 1 QA:* Dark-Space `#0E1329` contact sheet + commit on `muse/zoro-kotoba-n4-art`.

- **Batch 2 (34 frames) — Shadow & Citadel Tiers (`kage` + `tetsu`):**
  3. **`kage` (Kage — Shadow Fox, Ch.8 P36–40, Aurora Indigo `#4f46e5` / `#a5b4fc`) — 17 frames:**
     - `kage-devil-idle-{1..4}.webp` (4f), `kage-devil-attack-{1..3}.webp` (3f), `kage-devil-hurt-{1..2}.webp` (2f), `kage-devil-defeat-{1..2}.webp` (2f), `kage-devil-victory-{1..3}.webp` (3f), `kage-friend-happy-{1..3}.webp` (3f)
  4. **`tetsu` (Tetsu — Astral Clockwork Knight, Ch.9 P41–45, Aurora Amber-Gold `#d97706` / `#fcd34d`) — 17 frames:**
     - `tetsu-devil-idle-{1..4}.webp` (4f), `tetsu-devil-attack-{1..3}.webp` (3f), `tetsu-devil-hurt-{1..2}.webp` (2f), `tetsu-devil-defeat-{1..2}.webp` (2f), `tetsu-devil-victory-{1..3}.webp` (3f), `tetsu-friend-happy-{1..3}.webp` (3f)
  - *Batch 2 QA:* Dark-Space `#0E1329` contact sheet + commit on `muse/zoro-kotoba-n4-art`.

- **Batch 3 (32 frames + Wire, Build & Handoff) — Final Boss `tsuki` + Nebby `Aurora Sage`:**
  5. **`tsuki` (Tsuki — Lunar Phoenix/Owl N4 Final Boss, Ch.10 P46–50, Aurora Emerald-Gold `#10b981` / `#f6c453`) — 17 frames:**
     - `tsuki-devil-idle-{1..4}.webp` (4f), `tsuki-devil-attack-{1..3}.webp` (3f), `tsuki-devil-hurt-{1..2}.webp` (2f), `tsuki-devil-defeat-{1..2}.webp` (2f), `tsuki-devil-victory-{1..3}.webp` (3f), `tsuki-friend-happy-{1..3}.webp` (3f)
  6. **`nebby-aurora-sage` (Nebby `🌌 Aurora Sage` Signature N4 Outfit, P50 unlock) — 15 frames (facing right, hurt recoil left):**
     - `nebby-aurora-sage-idle-{1..4}.webp` (4f)
     - `nebby-aurora-sage-attack-{1..3}.webp` (3f)
     - `nebby-aurora-sage-hurt-{1..2}.webp` (2f)
     - `nebby-aurora-sage-victory-{1..3}.webp` (3f)
     - `nebby-aurora-sage-defeat-{1..3}.webp` (3f)
  - **Wire & Build Steps:**
    1. Flip `export const N4_ART_READY = true;` in `games/kotoba-battle/src/stage/spriteManifest.js`.
    2. Bump `public/kotoba-battle/sw.js` cache name from `kotoba-battle-v50` to `kotoba-battle-v51`.
    3. Run `npm run build:game` and root `npm run build` — verify 0 errors and all 100 `.webp` frames exist in `public/kotoba-battle/assets/characters/strips/`.
    4. Push branch `origin/muse/zoro-kotoba-n4-art` (do NOT self-merge to `main`).
    5. Log commit SHAs, verification output, and QA contact sheet previews in `.agent/comms/to_master.md` for `🐱 Hachiware` / `🦊 Kei` review.
