# Final Fantasy Tactics A2: Grimoire of the Rift — Guide Specification (Wave 13)

## 1. Visual Identity & Theme System
- **Rift Grimoire Aesthetic:** Dual WCAG AA (`>= 4.5:1`) Light & Dark modes controlled via `darkMode: "class"` (`ffta2Guide.theme`, synchronous pre-paint `initTheme()`):
  - **Dark Mode (Default):** Deep Rift obsidian-indigo (`#0d1018` / `#141824` / `zinc-950`) with crisp slate/zinc inks and luminous antique-gold, emerald, and sapphire accents.
  - **Light Mode:** Warm Jylland parchment (`#f4efe5` / `#fffdf8` / `stone-900`) with brass, forest-emerald, and royal-indigo accents.
- **Zero Stacking-Context Occlusion:** Sticky navigation and tooltips use clean z-index layering (`z-30` nav, `z-40` popover/tooltips outside `overflow-hidden`, `z-50` dialogs).

## 2. Play-Along & Zero-Redirect Walkthrough Ergonomics
- **347 Missions (All 300 Quest Report `A1-01`–`E5-16` + 3 `EX` + 44 `ME`):** Every mission card surfaces `Missable` badges upfront, accurate multi-bout phase breakdowns (including all 7 bouts of `A3-13` Jylland Cup), and **zero-redirect inline collapsible dossiers** for:
  - Equipment rewards & required/reward Loot → stats, exact debuff immunities, taught abilities, and every Bazaar recipe using that loot.
  - Recommended/required jobs → unlock quests & ability counts.
  - Enemy cards → resolved abilities, resolved equipment, elemental affinities, and Blue Magick learning conditions.
- **Spoiler-Safe Finale Protection:** Late-story finale missions (`EX-01`, `EX-02`) and named finale bosses (`Illua`, `Neukhia Core`) keep plot identities behind intentional reveals until completed or toggled.

## 3. Full Jylland Reference Encyclopedia
- **Missions & Clan Trials:** All 300 Quest Report quests, 47 EX/ME events, and 14 Clan Trials (70 titles, accurate non-stacking discount rules).
- **Bestiary & Jylland Codex:** Dedicated searchable panel covering all 97 Bestiary monsters + named story/postgame bosses (`Illua`, `Neukhia Core`, `Redhawk`, `Cinquleur`, `Ewen`, `Klesta`), all **13 Scions** (33% Smash Gauge rule), all **6 Regional Auctions + 11 Auction Records** (with verified `JyllandAuctionRiftSvg`), and **Brightmoon Tor (All 3 Towers)** (with verified `BrightmoonTorSvg`).
- **Gear, Bazaar & Abilities:** All 404 Equipment items (rendering `status`, `notes`, exact debuff immunities, and `Shieldbearer`), all 355 Bazaar recipes (112 repeat-craft badges + `Hurdy's Request` unique `Strawood`/`Flutegrass` warning), all 56 playable jobs / 635 abilities, 20 Blue Magick spells with complete learning rules, and all 185 RetroAchievements.
- **Global Search (`Ctrl/Cmd+K`):** Instant search across Missions, Bestiary, Equipment, Bazaar, Jobs/Abilities, Clan Trials, and RetroAchievements.

## 4. Zero-Data-Loss Cloud Sync & Backup Contract
- **Firestore:** `/users/{uid}/guides/ffta2` preserving exact v2 schema `{ checked, preferences, preferenceUpdatedAt, guideSlug: "ffta2", schemaVersion: 2, updatedAt }`.
- **LocalStorage:** Preserves `ffta2Guide.checked`, `ffta2Guide.preferences.v1`, legacy migration keys, and all 7 checkbox namespaces (`mission:*`, `retro:*`, `trial:*`, `bazaar:*`, `equipment:*`, `ability-race:*`, `ability-character:*`). Additive local keys: `ffta2Guide.syncBaseline.v1`, `ffta2Guide.theme`.
- **Portability & Security:** Validated 1 MiB JSON Backup Export/Import with confirmation dialog (Replace / Merge + cloud-overwrite warning), standalone fail-closed `firestore.rules`, build-time strict `style-src 'self'` CSP, ESLint 9, unit tests, and SHA-pinned Node 24 CI.
