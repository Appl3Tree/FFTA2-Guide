import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { build } from "esbuild";
import {
    COMPANION_STORAGE_KEY,
    createCompanionStore,
    DEFAULT_COMPANION_STATE,
    isPickupId,
    parseCompanionState,
    resolveBrowserHost,
} from "../src/lib/companionStore.ts";
import {
    mergePreferences,
    parseCloudV2Doc,
    persistCloudAdoption,
    reconcileChecked3Way,
    STORAGE_KEY_CHECKED,
    STORAGE_KEY_PREFERENCES,
    STORAGE_KEY_SYNC_BASELINE,
} from "../src/lib/progressSync.ts";
import { startWakeLockController } from "../src/hooks/useWakeLock.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

async function loadBundledModule(relativePath) {
    const result = await build({
        entryPoints: [path.join(ROOT, relativePath)],
        bundle: true,
        format: "esm",
        platform: "node",
        external: ["react"],
        write: false,
        logLevel: "silent",
    });
    const code = result.outputFiles[0].text;
    return import(
        `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
    );
}

function createMemoryHost(initial = {}) {
    const data = new Map(Object.entries(initial));
    const listeners = new Map();

    const storage = {
        getItem(key) {
            return data.has(key) ? data.get(key) : null;
        },
        setItem(key, value) {
            data.set(key, String(value));
        },
        removeItem(key) {
            data.delete(key);
        },
    };

    const events = {
        addEventListener(type, listener) {
            if (!listeners.has(type)) listeners.set(type, new Set());
            listeners.get(type).add(listener);
        },
        removeEventListener(type, listener) {
            listeners.get(type)?.delete(listener);
        },
    };

    function dispatchStorageEvent(key) {
        const set = listeners.get("storage");
        if (!set) return;
        for (const listener of set) {
            listener({ key });
        }
    }

    return {
        data,
        storage,
        events,
        getHost: () => ({ storage, events }),
        dispatchStorageEvent,
    };
}

describe("companionStore (ff-guides:companion:ffta2) & strict cloud sync isolation", () => {
    test("defaults to True 100% playstyle, focusMode false, and persists only in ff-guides:companion:ffta2", () => {
        const host = createMemoryHost();
        let clock = 1735000000000;
        const store = createCompanionStore(host.getHost, () => {
            clock += 100;
            return clock;
        });

        assert.deepEqual(store.getSnapshot().playstyle, "100%");
        assert.equal(store.getSnapshot().focusMode, false);
        assert.equal(host.data.size, 0);

        store.setPlaystyle("story");
        store.setFocusMode(true);
        store.syncTelemetry(
            "Step 13/22 · D4-01 Making Music",
            "D4-01 → ME-08 Flutegrass (Permanent)",
        );
        store.setPickupChecked("pickup-d4-01-flutegrass-verified", true);

        assert.deepEqual([...host.data.keys()], [COMPANION_STORAGE_KEY]);
        assert.equal(COMPANION_STORAGE_KEY, "ff-guides:companion:ffta2");

        const raw = host.data.get(COMPANION_STORAGE_KEY);
        assert.ok(raw);
        const parsed = JSON.parse(raw);
        assert.equal(parsed.playstyle, "story");
        assert.equal(parsed.focusMode, true);
        assert.equal(parsed.currentLabel, "Step 13/22 · D4-01 Making Music");
        assert.equal(
            parsed.nextCutoff,
            "D4-01 → ME-08 Flutegrass (Permanent)",
        );
        assert.equal(
            parsed.checkedPickups["pickup-d4-01-flutegrass-verified"],
            true,
        );
        assert.ok(Number.isFinite(parsed.updatedAt) && parsed.updatedAt > 0);
    });

    test("handles throwing window.localStorage getter gracefully without crashing", () => {
        const restrictedWindow = {};
        Object.defineProperty(restrictedWindow, "localStorage", {
            get() {
                throw new Error("SecurityError: localStorage blocked");
            },
        });

        const resolved = resolveBrowserHost(restrictedWindow);
        assert.equal(resolved.storage, null);

        const store = createCompanionStore(() =>
            resolveBrowserHost(restrictedWindow),
        );
        assert.equal(store.getSnapshot().playstyle, "100%");
        store.setPlaystyle("platinum");
        store.setFocusMode(true);
        assert.equal(store.getSnapshot().playstyle, "platinum");
        assert.equal(store.getSnapshot().focusMode, true);
    });

    test("syncs playstyle and focusMode across tabs via storage events", () => {
        const host = createMemoryHost();
        const store = createCompanionStore(host.getHost);
        let notifications = 0;
        const unsubscribe = store.subscribe(() => {
            notifications += 1;
        });

        // Simulate another browser tab writing ff-guides:companion:ffta2.
        host.storage.setItem(
            COMPANION_STORAGE_KEY,
            JSON.stringify({
                playstyle: "platinum",
                focusMode: true,
                currentLabel: "Step 16/22 · D4-16 A Request",
                nextCutoff: "Before E5-16 → D4-07 Judge Cutoff",
                checkedPickups: { "pickup-a1-16-chest": true },
                updatedAt: 1735555555555,
            }),
        );
        host.dispatchStorageEvent("ffta2Guide.preferences.v1");
        assert.equal(notifications, 0);

        host.dispatchStorageEvent(COMPANION_STORAGE_KEY);
        assert.equal(notifications, 1);
        assert.equal(store.getSnapshot().playstyle, "platinum");
        assert.equal(store.getSnapshot().focusMode, true);
        assert.equal(
            store.getSnapshot().checkedPickups["pickup-a1-16-chest"],
            true,
        );

        unsubscribe();
    });

    test("STRICT CLOUD SYNC ISOLATION: cloud v2 adoption never overwrites local playstyle, focusMode, or pickups", () => {
        const host = createMemoryHost({
            "ffta2Guide.checked": JSON.stringify({ "mission:A1-01": true }),
            "ffta2Guide.preferences.v1": JSON.stringify({
                values: { "layout.wide": false },
                updatedAt: { "layout.wide": 1000 },
            }),
        });

        const companion = createCompanionStore(host.getHost);
        companion.setPlaystyle("story");
        companion.setFocusMode(true);
        companion.setPickupChecked("pickup-a1-16-chest", true);

        // Simulate signed-in cloud reload returning a v2 Firestore doc that replaces
        // checked progress and preferences (and even contains unrelated preference keys).
        const cloudRaw = {
            guideSlug: "ffta2",
            schemaVersion: 2,
            checked: {
                "mission:A1-01": true,
                "mission:A1-06": true,
                "mission:A1-11": true,
            },
            preferences: {
                "layout.wide": true,
                "view.missions.mode": "route",
                playstyle: "100%",
                focusMode: false,
            },
            preferenceUpdatedAt: {
                "layout.wide": 9999999999999,
                "view.missions.mode": 9999999999999,
                playstyle: 9999999999999,
                focusMode: 9999999999999,
            },
        };

        const cloud = parseCloudV2Doc(cloudRaw, "ffta2");
        assert.ok(cloud);

        const localChecked = JSON.parse(
            host.storage.getItem("ffta2Guide.checked"),
        );
        const localPrefs = JSON.parse(
            host.storage.getItem("ffta2Guide.preferences.v1"),
        );
        const reconciliation = reconcileChecked3Way(
            localChecked,
            cloud.checked,
            { "mission:A1-01": true },
        );
        assert.equal(reconciliation.status, "resolved");

        const mergedPrefs = mergePreferences(
            localPrefs.values,
            localPrefs.updatedAt,
            cloud.preferences,
            cloud.preferenceUpdatedAt,
        );

        // Execute FFTA2's production cloud-adoption storage writer directly against the shared storage.
        const adoptedSnapshot = {
            checked: reconciliation.next,
            preferences: mergedPrefs.preferences,
            preferenceUpdatedAt: mergedPrefs.preferenceUpdatedAt,
        };
        persistCloudAdoption(host.storage, "user-42", cloud, adoptedSnapshot);
        host.dispatchStorageEvent(STORAGE_KEY_CHECKED);
        host.dispatchStorageEvent(STORAGE_KEY_PREFERENCES);
        host.dispatchStorageEvent(STORAGE_KEY_SYNC_BASELINE);

        // Re-instantiate companion store to simulate full page reload after cloud adoption.
        const reloadedCompanion = createCompanionStore(host.getHost);
        assert.equal(reloadedCompanion.getSnapshot().playstyle, "story");
        assert.equal(reloadedCompanion.getSnapshot().focusMode, true);
        assert.equal(
            reloadedCompanion.getSnapshot().checkedPickups[
                "pickup-a1-16-chest"
            ],
            true,
        );

        // Confirm local pickups never leaked into cloud checked map.
        const savedCloudChecked = JSON.parse(
            host.storage.getItem("ffta2Guide.checked"),
        );
        assert.equal(savedCloudChecked["pickup-a1-16-chest"], undefined);
    });

    test("sanitizes malformed payloads, rejects unsafe pickup keys, and caps telemetry to 120 chars", () => {
        assert.deepEqual(parseCompanionState("{bad"), DEFAULT_COMPANION_STATE);
        assert.deepEqual(parseCompanionState("[]"), DEFAULT_COMPANION_STATE);
        assert.equal(isPickupId("pickup-a1-16-chest"), true);
        assert.equal(isPickupId("__proto__"), false);
        assert.equal(isPickupId("mission:A1-01"), false);
        assert.equal(isPickupId("pickup-UPPER"), false);

        const parsed = parseCompanionState(
            JSON.stringify({
                playstyle: "invalid-mode",
                focusMode: "yes",
                currentLabel: `  Step 1:\u0000 ${"X".repeat(160)} `,
                nextCutoff: `Cutoff:\n\t${"Y".repeat(160)}`,
                checkedPickups: {
                    "pickup-a1-16-chest": true,
                    "__proto__": true,
                    "mission:A1-01": true,
                },
                updatedAt: 1735000000000,
            }),
        );
        assert.equal(parsed.playstyle, "100%");
        assert.equal(parsed.focusMode, false);
        assert.equal(parsed.currentLabel.length, 120);
        assert.equal(parsed.nextCutoff.length, 120);
        assert.equal(parsed.checkedPickups["pickup-a1-16-chest"], true);
        assert.deepEqual(Object.keys(parsed.checkedPickups), [
            "pickup-a1-16-chest",
        ]);
    });
});

describe("FFTA2 Playstyle completion, Pre-Cutoff Gates & Gate Release Invariant", async () => {
    const companionData = await loadBundledModule("src/data/companionData.ts");
    const { ALL_MISSIONS } = await loadBundledModule(
        "src/data/missions/allMissions.ts",
    );
    const { BAZAAR_RECIPES } = await loadBundledModule(
        "src/data/bazaarRecipes.ts",
    );
    const { EQUIPMENT } = await loadBundledModule(
        "src/data/equipment/equipment.ts",
    );
    const { GLOBAL_RETRO_ACHIEVEMENTS } = await loadBundledModule(
        "src/data/retroAchievements.ts",
    );
    const { CONSUMABLES } = await loadBundledModule("src/data/consumables.ts");

    test("dynamically recalculates completion % across Story / Platinum (185 RA) / True 100% and never hides permanent cutoffs", () => {
        const checked = {
            "mission:A1-01": true,
            "mission:A1-06": true,
            "mission:A1-11": true,
            "mission:ME-08": true,
            "retro:ra-stranger-clear": true,
            "retro:ra-it-starts": true,
        };
        const pickups = { "pickup-a1-16-chest": true };

        const story = companionData.computePlaystyleCompletion(
            "story",
            checked,
            pickups,
        );
        const platinum = companionData.computePlaystyleCompletion(
            "platinum",
            checked,
            pickups,
        );
        const full = companionData.computePlaystyleCompletion(
            "100%",
            checked,
            pickups,
        );

        // Story / Casual includes 22 story missions + 2 permanent cutoffs (ME-08 & D4-07) = 24.
        assert.equal(story.total, 24);
        assert.equal(story.completed, 4);
        assert.equal(story.percent, 16.7);

        // RetroAchievements mode includes 24 story/cutoffs + 185 RetroAchievements = 209.
        assert.equal(platinum.total, 209);
        assert.equal(platinum.completed, 6);
        assert.ok(platinum.percent < story.percent);

        // True 100% includes all 347 missions, 185 RA, 70 trials, 355 Bazaar, 404 gear, abilities, and route pickups.
        assert.ok(full.total > 2000);
        assert.equal(full.completed, 7); // 4 missions + 2 retros + 1 pickup
        assert.ok(full.percent < platinum.percent);
    });

    test("GATE RELEASE INVARIANT: skipping even ONE local route pickup in True 100% keeps gate open (never Safe to Advance)", () => {
        const e5Gate = companionData.PRE_CUTOFF_GATES.find(
            (gate) => gate.id === "gate-before-e5-16",
        );
        assert.ok(e5Gate);

        // Complete EVERY mission and RetroAchievement in the E5-16 gate,
        // and check all pickups EXCEPT skipping ONE route pickup (`pickup-b5-07-orb-of-minwu-chest`).
        const checked = {};
        const checkedPickups = {};
        const skippedPickupId = "pickup-b5-07-orb-of-minwu-chest";

        for (const item of e5Gate.items) {
            if (item.kind === "pickup") {
                if (item.id !== skippedPickupId) {
                    checkedPickups[item.id] = true;
                }
            } else {
                checked[item.progressKey] = true;
            }
        }

        const evalWithSkipped = companionData.evaluatePreCutoffGate(
            e5Gate,
            "100%",
            checked,
            checkedPickups,
        );
        assert.equal(evalWithSkipped.safeToAdvance, false);
        assert.deepEqual(
            evalWithSkipped.remaining.map((item) => item.id),
            [skippedPickupId],
        );

        // Checking the final skipped route pickup flips the gate to Safe to Advance.
        checkedPickups[skippedPickupId] = true;
        const evalComplete = companionData.evaluatePreCutoffGate(
            e5Gate,
            "100%",
            checked,
            checkedPickups,
        );
        assert.equal(evalComplete.safeToAdvance, true);
        assert.equal(evalComplete.remaining.length, 0);

        // Reversible undo: unchecking that local pickup immediately re-opens the gate.
        delete checkedPickups[skippedPickupId];
        const evalUndone = companionData.evaluatePreCutoffGate(
            e5Gate,
            "100%",
            checked,
            checkedPickups,
        );
        assert.equal(evalUndone.safeToAdvance, false);
    });

    test("Story / Casual mode still enforces permanent cutoffs ME-08 Flutegrass and D4-07 Judge in Pre-Cutoff Gates", () => {
        const flutegrassGate = companionData.PRE_CUTOFF_GATES.find(
            (gate) => gate.id === "gate-flutegrass-ponr",
        );
        const judgeGate = companionData.PRE_CUTOFF_GATES.find(
            (gate) => gate.id === "gate-before-e5-16",
        );
        assert.ok(flutegrassGate);
        assert.ok(judgeGate);

        const beforeMe08 = companionData.evaluatePreCutoffGate(
            flutegrassGate,
            "story",
            { "mission:D4-01": true },
            {},
        );
        assert.equal(beforeMe08.safeToAdvance, false);
        assert.deepEqual(
            beforeMe08.remaining.map((i) => i.id),
            ["mission:ME-08"],
        );

        const beforeD407 = companionData.evaluatePreCutoffGate(
            judgeGate,
            "story",
            { "mission:ME-08": true },
            {},
        );
        assert.equal(beforeD407.safeToAdvance, false);
        assert.deepEqual(
            beforeD407.remaining.map((i) => i.id),
            ["mission:D4-07"],
        );

        const afterBoth = companionData.evaluatePreCutoffGate(
            judgeGate,
            "story",
            { "mission:ME-08": true, "mission:D4-07": true },
            {},
        );
        assert.equal(afterBoth.safeToAdvance, true);
    });

    test("all Boss Quick-Cards, Inline Shop Windows, and Pre-Cutoff Gates reference verified FFTA2 IDs", () => {
        const missionIds = new Set(ALL_MISSIONS.map((m) => m.id));
        const recipeIds = new Set(BAZAAR_RECIPES.map((r) => r.id));
        const equipNames = new Set(
            Object.values(EQUIPMENT).map((e) => e.name.toLowerCase()),
        );
        const retroIds = new Set(GLOBAL_RETRO_ACHIEVEMENTS.map((a) => a.id));

        for (const missionId of Object.keys(
            companionData.BOSS_QUICK_CARDS_BY_MISSION_ID,
        )) {
            assert.equal(
                missionIds.has(missionId),
                true,
                `Boss Quick-Card references unknown mission ${missionId}`,
            );
        }

        for (const [missionId, shop] of Object.entries(
            companionData.STORY_SHOP_WINDOWS_BY_MISSION_ID,
        )) {
            assert.equal(
                missionIds.has(missionId),
                true,
                `Story Shop Window references unknown mission ${missionId}`,
            );
            for (const buy of shop.recommendedRecipes) {
                assert.equal(
                    recipeIds.has(buy.recipeId),
                    true,
                    `Shop recipeId not found in BAZAAR_RECIPES: ${buy.recipeId}`,
                );
                const recipe = BAZAAR_RECIPES.find(
                    (r) => r.id === buy.recipeId,
                );
                assert.equal(
                    equipNames.has(recipe.result.toLowerCase()),
                    true,
                    `Shop recipe result missing from EQUIPMENT: ${recipe.result}`,
                );
            }
        }

        for (const gate of companionData.PRE_CUTOFF_GATES) {
            assert.equal(missionIds.has(gate.afterMissionId), true);
            assert.equal(missionIds.has(gate.beforeMissionId), true);
            for (const item of gate.items) {
                if (item.kind === "mission") {
                    const mid = item.progressKey.replace(/^mission:/, "");
                    assert.equal(
                        missionIds.has(mid),
                        true,
                        `Gate mission not found: ${mid}`,
                    );
                } else if (item.kind === "retro") {
                    const rid = item.progressKey.replace(/^retro:/, "");
                    assert.equal(
                        retroIds.has(rid),
                        true,
                        `Gate retroAchievement not found: ${rid}`,
                    );
                } else {
                    assert.equal(
                        isPickupId(item.id),
                        true,
                        `Invalid pickup ID: ${item.id}`,
                    );
                }
            }
        }

        // Verify corrected starter 10%-discount consumable shop prices from GameFAQsScoutD.
        const priceById = Object.fromEntries(
            CONSUMABLES.map((item) => [item.id, item.price]),
        );
        assert.equal(priceById.potion, 27);
        assert.equal(priceById["hi-potion"], 90);
        assert.equal(priceById["x-potion"], 270);
        assert.equal(priceById["phoenix-down"], 180);
        assert.equal(priceById.antidote, 45);
        assert.equal(priceById["holy-water"], 72);
    });
});

describe("useWakeLock native DOM contract & controller lifecycle", () => {

    test("uses native navigator.wakeLock without NavigatorWithWakeLock wrapper", () => {
        const source = fs.readFileSync(
            path.join(ROOT, "src/hooks/useWakeLock.ts"),
            "utf8",
        );
        assert.equal(source.includes("NavigatorWithWakeLock"), false);
        assert.equal(source.includes("navigator.wakeLock"), true);
    });

    test("acquires on start, releases on hidden, re-acquires on visible, and releases cleanly on stop", async () => {
        let visibility = "visible";
        const visListeners = new Set();
        const statuses = [];
        const sentinels = [];

        function makeSentinel() {
            const releaseListeners = new Set();
            const sentinel = {
                released: false,
                type: "screen",
                addEventListener(type, fn) {
                    if (type === "release") releaseListeners.add(fn);
                },
                async release() {
                    if (sentinel.released) return;
                    sentinel.released = true;
                    for (const fn of releaseListeners) fn();
                },
            };
            sentinels.push(sentinel);
            return sentinel;
        }

        const stop = startWakeLockController({
            requestScreen: async () => makeSentinel(),
            getVisibilityState: () => visibility,
            addVisibilityListener: (fn) => visListeners.add(fn),
            removeVisibilityListener: (fn) => visListeners.delete(fn),
            onStatusChange: (status) => statuses.push(status),
        });

        await Promise.resolve();
        await Promise.resolve();
        assert.equal(sentinels.length, 1);
        assert.equal(statuses.at(-1), "active");

        // Tab goes hidden -> releases sentinel
        visibility = "hidden";
        for (const fn of visListeners) fn();
        await Promise.resolve();
        assert.equal(sentinels[0].released, true);
        assert.equal(statuses.at(-1), "idle");

        // Tab becomes visible again -> re-acquires fresh sentinel
        visibility = "visible";
        for (const fn of visListeners) fn();
        await Promise.resolve();
        await Promise.resolve();
        assert.equal(sentinels.length, 2);
        assert.equal(sentinels[1].released, false);
        assert.equal(statuses.at(-1), "active");

        // Unmount / toggle off -> cleans up listener & releases active sentinel
        stop();
        await Promise.resolve();
        assert.equal(sentinels[1].released, true);
        assert.equal(visListeners.size, 0);
    });
});

describe("The Final Quest guide & zero generic mission fallback invariants", () => {
    test("exposes all 5 verified Lv. 99 Final Quest bouts without changing the 347-mission count", async () => {
        const [{ ALL_MISSIONS }, { FINAL_QUEST_GUIDE }] = await Promise.all([
            loadBundledModule("src/data/missions/allMissions.ts"),
            loadBundledModule("src/data/referenceEncyclopedia.ts"),
        ]);

        assert.equal(ALL_MISSIONS.length, 347);
        assert.equal(FINAL_QUEST_GUIDE.bouts.length, 5);
        assert.deepEqual(
            FINAL_QUEST_GUIDE.bouts.map((b) => b.clanName),
            ["Cinquleur", "Florgiston", "Carnivale", "Thrill Hunters", "Ultima Masters"],
        );
        assert.match(FINAL_QUEST_GUIDE.unlockRequirement, /300.*Invitation to Combat.*Blackfrost/i);
        assert.match(FINAL_QUEST_GUIDE.postClearWarning, /credits.*no save|flee during Bout 5/i);
        for (const bout of FINAL_QUEST_GUIDE.bouts) {
            assert.ok(bout.enemies.length >= 4, `Bout ${bout.boutNumber} should list full enemy roster`);
            assert.ok(bout.strategy.length >= 2, `Bout ${bout.boutNumber} should provide actionable tactics`);
        }
        // Guard against attributing Doom immunity to Orb of Minwu or revival to Unicorn
        assert.match(FINAL_QUEST_GUIDE.bouts[0].strategy.join(" "), /Fortune Rings/i);
        assert.match(FINAL_QUEST_GUIDE.bouts[4].strategy.join(" "), /Arise to revive.*Unicorn to heal/i);
        const d513 = ALL_MISSIONS.find((m) => m.id === "D5-13");
        assert.match((d513?.strategy ?? []).join(" "), /Fortune Rings for Doom/i);
    });

    test("zero missions across all 347 entries emit generic fallback boilerplate", async () => {
        const { ALL_MISSIONS } = await loadBundledModule("src/data/missions/allMissions.ts");
        const genericPattern =
            /^(?:Win condition:|Defeat the listed opposition)|Keep the protected unit behind|Spend movement and actions on the objective first|Favor durable positioning|Focus the named target and avoid spending turns|no listed combat encounter|For dispatch, the recommended /;

        const offending = ALL_MISSIONS.filter((m) =>
            (m.strategy ?? []).some((line) => genericPattern.test(line)),
        ).map((m) => m.id);

        assert.deepEqual(offending, [], `Found generic fallback strategy text on: ${offending.join(", ")}`);
    });
});
