import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
    buildProgressBackup,
    MAX_BACKUP_BYTES,
    MAX_CHECKED_KEYS,
    MAX_PREFERENCE_KEYS,
    MAX_PREFERENCE_STRING_LENGTH,
    parseProgressBackup,
} from "../src/lib/progressBackup.ts";

describe("progressBackup v2 round-trip", () => {
    test("round-trips checked keys across all 7 namespaces plus preferences and timestamps", () => {
        const checked = {
            "mission:A1-01": true,
            "retro:ra-1001": true,
            "trial:adaptability-ii:Master Improvisers": true,
            "bazaar:sharp-edged": true,
            "equipment:épéeprisme": true,
            "ability-race:nu-mou:lv-?-holy": true,
            "ability-race:hume:attack↑": true,
            "ability-race:moogle:100%-wool": true,
            "ability-character:luso:first-aid": true,
        };
        const preferences = {
            "layout.wide": true,
            checklists: {
                trackingEnabled: true,
                scopes: { missions: { "other-missions": false } },
            },
        };
        const preferenceUpdatedAt = {
            "layout.wide": 1700000000000,
            checklists: 1700000000500,
        };

        const built = buildProgressBackup(
            checked,
            preferences,
            preferenceUpdatedAt,
        );
        assert.equal(built.format, "ffta2-progress-v2");
        assert.equal(built.guideSlug, "ffta2");
        assert.equal(built.schemaVersion, 2);
        assert.equal(Number.isFinite(Date.parse(built.exportedAt)), true);

        const parsed = parseProgressBackup(JSON.stringify(built, null, 2));
        assert.equal(parsed.format, "ffta2-progress-v2");
        assert.equal(parsed.guideSlug, "ffta2");
        assert.equal(parsed.schemaVersion, 2);
        assert.equal(Object.getPrototypeOf(parsed.checked), null);
        assert.equal(Object.getPrototypeOf(parsed.preferences), null);
        assert.deepEqual(
            Object.keys(parsed.checked).sort(),
            Object.keys(checked).sort(),
        );
        assert.equal(parsed.preferences["layout.wide"], true);
        assert.equal(
            parsed.preferences.checklists.scopes.missions["other-missions"],
            false,
        );
        assert.equal(parsed.preferenceUpdatedAt["layout.wide"], 1700000000000);
    });
});

describe("progressBackup size and key caps", () => {
    test("enforces 1 MiB byte cap for both ASCII and multi-byte UTF-8 payloads", () => {
        const asciiOversized = "x".repeat(MAX_BACKUP_BYTES + 1);
        assert.throws(() => parseProgressBackup(asciiOversized), /1 MiB/);

        // 400,000 3-byte UTF-8 chars = 1,200,000 bytes (> 1 MiB) despite string length < 1 MiB.
        const utf8Oversized = JSON.stringify({
            format: "ffta2-progress-v2",
            guideSlug: "ffta2",
            schemaVersion: 2,
            exportedAt: "2026-01-01T00:00:00.000Z",
            checked: {},
            preferences: { note: "↑".repeat(400_000) },
            preferenceUpdatedAt: {},
        });
        assert.ok(utf8Oversized.length < MAX_BACKUP_BYTES);
        assert.ok(Buffer.byteLength(utf8Oversized, "utf8") > MAX_BACKUP_BYTES);
        assert.throws(() => parseProgressBackup(utf8Oversized), /1 MiB/);

        // Payload that fits compact JSON (< 1 MiB) but exceeds 1 MiB when pretty-printed with 2-space indent.
        const prettyOverflowPrefs = {
            entries: Array.from({ length: 120_000 }, () => "x"),
        };
        const compactCandidate = JSON.stringify({
            format: "ffta2-progress-v2",
            guideSlug: "ffta2",
            schemaVersion: 2,
            exportedAt: "2026-01-01T00:00:00.000Z",
            checked: {},
            preferences: prettyOverflowPrefs,
            preferenceUpdatedAt: {},
        });
        assert.ok(Buffer.byteLength(compactCandidate, "utf8") < MAX_BACKUP_BYTES);
        assert.throws(
            () => buildProgressBackup({}, prettyOverflowPrefs, {}),
            /1 MiB/,
        );
    });

    test("accepts exactly MAX_CHECKED_KEYS (4000) and rejects 4001 in both build and parse", () => {
        const exact = {};
        for (let i = 0; i < MAX_CHECKED_KEYS; i += 1) {
            exact[`mission:M-${i}`] = true;
        }
        const built = buildProgressBackup(exact, {}, {});
        const parsed = parseProgressBackup(JSON.stringify(built));
        assert.equal(Object.keys(parsed.checked).length, MAX_CHECKED_KEYS);

        const tooMany = { ...exact, "mission:M-overflow": true };
        assert.throws(() => buildProgressBackup(tooMany, {}, {}), /4,000/);

        const rawTooMany = JSON.stringify({
            format: "ffta2-progress-v2",
            guideSlug: "ffta2",
            schemaVersion: 2,
            exportedAt: "2026-01-01T00:00:00.000Z",
            checked: tooMany,
            preferences: {},
            preferenceUpdatedAt: {},
        });
        assert.throws(() => parseProgressBackup(rawTooMany), /4,000/);
    });

    test("accepts notes.playthrough at 4000 chars and rejects 4001 chars in parseProgressBackup", () => {
        const exactNote = "n".repeat(MAX_PREFERENCE_STRING_LENGTH);
        const built = buildProgressBackup(
            {},
            { "notes.playthrough": exactNote },
            { "notes.playthrough": 1700000000000 },
        );
        const parsed = parseProgressBackup(JSON.stringify(built));
        assert.equal(parsed.preferences["notes.playthrough"], exactNote);
        assert.equal(parsed.preferences["notes.playthrough"].length, 4000);

        const oversizedPayload = JSON.stringify({
            format: "ffta2-progress-v2",
            guideSlug: "ffta2",
            schemaVersion: 2,
            exportedAt: "2026-01-01T00:00:00.000Z",
            checked: {},
            preferences: {
                "notes.playthrough": "n".repeat(
                    MAX_PREFERENCE_STRING_LENGTH + 1,
                ),
            },
            preferenceUpdatedAt: { "notes.playthrough": 1700000000000 },
        });
        assert.throws(
            () => parseProgressBackup(oversizedPayload),
            /4,000-character limit/,
        );
    });

    test("accepts 200 preference keys and rejects 201 preference keys in parseProgressBackup", () => {
        const exactPrefs = {};
        const exactTimestamps = {};
        for (let i = 0; i < MAX_PREFERENCE_KEYS; i += 1) {
            exactPrefs[`pref.${i}`] = true;
            exactTimestamps[`pref.${i}`] = 1700000000000 + i;
        }
        const built = buildProgressBackup({}, exactPrefs, exactTimestamps);
        const parsed = parseProgressBackup(JSON.stringify(built));
        assert.equal(Object.keys(parsed.preferences).length, 200);
        assert.equal(Object.keys(parsed.preferenceUpdatedAt).length, 200);

        const tooManyPrefsPayload = JSON.stringify({
            format: "ffta2-progress-v2",
            guideSlug: "ffta2",
            schemaVersion: 2,
            exportedAt: "2026-01-01T00:00:00.000Z",
            checked: {},
            preferences: { ...exactPrefs, "pref.overflow": true },
            preferenceUpdatedAt: exactTimestamps,
        });
        assert.throws(
            () => parseProgressBackup(tooManyPrefsPayload),
            /too many preference entries/,
        );
    });
});

describe("progressBackup strict validation and security", () => {
    test("rejects malformed JSON, wrong game, unsupported version, and incomplete files", () => {
        assert.throws(() => parseProgressBackup("{not json"), /JSON/);
        assert.throws(() => parseProgressBackup("[]"), /backup/);

        const base = {
            format: "ffta2-progress-v2",
            guideSlug: "ffta2",
            schemaVersion: 2,
            exportedAt: "2026-01-01T00:00:00.000Z",
            checked: {},
            preferences: {},
            preferenceUpdatedAt: {},
        };

        assert.throws(
            () => parseProgressBackup(JSON.stringify({ ...base, guideSlug: "ffta" })),
            /different game|unsupported format/,
        );
        assert.throws(
            () =>
                parseProgressBackup(
                    JSON.stringify({ ...base, format: "ffta-progress-v2" }),
                ),
            /different game|unsupported format/,
        );
        assert.throws(
            () => parseProgressBackup(JSON.stringify({ ...base, schemaVersion: 3 })),
            /version/,
        );
        assert.throws(
            () =>
                parseProgressBackup(
                    JSON.stringify({ ...base, exportedAt: "not-a-date" }),
                ),
            /malformed/,
        );
        assert.throws(
            () => parseProgressBackup(JSON.stringify({ ...base, extra: true })),
            /malformed/,
        );
        assert.throws(
            () =>
                parseProgressBackup(
                    JSON.stringify({ ...base, checked: { "mission:A1-01": "yes" } }),
                ),
            /invalid checked/,
        );
        assert.throws(
            () =>
                parseProgressBackup(
                    JSON.stringify({
                        ...base,
                        preferenceUpdatedAt: { "layout.wide": -5 },
                    }),
                ),
            /timestamp/,
        );
    });

    test("rejects prototype-pollution and Firestore-reserved ^__.*__$ keys everywhere", () => {
        const payloads = [
            '{"format":"ffta2-progress-v2","guideSlug":"ffta2","schemaVersion":2,"exportedAt":"2026-01-01T00:00:00.000Z","checked":{"__proto__":true},"preferences":{},"preferenceUpdatedAt":{}}',
            '{"format":"ffta2-progress-v2","guideSlug":"ffta2","schemaVersion":2,"exportedAt":"2026-01-01T00:00:00.000Z","checked":{"constructor":true},"preferences":{},"preferenceUpdatedAt":{}}',
            '{"format":"ffta2-progress-v2","guideSlug":"ffta2","schemaVersion":2,"exportedAt":"2026-01-01T00:00:00.000Z","checked":{"__name__":true},"preferences":{},"preferenceUpdatedAt":{}}',
            '{"format":"ffta2-progress-v2","guideSlug":"ffta2","schemaVersion":2,"exportedAt":"2026-01-01T00:00:00.000Z","checked":{},"preferences":{"__proto__":{"polluted":true}},"preferenceUpdatedAt":{}}',
            '{"format":"ffta2-progress-v2","guideSlug":"ffta2","schemaVersion":2,"exportedAt":"2026-01-01T00:00:00.000Z","checked":{},"preferences":{"nested":{"__reserved__":1}},"preferenceUpdatedAt":{}}',
            '{"format":"ffta2-progress-v2","guideSlug":"ffta2","schemaVersion":2,"exportedAt":"2026-01-01T00:00:00.000Z","checked":{},"preferences":{},"preferenceUpdatedAt":{"__proto__":123}}',
            '{"format":"ffta2-progress-v2","guideSlug":"ffta2","schemaVersion":2,"exportedAt":"2026-01-01T00:00:00.000Z","checked":{},"preferences":{},"preferenceUpdatedAt":{"__internal__":123}}',
            '{"format":"ffta2-progress-v2","guideSlug":"ffta2","schemaVersion":2,"exportedAt":"2026-01-01T00:00:00.000Z","checked":{},"preferences":{},"preferenceUpdatedAt":{},"__proto__":{"polluted":true}}',
        ];

        for (const payload of payloads) {
            assert.throws(
                () => parseProgressBackup(payload),
                /unsafe|invalid|malformed/,
                `expected rejection for payload: ${payload}`,
            );
        }

        assert.equal(({}).polluted, undefined);
    });

    test("rejects rule-incompatible notes.playthrough and view.missions.mode values on backup import", () => {
        const base = {
            format: "ffta2-progress-v2",
            guideSlug: "ffta2",
            schemaVersion: 2,
            exportedAt: "2026-01-01T00:00:00.000Z",
            checked: {},
            preferenceUpdatedAt: {},
        };
        assert.throws(
            () =>
                parseProgressBackup(
                    JSON.stringify({ ...base, preferences: { "notes.playthrough": 123 } }),
                ),
            /invalid value/,
        );
        assert.throws(
            () =>
                parseProgressBackup(
                    JSON.stringify({ ...base, preferences: { "view.missions.mode": "bogus" } }),
                ),
            /invalid value/,
        );
    });
});
