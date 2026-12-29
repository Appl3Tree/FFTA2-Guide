# FFTA2-Guide (Wave 13) — QA & Verification Report

## 1. Automated Verification Gates

| Gate | Command | Result |
| --- | --- | --- |
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | **PASS** — `0` errors |
| ESLint | `npm run lint` (`eslint .`) | **PASS** — `0` errors, `0` warnings (verified on NTFS `FFTA2-Guide` + GitHub Actions CI) |
| Unit Tests | `npm test` (`node --experimental-strip-types --test test/*.test.mjs`) | **PASS** — `32 / 32` tests passing across `9` suites (v2 backup round-trip, 1 MiB UTF-8 byte cap, 4,000 checked-key cap, 4,000-char `notes.playthrough` cap, 200 preference-key cap, prototype-pollution & `^__.*__$` key rejection, rule-constrained preference validation, 3-way sync conflict reconciliation, cross-account & signed-out dirty baseline protection, timestamp-based preference merge with newest-200 eviction) |
| Data Integrity Audit | `npm run audit:data` | **PASS** — `0` actionable findings (`347` canonical missions, `635` abilities, `404` equipment, `111` mission-linked RetroAchievements) |
| App Consistency Audit | `npm run audit:app` | **PASS** — `0` findings (`355` Bazaar recipes, `97` bestiary entries, `204` exact Nintendo DS loot entries, `100%` `MISSION_LOOT_REWARD_INDEX` parity, `185` RetroAchievements, `14` Clan Trials, `20` Blue Magick spells) |
| Bazaar Repeat-Craft Audit | `npm run audit:bazaar:repeat-craft` | **PASS** — `0` findings (`112` repeat-craft results) |
| Mission Completeness Audit | `npm run audit:missions:complete` | **PASS** — `0` findings (`300` Quest Report + `47` EX/ME = `347` missions with guidance) |
| Mission Details Audit | `npm run audit:missions:details` | **PASS** — `0` findings (`254` combat + `93` non-combat, `73` curated overrides) |
| RetroAchievements Audit | `npm run audit:retroachievements` | **PASS** — `0` findings (`185` achievements, `47` linked missions) |
| Mission Logic Audit | `npm run audit:missions` | **PASS** — `0` findings (`258` with Law, `255` with Strategy) |
| Production Build + SPA Fallback | `npm run build` (`vite build` + `dist/404.html`) | **PASS** — clean build (`checklistScopeIds` `0.46 kB`, `RetroAchievementsPanels` `6.78 kB` decoupled from `encyclopedia-data`, `lootCatalog` decoupled from `missions-data`) |
| Production Dependency Audit | `npm audit --omit=dev` | **PASS** — `0` vulnerabilities |

## 2. Real Headless Chromium QA (Light & Dark Modes)

Tested against production `vite preview` (`dist/`) in managed headless Chromium across all 3 required viewports:

| Viewport | Theme | Routes Verified | Horizontal Overflow | Console / Page Errors |
| --- | --- | --- | --- | --- |
| Desktop (`1440×900`) | Light & Dark | `#guide`, `#missions` (Story Route + Index), `#codex` (Bestiary, Consumables & Loot, Auction House, Brightmoon Tor, Difficulty & Loot Rules), `#collection`, `#challenges` | `0px` (`1440 === 1440`) | `0` (`0` page errors, `0` failed local requests) |
| Tablet (`768×1024`) | Light & Dark | `#missions`, `#collection`, `#codex` | `0px` (`768 === 768`) | `0` |
| Mobile (`390×844`) | Light & Dark | `#missions`, `#collection`, `#codex`, `#challenges` | `0px` (`390 === 390`) | `0` |

### Interactive Flows Verified in Browser
- **Story Route (Play Order):** Verified `22 Story Missions (23 Battles — D4-16 is a 2-part sequence)` counter, `39+` live checkboxes including `EX-01` & `EX-02` out of the box, `ME-08` Flutegrass cutoff banner at `D4-01`, and `D4-07` pre-finale Judge cutoff before `E5-16`.
- **Progress Persistence & Resume:** Checked `A1-01`, verified `"Resume Next Story Mission (A1-06)"` expands `A1-06` in accordion mode while keeping its completion checkbox visible and avoiding sticky-header occlusion, and confirmed `A1-01` checked state persisted across full page reload.
- **Personal Playthrough Notes:** Typed notes in the 4,000-char scratchpad, blurred to flush debounced save, reloaded page, and confirmed persistence in `ffta2Guide.preferences.v1` with timestamped `updatedAt`.
- **Spoiler-Safe Mode Parity:**
  - Expanding `EX-01` keeps boss identity hidden while surfacing the missable battlefield treasure chest & Law cutoff upfront.
  - Searching `"Neukhia"` in `Ctrl+K` Global Search hides `Neukhia` / `Neukhia Pod` / `Neukhia Wisp` behind the spoiler toggle in Bestiary.
- **Global Search (`Ctrl+K`) Deep Linking:** Searched `"Handkerchief"`, switched to `Consumables & Loot (1)`, clicked **Open Codex**, and verified immediate navigation to `#codex` with `Consumables & Loot (223)` active and `Handkerchief` (`Removes Oil`) visible.
- **Backup Dialog:** Opened via header button, verified Export/Import UI, dismissed cleanly via `Escape`.

### Custom Inline SVG Visual Inspection (Light & Dark Modes)
- **`JyllandAuctionRiftSvg`** (`Auction House` tab): Visually inspected Desktop Light & Dark screenshots — crisp contrast, zero overlapping text, zero clipped viewBoxes, no border crowding (`Cinquedea · Faerie Shoes`, `Templar Shield · Fortune`), verified `Step 1 · Region Master (5× 1st Place) → Step 2 · Champions for Life → Step 3 · Artifact Grand Prizes` and `every 240-day year (220d rest)`.
- **`BrightmoonTorSvg`** (`Brightmoon Tor` tab): Visually inspected Desktop Light & Dark screenshots — crisp 3-tower layout (Graszton / Aisenfield / Zellea), Watch levels, Floor 3 gap urn paths, Tear stats, Moon Maiden, and Essential Tower Rules with zero text overlap or clipping.
