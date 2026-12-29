import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
    isSafeProgressKey,
    MAX_CHECKED_KEYS,
    MAX_PLAYTHROUGH_NOTES_LENGTH,
    MAX_PREFERENCE_KEYS,
    MAX_PREFERENCE_STRING_LENGTH,
    mergePreferences,
    parseCloudV2Doc,
    reconcileChecked3Way,
    resolveSyncBaseline,
    sanitizeCheckedMap,
    sanitizePreferencesMap,
} from "../src/lib/progressSync.ts";

describe("isSafeProgressKey", () => {
    test("accepts all 7 FFTA2 checkbox namespaces including real Unicode and symbol IDs", () => {
        const validKeys = [
            "mission:A1-01",
            "mission:EX-01",
            "retro:ra-1001",
            "trial:adaptability-ii:Master Improvisers",
            "bazaar:sharp-edged",
            "equipment:épéeprisme",
            "ability-race:nu-mou:lv-?-holy",
            "ability-race:hume:attack↑",
            "ability-race:moogle:100%-wool",
            "ability-character:luso:first-aid",
            "a".repeat(180),
        ];

        for (const key of validKeys) {
            assert.equal(isSafeProgressKey(key), true, `expected valid key: ${key}`);
        }
    });

    test("rejects empty, dot, prototype, Firestore-reserved, oversized, and unsafe keys", () => {
        const invalidKeys = [
            "",
            "   ",
            " mission:A1-01",
            "mission:A1-01 ",
            ".",
            "..",
            "__proto__",
            "constructor",
            "CONSTRUCTOR",
            "prototype",
            "toString",
            "valueOf",
            "hasOwnProperty",
            "isPrototypeOf",
            "__defineGetter__",
            "__name__",
            "__reserved__",
            "____",
            "a".repeat(181),
            "mission/A1-01",
            "mission:A1-01\nnext",
            "<script>alert(1)</script>",
            'mission:"A1-01"',
            "mission:$A1-01",
        ];

        for (const key of invalidKeys) {
            assert.equal(isSafeProgressKey(key), false, `expected invalid key: ${key}`);
        }
    });
});

describe("sanitizeCheckedMap & sanitizePreferencesMap", () => {
    test("sanitizeCheckedMap keeps only strictly true safe keys in a null-prototype map", () => {
        const raw = JSON.parse(
            '{"mission:A1-01":true,"mission:A1-02":false,"retro:ra-1":1,"__proto__":true,"constructor":true,"__secret__":true,"equipment:épéeprisme":true}',
        );
        const clean = sanitizeCheckedMap(raw);

        assert.equal(Object.getPrototypeOf(clean), null);
        assert.deepEqual(Object.keys(clean).sort(), [
            "equipment:épéeprisme",
            "mission:A1-01",
        ]);
        assert.equal(clean["mission:A1-01"], true);
        assert.equal(Object.hasOwn(clean, "__proto__"), false);
        assert.equal(({}).polluted, undefined);
    });

    test("sanitizeCheckedMap enforces maxKeys limit", () => {
        const raw = {};
        for (let i = 0; i < 10; i += 1) {
            raw[`mission:A1-${String(i).padStart(2, "0")}`] = true;
        }
        const limited = sanitizeCheckedMap(raw, 4);
        assert.equal(Object.keys(limited).length, 4);
    });

    test("sanitizePreferencesMap recursively strips prototype and Firestore-reserved keys", () => {
        const rawValues = JSON.parse(
            '{"layout.wide":true,"__proto__":{"polluted":true},"__internal__":1,"checklists":{"trackingEnabled":true,"constructor":"bad","scopes":{"missions":{"other-missions":false,"__proto__":true,"__bad__":true}}}}',
        );
        const rawTimestamps = JSON.parse(
            '{"layout.wide":1700000000000,"__proto__":99,"__meta__":50,"bad":-1,"nan":"nope"}',
        );
        const { preferences, preferenceUpdatedAt } = sanitizePreferencesMap(
            rawValues,
            rawTimestamps,
        );

        assert.equal(Object.getPrototypeOf(preferences), null);
        assert.equal(Object.getPrototypeOf(preferenceUpdatedAt), null);
        assert.equal(preferences["layout.wide"], true);
        assert.equal(Object.hasOwn(preferences, "__proto__"), false);
        assert.equal(Object.hasOwn(preferences, "__internal__"), false);
        const checklists = preferences.checklists;
        assert.equal(Object.hasOwn(checklists, "constructor"), false);
        assert.equal(checklists.scopes.missions["other-missions"], false);
        assert.equal(Object.hasOwn(checklists.scopes.missions, "__proto__"), false);
        assert.equal(Object.hasOwn(checklists.scopes.missions, "__bad__"), false);
        assert.deepEqual(Object.keys(preferenceUpdatedAt), ["layout.wide"]);
    });

    test("sanitizePreferencesMap clamps string values at MAX_PREFERENCE_STRING_LENGTH (4000)", () => {
        const exact = "a".repeat(MAX_PLAYTHROUGH_NOTES_LENGTH);
        const oversized = "b".repeat(MAX_PREFERENCE_STRING_LENGTH + 1);

        const exactClean = sanitizePreferencesMap(
            { "notes.playthrough": exact },
            { "notes.playthrough": 100 },
        );
        assert.equal(exactClean.preferences["notes.playthrough"].length, 4000);
        assert.equal(exactClean.preferences["notes.playthrough"], exact);

        const oversizedClean = sanitizePreferencesMap(
            { "notes.playthrough": oversized },
            { "notes.playthrough": 200 },
        );
        assert.equal(
            oversizedClean.preferences["notes.playthrough"].length,
            4000,
        );
        assert.equal(
            oversizedClean.preferences["notes.playthrough"],
            oversized.slice(0, 4000),
        );
    });

    test("sanitizePreferencesMap caps top-level preference keys and timestamps at MAX_PREFERENCE_KEYS (200)", () => {
        const exactValues = {};
        const exactTimestamps = {};
        for (let i = 0; i < MAX_PREFERENCE_KEYS; i += 1) {
            exactValues[`pref.${i}`] = i;
            exactTimestamps[`pref.${i}`] = 1000 + i;
        }
        const exactResult = sanitizePreferencesMap(exactValues, exactTimestamps);
        assert.equal(Object.keys(exactResult.preferences).length, 200);
        assert.equal(Object.keys(exactResult.preferenceUpdatedAt).length, 200);

        const tooManyValues = { ...exactValues, "pref.overflow": 999 };
        const tooManyTimestamps = { ...exactTimestamps, "pref.overflow": 9999 };
        const cappedResult = sanitizePreferencesMap(
            tooManyValues,
            tooManyTimestamps,
        );
        assert.equal(Object.keys(cappedResult.preferences).length, 200);
        assert.equal(Object.keys(cappedResult.preferenceUpdatedAt).length, 200);
        assert.equal(
            Object.hasOwn(cappedResult.preferences, "pref.overflow"),
            false,
        );
    });
});

describe("parseCloudV2Doc", () => {
    test("returns empty v2 state when cloud document does not exist", () => {
        const parsed = parseCloudV2Doc(undefined, "ffta2");
        assert.notEqual(parsed, null);
        assert.deepEqual(Object.keys(parsed.checked), []);
        assert.deepEqual(Object.keys(parsed.preferences), []);
        assert.deepEqual(Object.keys(parsed.preferenceUpdatedAt), []);
    });

    test("parses valid v2 document and supports v1 read-only upgrade", () => {
        const v2 = parseCloudV2Doc(
            {
                guideSlug: "ffta2",
                schemaVersion: 2,
                checked: { "mission:A1-01": true, "mission:A1-02": false },
                preferences: { "layout.wide": true },
                preferenceUpdatedAt: { "layout.wide": 1234 },
            },
            "ffta2",
        );
        assert.notEqual(v2, null);
        assert.deepEqual(Object.keys(v2.checked), ["mission:A1-01"]);
        assert.equal(v2.preferences["layout.wide"], true);
        assert.equal(v2.preferenceUpdatedAt["layout.wide"], 1234);

        const v1 = parseCloudV2Doc(
            {
                guideSlug: "ffta2",
                schemaVersion: 1,
                checked: { "mission:A1-01": true },
            },
            "ffta2",
        );
        assert.notEqual(v1, null);
        assert.deepEqual(Object.keys(v1.checked), ["mission:A1-01"]);
        assert.deepEqual(Object.keys(v1.preferences), []);
    });

    test("returns null for schemaVersion > 2, invalid schemaVersion, or mismatched guideSlug", () => {
        assert.equal(
            parseCloudV2Doc(
                { guideSlug: "ffta2", schemaVersion: 3, checked: {} },
                "ffta2",
            ),
            null,
        );
        assert.equal(
            parseCloudV2Doc(
                { guideSlug: "ffta2", schemaVersion: 0, checked: {} },
                "ffta2",
            ),
            null,
        );
        assert.equal(
            parseCloudV2Doc(
                { guideSlug: "ffta2", schemaVersion: "2", checked: {} },
                "ffta2",
            ),
            null,
        );
        assert.equal(
            parseCloudV2Doc(
                { guideSlug: "ffta", schemaVersion: 2, checked: {} },
                "ffta2",
            ),
            null,
        );
        assert.equal(
            parseCloudV2Doc({ guideSlug: "ffta2", schemaVersion: 2 }, "ffta2"),
            null,
        );
    });
});

describe("resolveSyncBaseline", () => {
    test("returns empty baseline for new empty cloud only when stored baseline is absent or same user", () => {
        assert.deepEqual(
            Object.keys(resolveSyncBaseline("user-a", false, null)),
            [],
        );
        assert.deepEqual(
            Object.keys(
                resolveSyncBaseline("user-a", false, {
                    uid: "user-a",
                    checked: { "mission:A1-01": true },
                }),
            ),
            [],
        );
    });

    test("returns null for cross-user empty cloud so User A data never silently uploads to User B", () => {
        const baseline = resolveSyncBaseline("user-b", false, {
            uid: "user-a",
            checked: { "mission:A1-01": true },
        });
        assert.equal(baseline, null);
    });

    test("returns stored baseline for existing cloud only when UID matches", () => {
        const matching = resolveSyncBaseline("user-a", true, {
            uid: "user-a",
            checked: { "mission:A1-01": true },
        });
        assert.notEqual(matching, null);
        assert.deepEqual(Object.keys(matching), ["mission:A1-01"]);

        assert.equal(
            resolveSyncBaseline("user-b", true, {
                uid: "user-a",
                checked: { "mission:A1-01": true },
            }),
            null,
        );
        assert.equal(resolveSyncBaseline("user-a", true, null), null);
    });

    test("returns null whenever dirtyWhileSignedOut is true to force conflict dialog on next sign-in", () => {
        assert.equal(
            resolveSyncBaseline("uid-B", false, {
                uid: "uid-A",
                checked: {},
                dirtyWhileSignedOut: true,
            }),
            null,
        );
        assert.equal(
            resolveSyncBaseline("uid-B", false, {
                uid: null,
                checked: {},
                dirtyWhileSignedOut: true,
            }),
            null,
        );
        assert.equal(
            resolveSyncBaseline("uid-A", false, {
                uid: "uid-A",
                checked: {},
                dirtyWhileSignedOut: true,
            }),
            null,
        );
        assert.equal(
            resolveSyncBaseline("uid-A", true, {
                uid: "uid-A",
                checked: { "mission:A1-01": true },
                dirtyWhileSignedOut: true,
            }),
            null,
        );
    });
});

describe("reconcileChecked3Way", () => {
    test("resolves identical states without triggering a cloud write", () => {
        const result = reconcileChecked3Way(
            { "mission:A1-01": true },
            { "mission:A1-01": true },
            null,
        );
        assert.equal(result.status, "resolved");
        assert.equal(result.shouldWriteCloud, false);
        assert.deepEqual(Object.keys(result.next), ["mission:A1-01"]);
    });

    test("preserves local unchecks against baseline without resurrecting them", () => {
        const baseline = { "mission:A1-01": true, "mission:A1-02": true };
        const local = { "mission:A1-01": true };
        const cloud = { "mission:A1-01": true, "mission:A1-02": true };

        const result = reconcileChecked3Way(local, cloud, baseline);
        assert.equal(result.status, "resolved");
        assert.equal(result.shouldWriteCloud, true);
        assert.deepEqual(Object.keys(result.next), ["mission:A1-01"]);
    });

    test("respects remote unchecks against baseline without overwriting cloud", () => {
        const baseline = { "mission:A1-01": true, "mission:A1-02": true };
        const local = { "mission:A1-01": true, "mission:A1-02": true };
        const cloud = { "mission:A1-01": true };

        const result = reconcileChecked3Way(local, cloud, baseline);
        assert.equal(result.status, "resolved");
        assert.equal(result.shouldWriteCloud, false);
        assert.deepEqual(Object.keys(result.next), ["mission:A1-01"]);
    });

    test("detects true divergence and computes 3-way merged set respecting both local and remote unchecks", () => {
        const baseline = {
            "mission:A1-01": true, // kept by both
            "mission:A1-02": true, // unchecked locally
            "mission:A1-03": true, // unchecked remotely
        };
        const local = {
            "mission:A1-01": true,
            "mission:A1-03": true,
            "mission:A1-04": true, // newly checked locally
        };
        const cloud = {
            "mission:A1-01": true,
            "mission:A1-02": true,
            "mission:A1-05": true, // newly checked remotely
        };

        const result = reconcileChecked3Way(local, cloud, baseline);
        assert.equal(result.status, "conflict");
        assert.deepEqual(Object.keys(result.merged).sort(), [
            "mission:A1-01",
            "mission:A1-04",
            "mission:A1-05",
        ]);
        assert.deepEqual(result.onlyLocal, ["mission:A1-03", "mission:A1-04"]);
        assert.deepEqual(result.onlyCloud, ["mission:A1-02", "mission:A1-05"]);
    });

    test("sign-out + clear/import opens conflict instead of silently wiping cloud", () => {
        // Baseline was removed when replaceAllProgress ran while signed out.
        const baseline = resolveSyncBaseline("user-a", true, null);
        assert.equal(baseline, null);

        const clearConflict = reconcileChecked3Way(
            {},
            { "mission:A1-01": true },
            baseline,
        );
        assert.equal(clearConflict.status, "conflict");
        assert.deepEqual(clearConflict.onlyCloud, ["mission:A1-01"]);

        const importConflict = reconcileChecked3Way(
            { "mission:B1-01": true },
            { "mission:A1-01": true },
            baseline,
        );
        assert.equal(importConflict.status, "conflict");
        assert.deepEqual(Object.keys(importConflict.merged).sort(), [
            "mission:A1-01",
            "mission:B1-01",
        ]);
    });

    test("cross-user empty-cloud sign-in opens conflict instead of uploading User A data to User B", () => {
        const baseline = resolveSyncBaseline("user-b", false, {
            uid: "user-a",
            checked: { "mission:A1-01": true },
        });
        assert.equal(baseline, null);

        const result = reconcileChecked3Way(
            { "mission:A1-01": true },
            {},
            baseline,
        );
        assert.equal(result.status, "conflict");
        assert.deepEqual(result.onlyLocal, ["mission:A1-01"]);
        assert.deepEqual(result.onlyCloud, []);
    });

    test("over-cap merge retains full uncapped merged count so callers reject rather than truncate", () => {
        const local = {};
        const cloud = {};
        for (let i = 0; i < 2500; i += 1) {
            local[`mission:L-${i}`] = true;
            cloud[`mission:C-${i}`] = true;
        }
        const result = reconcileChecked3Way(local, cloud, null);
        assert.equal(result.status, "conflict");
        assert.equal(Object.keys(result.merged).length, 5000);
        assert.ok(Object.keys(result.merged).length > MAX_CHECKED_KEYS);
    });
});

describe("mergePreferences", () => {
    test("merges per-key using preferenceUpdatedAt timestamps cleanly", () => {
        const merged = mergePreferences(
            {
                "layout.wide": true,
                "filters.missions.arc": "A1",
                "only.local": "yes",
            },
            {
                "layout.wide": 200,
                "filters.missions.arc": 100,
                "only.local": 50,
            },
            {
                "layout.wide": false,
                "filters.missions.arc": "B2",
                "only.cloud": "yes",
            },
            {
                "layout.wide": 150,
                "filters.missions.arc": 300,
                "only.cloud": 75,
            },
        );

        assert.equal(merged.preferences["layout.wide"], true);
        assert.equal(merged.preferenceUpdatedAt["layout.wide"], 200);
        assert.equal(merged.preferences["filters.missions.arc"], "B2");
        assert.equal(merged.preferenceUpdatedAt["filters.missions.arc"], 300);
        assert.equal(merged.preferences["only.local"], "yes");
        assert.equal(merged.preferences["only.cloud"], "yes");
    });

    test("caps combined merged preferences and timestamps at MAX_PREFERENCE_KEYS (200) preferring newest", () => {
        const localValues = {};
        const localTimestamps = {};
        const cloudValues = {};
        const cloudTimestamps = {};
        for (let i = 0; i < 150; i += 1) {
            localValues[`local.${i}`] = i;
            localTimestamps[`local.${i}`] = 1000 + i;
            cloudValues[`cloud.${i}`] = i;
            cloudTimestamps[`cloud.${i}`] = 2000 + i;
        }
        const merged = mergePreferences(
            localValues,
            localTimestamps,
            cloudValues,
            cloudTimestamps,
        );
        assert.equal(Object.keys(merged.preferences).length, MAX_PREFERENCE_KEYS);
        assert.equal(
            Object.keys(merged.preferenceUpdatedAt).length,
            MAX_PREFERENCE_KEYS,
        );
        // All 150 newer cloud keys (2000..2149) and the 50 newest local keys (1100..1149) survive.
        assert.equal(Object.hasOwn(merged.preferences, "cloud.149"), true);
        assert.equal(Object.hasOwn(merged.preferences, "local.149"), true);
        assert.equal(Object.hasOwn(merged.preferences, "local.0"), false);
    });

    test("drops rule-incompatible notes.playthrough and view.missions.mode values so cloud writes never fail rules", () => {
        const clean = sanitizePreferencesMap(
            {
                "notes.playthrough": 12345,
                "view.missions.mode": "bogus",
                "layout.wide": true,
            },
            {
                "notes.playthrough": 100,
                "view.missions.mode": 200,
                "layout.wide": 300,
            },
        );
        assert.equal(Object.hasOwn(clean.preferences, "notes.playthrough"), false);
        assert.equal(Object.hasOwn(clean.preferenceUpdatedAt, "notes.playthrough"), false);
        assert.equal(Object.hasOwn(clean.preferences, "view.missions.mode"), false);
        assert.equal(Object.hasOwn(clean.preferenceUpdatedAt, "view.missions.mode"), false);
        assert.equal(clean.preferences["layout.wide"], true);
    });
});
