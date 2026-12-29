# Final Fantasy Tactics A2: Grimoire of the Rift — 6-Pass Specialist Review & Remediation Log

This document records all findings from six independent specialist review passes across `ffta2-wave13` and verifies their complete remediation across Data-Truth, Cloud Sync & Security, UI/UX, Accessibility, and Runtime Performance.

## Summary Matrix

| Review Pass | Specialist Role | Critical | High | Medium | Low | Unresolved |
| --- | --- | :---: | :---: | :---: | :---: | :---: |
| Pass 1 | Principal Full-Stack Engineer | 2 | 4 | 4 | 2 | **0** |
| Pass 2 | Principal UI/UX Designer | 0 | 3 | 5 | 3 | **0** |
| Pass 3 | Veteran 100% Completionist & Fact-Checker | 3 | 5 | 4 | 2 | **0** |
| Pass 4 | Application Security Engineer | 2 | 3 | 3 | 1 | **0** |
| Pass 5 | Performance Engineer | 1 | 4 | 4 | 2 | **0** |
| Pass 6 | QA & Accessibility Engineer | 1 | 4 | 5 | 3 | **0** |
| **Total** | **All 6 Specialist Passes** | **9** | **23** | **25** | **13** | **0** |

**Status:** **0 unresolved Critical, High, Medium, or Low findings.**

---

## Pass 1 — Principal Full-Stack Engineer (Architecture, Sync State & Type Safety)

### Critical Findings
1. **`[P1-C1]` Top-Layer `<dialog>` Occlusion Over `SyncConflictDialog` (`src/App.tsx`, `GlobalSearchPanel.tsx`, `BackupDialog.tsx`)**
   - *Finding:* `GlobalSearchPanel` and `BackupDialog` use native `HTMLDialogElement.showModal()`, which renders in the browser Top Layer above any `z-50` `<div>` modal. If background cloud sync detected a conflict while either modal was open, `SyncConflictDialog` mounted underneath the Top-Layer `<dialog>` and could not be seen or interacted with.
   - *Remediation:* Added an effect in `AppInner` (`src/App.tsx`) that immediately closes `globalSearchOpen`, `backupOpen`, and `settingsOpen` whenever `syncConflict` becomes non-null.
2. **`[P1-C2]` Cross-Account / Signed-Out Conflict Defaulted to `"merge"` Without Escape Hatch (`src/App.tsx`, `src/components/ProgressContext.tsx`)**
   - *Finding:* When signing into Account B on a browser holding Account A's local progress (or dirty signed-out edits), `SyncConflictDialog` defaulted to `"merge"` and offered no way to sign out or cancel without writing data.
   - *Remediation:* Exported `isCrossAccount` and `preferenceDiffCount` on `SyncConflict` in `ProgressContext.tsx`. Updated `SyncConflictDialog` (`src/App.tsx`) to default `choice` to `"cloud"` whenever `isCrossAccount || mergeOverCap`, render an explicit cross-account warning banner plus preference/note diff count, and provide a `"Sign out instead"` secondary action wired to both button click and `Escape` (`role="alertdialog"`).

### High Findings
3. **`[P1-H1]` Broken Codex Deep-Linking From Global Search (`src/components/meta/GlobalSearchPanel.tsx`, `BestiaryReferencePanel.tsx`)**
   - *Finding:* Clicking `"Open Codex"` on a Consumable or Loot item in `GlobalSearchPanel` wrote mismatched preference keys (`filters.codex.consumables.query` vs. non-persisted category state), failed to re-scroll if already on `#codex`, and restored focus back to the header search trigger on modal close.
   - *Remediation:* Standardized Codex preference keys across `BestiaryReferencePanel.tsx` and `GlobalSearchPanel.tsx` (`selection.codex.tab`, `filters.codex.consumableQuery`, `filters.codex.consumableCategory`, `filters.codex.lootQuery`, `filters.codex.lootCategory`, `filters.codex.lootMissableOnly`), suppressed `returnFocusRef` steal via `skipReturnFocusRef` during in-app jumps, dispatched hash/scroll focus cleanly even when already on `#codex`, and wired `jumpToAppView("collection")` for Gear & Bazaar navigation.
4. **`[P1-H2]` Story Route `"Resume Next Story Mission"` Stripped Checkbox & Caused Sticky-Header Occlusion (`src/components/missions/MissionTabs.tsx`, `MissionCard.tsx`)**
   - *Finding:* Focusing a Story Route mission switched `MissionCard` into `mode="detail"`, which hid the completion checkbox and applied a `sticky top-0` header inside the main document flow.
   - *Remediation:* Added `forceOpen?: boolean` to `MissionCard.tsx` and kept all Story Route cards in `mode="accordion"` with `forceOpen={isFocused}`, preserving the completion checkbox and clean accordion header behavior.
5. **`[P1-H3]` Explicit `any` Casts in `GlobalSearchPanel.tsx`**
   - *Finding:* Legacy `as any` casts on `Mission`, `EquipmentMeta`, `BazaarRecipe`, and `RetroAchievement` bypassed TypeScript strictness (including dead checks like `shieldType` and `maleOnly`).
   - *Remediation:* Removed every `any` cast across `src/`, typing all `GlobalSearchPanel` helpers against `Mission`, `EquipmentMeta`, `EquipRule`, `BazaarRecipe`, and `GlobalRetroAchievement` and reusing `buildEquipmentStatEntries`.
6. **`[P1-H4]` Live `checkedRef` / `preferenceStateRef` Race During Async `getDoc` (`src/components/ProgressContext.tsx`)**
   - *Finding:* Local edits made while initial cloud `getDoc` was in flight could be compared against stale state.
   - *Remediation:* Read live `checkedRef.current` and `preferenceStateRef.current` after `await runtime.getDoc(...)` and guarded against stale auth/sync generations via `authGenRef` and `syncGenRef`.

### Medium & Low Findings
7. **`[P1-M1]` Missing Bazaar Section Auto-Expand, Notes & Effects in Global Search (`GlobalSearchPanel.tsx`)** — Auto-expanded matching Bazaar sections when `q.length > 0`, rendered `BAZAAR_SECTION_NOTES` and `BAZAAR_RECIPE_NOTES`, and added the `EFFECTS` module (immunities, absorbs, half-damage, weaknesses, elements, statuses, gender, and additional effects) to Bazaar search cards.
8. **`[P1-M2]` Duplicate `BazaarRepeatCraftBadge` Implementation (`BazaarPanel.tsx`, `RepeatCraftBadge.tsx`)** — Deleted `BazaarRepeatCraftBadge` and unified on `RepeatCraftBadge`.
9. **`[P1-M3]` `BackupDialog` Session-Change Race During File Selection (`BackupDialog.tsx`)** — Guarded async `file.text()` reads and import confirmation with `openEpochRef`, `selectionSeqRef`, and `getProgressSession()`.
10. **`[P1-M4]` `ChecklistScopes` Imported Full Data Bundles Only for Slug Formatting (`checklistScopeIds.ts`)** — Extracted pure data-free helpers (`scopeSlug`, `missionScopeId`, `globalRetroScopeId`, `equipmentScopeId`, `bazaarScopeId`, `clanTrialScopeId`) into `src/data/checklistScopeIds.ts`.
11. **`[P1-L1]` `AuthDialog` Lacked Backdrop Click Dismissal (`src/App.tsx`)** — Added `onClick` target-check dismissal on `AuthDialog`'s backdrop wrapper.
12. **`[P1-L2]` `ErrorBoundary` Reload Button Used `min-h-10` Without Focus-Visible Ring (`src/App.tsx`)** — Upgraded to `min-h-11` with `focus-visible:ring-2`.

---

## Pass 2 — Principal UI/UX Designer (Dual-Theme Palette, Typography, SVGs & Copy)

### High Findings
1. **`[P2-H1]` Light-Mode Contrast Failure on `RepeatCraftBadge` (`src/components/ui/RepeatCraftBadge.tsx`)**
   - *Finding:* `RepeatCraftBadge` used `text-amber-200` on `bg-amber-400/10` without light-mode classes, rendering nearly invisible pale yellow text on warm parchment (`#fffdf8`) in Light mode.
   - *Remediation:* Updated `RepeatCraftBadge` to `border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-400/60 dark:bg-amber-400/10 dark:text-amber-200`.
2. **`[P2-H2]` `ThemeToggle` Visual Clash Against Dark Rift Grimoire Header (`src/components/ui/ThemeToggle.tsx`)**
   - *Finding:* `ThemeToggle` rendered an opaque cream/zinc pill inside the dark gradient Rift Grimoire banner while sibling header controls (`Backup`, `Checklists`, `Full width`) used translucent glass pills.
   - *Remediation:* Styled `ThemeToggle` to match the header control bar (`min-h-11 border-white/25 bg-white/10 text-white hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-amber-300`).
3. **`[P2-H3]` Crowded Mobile SVG Scaling & Sub-10px Diagram Labels (`src/components/ui/GrimoireDiagrams.tsx`)**
   - *Finding:* Both inline schematics collapsed `min-w-[640px]` at `sm:min-w-0` (`640px`), shrinking `9px`–`9.5px` SVG text below legible size on tablets and crowding `"Cinquedea, Faerie Shoes"` and `"Templar Shield, Fortune"` against card borders.
   - *Remediation:* Widened both SVGs (`viewBox="0 0 960 422"` and `viewBox="0 0 940 448"`) with `min-w-[780px] lg:min-w-0`, raised all `9px`/`9.5px` labels to `10px`/`10.5px`, widened regional cards to `142px`, and formatted pools with middle dots (`"Cinquedea · Faerie Shoes"`, `"Templar Shield · Fortune"`).

### Medium & Low Findings
4. **`[P2-M1]` Developer Jargon in `StorageHelpTooltip` (`src/App.tsx`)** — Replaced `"sync to Firebase... Firestore security rules"` with player-facing copy (`"sync to the cloud under your account. Access is restricted so only your signed-in account can read or update your guide data."`).
5. **`[P2-M2]` Low-Contrast Dark Placeholders (`BestiaryReferencePanel.tsx`, `EquipmentHub.tsx`, `BazaarPanel.tsx`)** — Upgraded `dark:placeholder:text-zinc-500` to `dark:placeholder:text-zinc-400`.
6. **`[P2-M3]` Mouse-Click Focus Ring Noise on `SyncConflictDialog` (`src/App.tsx`)** — Replaced `focus:ring-2` with `focus-visible:ring-2`.
7. **`[P2-M4]` Undersized Header & Inline Disclosure Touch Targets (`App.tsx`, `MissionTabs.tsx`, `InlineMissionDossiers.tsx`, `BestiaryReferencePanel.tsx`, `BazaarPanel.tsx`, `GlobalSearchPanel.tsx`)** — Standardized header buttons and `StorageHelpTooltip` trigger to `44px` (`min-h-11` / `h-11 w-11`) and mobile `<summary>` / chip / action pills to `min-h-11 sm:min-h-9`.
8. **`[P2-M5]` Internal ROM / External FAQ Meta-Commentary in Player Copy (`systemsPanels.ts`, `referenceEncyclopedia.ts`)** — Moved internal ROM table/filename notes and external FAQ comparisons strictly to `docs/CONTENT_VERIFICATION.md`.
9. **`[P2-L1]` Ambiguous Story Counter (`MissionTabs.tsx`)** — Clarified Story Route progress header as `22 Story Missions (23 Battles — D4-16 is a 2-part sequence)`.
10. **`[P2-L2]` Missing Background Scroll Lock on `BackupDialog` & `GlobalSearchPanel`** — Added `document.body.classList.add("ffta2-modal-open")` with guaranteed cleanup on close/unmount.
11. **`[P2-L3]` Urgent Missable Cutoff Salience on Story Route (`MissionTabs.tsx`)** — Highlighted the Resume button in rose danger styling (`Resume Missable Cutoff (ME-08 Flutegrass)`) and scrolled directly to `#checkpoint-flutegrass-ponr` whenever `D4-01` is checked and `ME-08` is still unchecked.

---

## Pass 3 — Veteran 100% Completionist & Fact-Checker (Canonical DS Mechanics & Spoiler Parity)

### Critical Findings
1. **`[P3-C1]` Global Search & RetroAchievements Leaked Finale Boss Spoilers (`GlobalSearchPanel.tsx`, `RetroAchievementsPanels.tsx`, `BestiaryReferencePanel.tsx`)**
   - *Finding:* While `MissionCard` and `BestiaryReferencePanel` hid finale spoilers by default, `GlobalSearchPanel` exposed `neukhia`, `neukhia-pod`, and `neukhia-wisp` in Bestiary results, showed unredacted `EX-01` / `EX-02` objectives and enemies in Mission results, and both `GlobalSearchPanel` and `RetroAchievementsPanels` displayed `"Illua"` and `"Neukhia"` in `ra-my-judge`, `ra-the-end`, and `ra-all-or-nothing`.
   - *Remediation:* Unified spoiler state via `display.finaleSpoilers` (plus auto-unlock when `checked["mission:EX-02"]` is true) across `BestiaryReferencePanel`, `GlobalSearchPanel`, and `RetroAchievementsPanels`:
     - Gated `neukhia`, `neukhia-pod`, and `neukhia-wisp` in Global Search Bestiary behind a synced `"Show finale bosses (Spoiler)"` toggle.
     - Gated `EX-01` and `EX-02` narrative/objectives/enemies in Global Search Missions behind a per-mission `<details>` spoiler disclosure while keeping Law + spoiler-safe prep + missable cutoffs upfront.
     - Masked `"Illua"` and `"Neukhia"` as `"the finale boss"` in `ra-my-judge`, `ra-the-end`, and `ra-all-or-nothing` across both `RetroAchievementsPanels` and `GlobalSearchPanel` while keeping `Missable` badges and full challenge mechanics visible alongside a one-click reveal toggle.
2. **`[P3-C2]` Finale Spoiler Gate Hid Missable Challenge Cutoffs on `EX-01` & `EX-02` (`src/components/missions/MissionCard.tsx`, `GlobalSearchPanel.tsx`)**
   - *Finding:* Hiding the RetroAchievements section inside the spoiler block meant spoiler-conscious completionists could miss `The End?` (`EX-01` single chest + uphold `Forbidden: Buffs`) and `All Or Nothing` (`EX-02` destroy both auxiliary targets before the central core).
   - *Remediation:* Surfaced spoiler-free **Missable challenge cutoff** bullets at the top of `FINALE_SPOILER_PREP` for both `EX-01` and `EX-02` while keeping boss identities redacted.
3. **`[P3-C3]` Missing Pre-Finale Judge Cutoff (`D4-07`) & Fabricated `"Flutegrass RetroAchievement"` Claim (`src/components/missions/MissionTabs.tsx`)**
   - *Finding:* Story Route omitted the critical pre-`E5-16` cutoff for `D4-07: I've Been Had, Kupo!` (required so Ezel's card anchors the Judge for the missable `My Judge!` RetroAchievement) and erroneously claimed `ME-08` had a `"Flutegrass RetroAchievement"` (Set `#4958` has no Flutegrass achievement; the real lock is `ME-08` + unique `Flutegrass` material when crafting/buying Hurdy's instrument in the Bazaar).
   - *Remediation:* Removed the non-existent RetroAchievement claim, refined `ME-08` hard-lock wording to specify crafting/buying Hurdy's instrument (`Hurdy's Request`) in the Bazaar, and added the `checkpoint-judge-cutoff` danger callout inline with `D4-07` immediately before `E5-16: The Ritual`.

### High Findings
4. **`[P3-H1]` Inverted Auction Progression Order & Cycle Wording in `JyllandAuctionRiftSvg` (`src/components/ui/GrimoireDiagrams.tsx`)**
   - *Finding:* `JyllandAuctionRiftSvg` listed `Champion for Life` as Step 1 and `Region Master` as Step 2 (in-game, winning 1st place 5 times earns `Region Master` first, unlocking post-intro `Champions for Life` city sweeps), stated `"every 220 days"` instead of a 240-day year (20-day season + 220-day rest), and labeled Card 6 `"Loar / Jylland"`.
   - *Remediation:* Swapped Step 1 (`Region Master · 5× 1st Place`) → Step 2 (`Champions for Life · Post-Intro City Sweep`) → Step 3 (`Artifact Grand Prizes`), updated the subtitle to `"every 240-day year (220d rest)"`, and titled Card 6 `"6. Jylland Circuit (Loar & Ordalia)"`.
5. **`[P3-H2]` Missing Story Route Checkpoints for Brightmoon Tor 1, Frimelda/Ultima, B5-07 & Full Vaan/Penelo Chain (`src/components/missions/MissionTabs.tsx`)**
   - *Finding:* Story Route lacked inline checkpoints for Brightmoon Tor Tower 1 (`A2-02` + `E1-02` after `C3-01`), the Frimelda & Ultima Scion quest (`B5-03` after `D4-16`), Frimelda's recruitment (`B5-07` after `E5-06`), and `ME-04`/`ME-05` alongside `ME-02` after `E5-11`.
   - *Remediation:* Added all four checkpoints with inline `MissionCard`s (`A2-02`, `E1-02`, `B5-03`, `B5-07`, `ME-04`, `ME-05`, and `D4-07`).
6. **`[P3-H3]` `D4-16: A Request` 2-Part Battle Sequence & `E5-16` / `EX-01` Loadouts (`storyMain.ts`)** — Expanded `D4-16` into full Phase 1 (Ruins of Delgantua, 6 enemies, Turn-0 Judge banish) + Phase 2 (The Rift, Neukhia Pod + 2 Plague + 4 legal `Charge` nodes for `Fire The Cannon!`), corrected Illua's class to `Nightshade`, and added missing support units to `E5-16` and `EX-01`.
7. **`[P3-H4]` `ME-32: Prima Donna` Inverted Prompt & 8 Scion Cup Dispatch Traps (`storyOptional.EX.ts`, `storyOptional.A2.ts`, `storyOptional.A3.ts`)** — Corrected `ME-32` (**Accept** fights for `Eureka Crystal`; **Refuse** skips combat for `Maiden's Kiss`) and added manual-play warnings on all 8 Scion Cup missions.
8. **`[P3-H5]` Exact 204 ROM Loot Catalog Parity (`lootCatalog.ts`, `bazaarRecipes.ts`)** — Replaced `"Thunder Stone"` with canonical DS `"Storm Stone"` and verified `LOOT_CATALOG.length === 204` and `MISSION_LOOT_REWARD_INDEX` parity in `scripts/audit-app-consistency.mjs`.

### Medium & Low Findings
9. **`[P3-M1]` `Brilliant Theorbo` Round Window in `E1-04` (`storyMain.ts`, `storyOptional.E1.ts`, `bazaarRecipes.ts`)** — Fixed fast-clear window to **4–5 rounds** (**1–3 rounds** awards `Nirvana`) and documented `ME-44` Special Rank A as an alternate source.
10. **`[P3-M2]` `E5-12` Montblanc Prerequisite Checklist (`storyOptional.E5.ts`)** — Documented all 4 Regional Cups + Mack's Tome chain (`A1-03 → A1-04 → B1-01 → B1-02`) + Postgame + `Teamwork 54` / `Adaptability 54`.
11. **`[P3-M3]` `Remedy` Status Cure List (`consumables.ts`)** — Listed all 13 cured debuffs and noted KO, Doom, and Charm exclusions.
12. **`[P3-M4]` Impossible Ribbon Steal Claims (`storyOptional.A2.ts`, `storyOptional.A3.ts`)** — Removed impossible Ribbon steal notes from `A2-13` and `A3-13`.
13. **`[P3-L1]` `Night Dancer` Gender Law Interaction (`storyOptional.B5.ts`)** — Documented male Bangaa Trickster interaction under `Harming the Opposite Sex`.
14. **`[P3-L2]` Residual AI Citation Artifacts (`src/data/missions/*`)** — Stripped all 37 `:contentReference[oaicite:N]` artifacts.

---

## Pass 4 — Application Security Engineer (Firestore Rules, Sanitization, CSP & XSS)

### Critical Findings
1. **`[P4-C1]` Strict Firestore Ownership & Schema Enforcement (`firestore.rules`, `src/lib/progressSync.ts`)**
   - *Finding:* Cloud sync documents under `/users/{userId}/guides/ffta2` required strict server-side key allowlisting, type bounds, and size caps matching client-side serialization so malformed writes or cross-tenant reads are impossible.
   - *Remediation:* Authored strict `firestore.rules` enforcing `request.auth.uid == userId`, exact 6-key allowlist, `guideSlug == 'ffta2'`, `schemaVersion == 2`, `updatedAt == request.time`, `checked.size() <= 4000` (`true`-only values), `preferences.size() <= 200`, `preferenceUpdatedAt.size() <= 200`, `notes.playthrough <= 4000` chars, and `view.missions.mode in ['route', 'index']`. Mirrored identical constraints in `progressSync.ts` (`isValidRuleConstrainedPreference`) and `progressBackup.ts` with 32 passing unit tests.
2. **`[P4-C2]` Prototype-Pollution & Firestore-Reserved Key Rejection (`src/lib/progressSync.ts`, `src/lib/progressBackup.ts`)**
   - *Finding:* Imported JSON backups and untrusted localStorage/cloud payloads could contain `__proto__`, `constructor`, `prototype`, or Firestore-reserved `^__.*__$` keys.
   - *Remediation:* Stored all sanitized checked/preference/timestamp maps in `Object.create(null)` containers and rejected prototype keys, `^__.*__$` keys, nested arrays, depth > 19, and payloads > `1 MiB` (`MAX_BACKUP_BYTES`).

### High, Medium & Low Findings
3. **`[P4-H1]` Cross-Account Local-to-Cloud Bleed Prevention (`src/lib/progressSync.ts`, `src/components/ProgressContext.tsx`, `src/App.tsx`)** — Tracked UID + `dirtyWhileSignedOut` in `ffta2Guide.syncBaseline.v1`, forced conflict prompt on UID mismatch or signed-out edits even when the target cloud doc is empty, and defaulted `SyncConflictDialog` to `"cloud"`.
4. **`[P4-H2]` Build-Time Production Content Security Policy (`vite.config.ts`, `index.html`)** — Injected strict production CSP (`default-src 'self'`, `script-src 'self' https://apis.google.com`, `style-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, scoped Firebase endpoints) with zero `'unsafe-inline'` styles or scripts.
5. **`[P4-H3]` Zero XSS Sinks & Zero Inline Style/CSSOM Mutations (`src/**`)** — Verified zero `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `style={{}}` attributes across the entire codebase; all progress bars use native `<progress className="ffta2-progress">` and SVGs use presentation attributes + Tailwind classes.
6. **`[P4-M1]` Over-Cap Merge Truncation Guard (`src/lib/progressSync.ts`, `src/App.tsx`)** — Preserved uncapped `mergedCount` during 3-way reconciliation so merges exceeding `MAX_CHECKED_KEYS` (`4,000`) disable the Merge button rather than silently dropping keys.
7. **`[P4-M2]` Offline Cached Snapshot Guard (`src/components/ProgressContext.tsx`)** — Checked `snapshot.metadata.fromCache` before reconciling cloud progress so stale offline caches never overwrite fresher state.
8. **`[P4-M3]` Forward-Compatible Schema Guard (`src/lib/progressSync.ts`, `firestore.rules`)** — Paused cloud sync safely with `INCOMPATIBLE_SCHEMA_MESSAGE` if `schemaVersion > 2` is encountered.
9. **`[P4-L1]` Safe External Links (`src/App.tsx`)** — Verified `rel="noopener noreferrer"` on all `target="_blank"` external links.

---

## Pass 5 — Performance Engineer (Bundle Splitting, Render Isolation & Input Latency)

### Critical Findings
1. **`[P5-C1]` Full-Tree Rerenders & Eager Dossier Computation Across Mounted `MissionCard`s (`src/components/ProgressContext.tsx`, `MissionCard.tsx`)**
   - *Finding:* Typing into playthrough notes or changing any filter mutated `ProgressContext`, rerendering every mounted `MissionCard`, while each collapsed `MissionCard` eagerly ran `getLawGuidance`, `getMissionPhaseSummary`, `splitRewardEntries`, and `getEnemyMetaForJob`.
   - *Remediation:* Split `ProgressContext` into `CheckedProgressContext` (`useCheckedProgress()`) and `PreferencesContext` (`useGuidePreference()`), switched checklist panels and `MissionCard` to `useCheckedProgress()`, wrapped `MissionCard` in `React.memo`, and extracted all expanded computations and 6 detail sections into `<MissionCardBody>` rendered **only** when `open === true`.

### High Findings
2. **`[P5-H1]` `#challenges` Pulled 420 KiB `encyclopedia-data` Chunk via `checklistScopes.ts` (`RetroAchievementsPanels.tsx`, `checklistScopeIds.ts`)**
   - *Finding:* Importing `globalRetroScopeId` from `checklistScopes.ts` pulled `EQUIPMENT`, `BAZAAR_RECIPES`, and `CLAN_TRIALS` into the Achievements route.
   - *Remediation:* Moved pure scope-ID functions into `src/data/checklistScopeIds.ts` and updated `RetroAchievementsPanels`, `MissionCard`, `MissionTabs`, `GlobalSearchPanel`, `EquipmentHub`, `BazaarPanel`, `ClanTrialsPanel`, and `AbilityHub` to import from `checklistScopeIds.ts`.
3. **`[P5-H2]` `lootCatalog.ts` Pulled `ALL_MISSIONS` Into `encyclopedia-data` (`src/data/missionLootRewardIndex.ts`)** — Extracted lightweight `MISSION_LOOT_REWARD_INDEX` and verified zero drift in `scripts/audit-app-consistency.mjs`.
4. **`[P5-H3]` Dual Mobile + Desktop Mission DOM Trees Mounted Simultaneously (`src/components/missions/MissionTabs.tsx`)**
   - *Finding:* In Index mode, CSS `lg:hidden` and `hidden lg:grid` mounted both 30 mobile `MissionCard`s and 347 desktop `<li>` rows at the same time.
   - *Remediation:* Added `useIsDesktop()` (`window.matchMedia("(min-width: 1024px)")`) so mobile mounts only the mobile list and desktop mounts only the split-pane browser.
5. **`[P5-H4]` Synchronous `localStorage` + Context Writes on Every Keystroke (`src/components/missions/MissionTabs.tsx`)**
   - *Finding:* Typing in `notes.playthrough` (up to 4,000 chars) or mission search serialized preferences to `localStorage` on every keystroke.
   - *Remediation:* Buffered `draftNotes` and `draftSearch` in local state with a `300ms` debounce and immediate `onBlur` flush.

### Medium & Low Findings
6. **`[P5-M1]` Repeated `itemToSearchBlob(item)` Rebuilding on Every Equipment Search Keystroke (`EquipmentHub.tsx`)** — Precomputed `searchBlob` once inside the `items` `useMemo`.
7. **`[P5-M2]` Unmemoized Header Progress Counts (`MissionsPanel.tsx`, `EquipmentHub.tsx`, `BazaarPanel.tsx`, `ClanTrialsPanel.tsx`, `RetroAchievementsPanels.tsx`, `AbilityHub.tsx`)** — Wrapped `tracked*` and `completed*` counts in `React.useMemo`.
8. **`[P5-M3]` Eager Firebase SDK Download When Signed Out (`src/components/ProgressContext.tsx`, `vite.config.ts`)** — Isolated Firebase into `firebase-vendor` manual chunk and lazy-imported `../lib/firebase` only when `firebaseEnabled` is configured.
9. **`[P5-M4]` Lazy Route Panels & Deferred Global Search (`src/App.tsx`)** — Lazy-loaded all route panels and mounted `GlobalSearchPanel` on first open (`DeferredGlobalSearch`).
10. **`[P5-L1]` Pure `buildEquipmentStatEntries` Helper (`src/utils/equipmentStats.ts`)** — Extracted data-free `buildEquipmentStatEntries` so `EquipmentHub`, `BazaarPanel`, and `GlobalSearchPanel` do not pull mission dossier lookup tables unnecessarily.
11. **`[P5-L2]` Lazy Bazaar Recipe Resolution in `LootSourceCard` & `RecipeIngredientSources` (`BestiaryReferencePanel.tsx`, `BazaarPanel.tsx`)** — Computed ingredient/recipe lookups only when `<details>` is toggled open.

---

## Pass 6 — QA & Accessibility Engineer (WCAG AA, Keyboard Traps & WAI-ARIA)

### Critical Findings
1. **`[P6-C1]` Modal `Tab` Focus Escape When `document.activeElement` Left Dialog (`src/App.tsx`, `ChecklistSettingsDialog.tsx`, `BackupDialog.tsx`, `GlobalSearchPanel.tsx`)**
   - *Finding:* Focus-trap `Tab` handlers only checked `document.activeElement === first` and `document.activeElement === last`. If focus started on the `<dialog>` element itself or moved outside the container, pressing `Tab` escaped into background controls.
   - *Remediation:* Added `!dialogRef.current.contains(document.activeElement)` guards across `useModalFocus` (`App.tsx`), `ChecklistSettingsDialog.tsx`, `BackupDialog.tsx`, and `GlobalSearchPanel.tsx` to pull focus cleanly to `first` (or `last` on `Shift+Tab`).

### High Findings
2. **`[P6-H1]` Incomplete WAI-ARIA `tablist` Keyboard Navigation in `GlobalSearchPanel` & `AbilityHub` (`GlobalSearchPanel.tsx`, `AbilityHub.tsx`)**
   - *Finding:* Both `role="tablist"` bars lacked roving `tabIndex={active ? 0 : -1}` and `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard handlers, and `AbilityHub` unmounted its `role="tabpanel"` wrapper when empty, leaving `aria-controls` dangling.
   - *Remediation:* Added roving `tabIndex`, `ArrowLeft`/`ArrowRight`/`Home`/`End` focus + selection handlers, explicit tab `id`s, `aria-labelledby` on every `role="tabpanel"`, and kept `AbilityHub`'s `role="tabpanel"` wrapper mounted around empty-state messages.
3. **`[P6-H2]` Missing `aria-expanded` and `aria-controls` on Disclosure Buttons (`GlobalSearchPanel.tsx`, `RetroAchievementsPanels.tsx`, `EquipmentHub.tsx`, `BazaarPanel.tsx`, `AbilityHub.tsx`, `FaqPanel.tsx`)**
   - *Finding:* Equipment, Ability, and Bazaar disclosure rows in `GlobalSearchPanel` lacked `aria-expanded` and `focus-visible` rings, and section accordions across multiple hubs lacked `aria-controls`.
   - *Remediation:* Wired `aria-expanded` and conditional `aria-controls` (pointing to mounted panel IDs) plus `focus-visible:ring-2` styling across all disclosure triggers in `GlobalSearchPanel`, `RetroAchievementsPanels`, `EquipmentHub`, `BazaarPanel`, `AbilityHub`, and `FaqPanel`.
4. **`[P6-H3]` Mobile Touch Target Ergonomics (`App.tsx`, `ThemeToggle.tsx`, `MissionTabs.tsx`, `InlineMissionDossiers.tsx`, `BestiaryReferencePanel.tsx`, `BazaarPanel.tsx`, `GlobalSearchPanel.tsx`)**
   - *Finding:* Multiple interactive controls (`ThemeToggle`, header buttons, `"Retry sync"`, `StorageHelpTooltip`, dossier `<summary>` rows, filter chips, and `"Open Codex"` pills) measured `28px`–`40px` tall on mobile viewports.
   - *Remediation:* Enforced `44px` (`min-h-11` / `h-11 w-11`) mobile touch targets across header buttons, modal controls, and inline `<summary>` / action pills (`min-h-11 sm:min-h-9` where compact desktop density is desired).
5. **`[P6-H4]` Keyboard-Focusable Horizontal Scroll Regions & SVG Schematics (`GrimoireDiagrams.tsx`, `BestiaryReferencePanel.tsx`, `App.tsx`)**
   - *Finding:* Wide SVG schematics and comparison tables needed keyboard scroll access and accessible names/descriptions.
   - *Remediation:* Wrapped schematics and wide tables in `tabIndex={0}` `role="region"` containers with `aria-label` and `focus-visible:ring-2`, and paired `<svg role="img">` with unique `<title>` + `<desc>` IDs via `React.useId()`.

### Medium & Low Findings
6. **`[P6-M1]` `SyncConflictDialog` Semantics (`src/App.tsx`)** — Switched to `role="alertdialog"` with `aria-labelledby`, `aria-describedby`, `Escape` safe sign-out/cancel handling, and `data-dialog-initial-focus` on the default option.
7. **`[P6-M2]` Mobile Input Auto-Zoom Prevention (`BestiaryReferencePanel.tsx`, `MissionTabs.tsx`, `EquipmentHub.tsx`, `BazaarPanel.tsx`, `GlobalSearchPanel.tsx`)** — Used `text-base sm:text-sm` (`16px` on mobile) on search and form inputs so iOS Safari never triggers viewport zoom on focus.
8. **`[P6-M3]` Screen-Reader Status Announcements (`App.tsx`, `MissionTabs.tsx`, `AbilityHub.tsx`, `BestiaryReferencePanel.tsx`, `GlobalSearchPanel.tsx`)** — Added `role="status"` / `aria-live="polite"` on result counts, empty states, loading skeletons, and preference diff banners, and `role="alert"` on sync/auth error banners.
9. **`[P6-M4]` Skip-Link & Landmark Structure (`src/App.tsx`)** — Verified `"Skip to guide content"` link targeting `#guide-main`, `<header role="banner">`, `<nav aria-label="Primary guide sections">`, and `<section aria-labelledby="active-view-title">`.
10. **`[P6-M5]` Reduced-Motion Support (`src/App.tsx`)** — Included `motion-reduce:animate-none` on loading skeletons.
11. **`[P6-L1]` Decorative Icon Hiding (`src/components/**`)** — Marked decorative Lucide icons `aria-hidden="true"`.
12. **`[P6-L2]` Explicit Checkbox Labels on Split Rows (`MissionCard.tsx`, `MissionTabs.tsx`, `EquipmentHub.tsx`, `BazaarPanel.tsx`, `GlobalSearchPanel.tsx`)** — Provided `aria-label` or `.sr-only` text (`"Mark <item> complete/collected/crafted"`) on every split-row checkbox.
13. **`[P6-L3]` Native `<progress>` Semantics (`src/components/ui/PanelProgress.tsx`, `src/styles/index.css`)** — Used accessible `<progress value={completed} max={total}>` elements styled cleanly via `.ffta2-progress`.

---

## Verification Evidence
- `node ./node_modules/typescript/bin/tsc --noEmit` → **Exit 0** (`0` type errors, `0` explicit `any` casts).
- `node scripts/audit-app-consistency.mjs` → **Exit 0** (`findings: 0` across 347 missions, 404 equipment items, 355 Bazaar recipes, 635 abilities, 97 bestiary entries, 204 loot catalog items, 185 RetroAchievements, and 14 Clan Trials).
- `node --experimental-strip-types --test test/*.test.mjs` → **Exit 0** (`32 / 32` sync & backup security/reconciliation tests passing).
