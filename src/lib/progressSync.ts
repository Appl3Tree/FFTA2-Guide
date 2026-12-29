export const MAX_CHECKED_KEYS = 4000;
export const MAX_PLAYTHROUGH_NOTES_LENGTH = 4000;
export const MAX_PREFERENCE_STRING_LENGTH = 4000;
export const MAX_PREFERENCE_KEYS = 200;

export const STORAGE_KEY_CHECKED = "ffta2Guide.checked";
export const STORAGE_KEY_PREFERENCES = "ffta2Guide.preferences.v1";
export const STORAGE_KEY_SYNC_BASELINE = "ffta2Guide.syncBaseline.v1";

export type CheckedMap = Record<string, boolean>;
export type PreferenceMaps = {
    preferences: Record<string, unknown>;
    preferenceUpdatedAt: Record<string, number>;
};
export type CloudProgress = PreferenceMaps & { checked: CheckedMap };
export type SyncBaseline = {
    uid: string | null;
    checked: CheckedMap;
    dirtyWhileSignedOut?: boolean;
};

const prototypeKeys = new Set([
    ...Object.getOwnPropertyNames(Object.prototype).map((key) => key.toLowerCase()),
    "prototype",
]);

export function isPlainProgressMap(value: unknown): value is Record<string, unknown> {
    if (value === null || typeof value !== "object") return false;
    const prototype: unknown = Object.getPrototypeOf(value);
    return prototype === null || prototype === Object.prototype;
}

export function isSafePreferenceKey(key: string): boolean {
    return key.length > 0 && !prototypeKeys.has(key.toLowerCase()) && !/^__.*__$/s.test(key);
}

export function isSafeProgressKey(key: string): boolean {
    return key.length <= 180 && key !== "." && key !== ".." && key.trim() === key &&
        // Real FFTA2 ability/gear IDs include accents, `?`, `%`, and `↑` (e.g. `lv-?-holy`, `attack↑`, `100%-wool`, `épéeprisme`).
        /^[\p{L}\p{N}:._ ?%↑-]+$/u.test(key) && isSafePreferenceKey(key);
}

function map<T>(): Record<string, T> {
    return Object.create(null) as Record<string, T>;
}

export function sanitizeCheckedMap(value: unknown, maxKeys = MAX_CHECKED_KEYS): CheckedMap {
    const checked = map<boolean>();
    if (!isPlainProgressMap(value)) return checked;

    let count = 0;
    for (const key of Object.keys(value)) {
        if (count >= maxKeys) break;
        if (value[key] === true && isSafeProgressKey(key)) {
            checked[key] = true;
            count += 1;
        }
    }
    return checked;
}

// The preferences map itself takes one level of Firestore's nesting limit.
export const MAX_PREFERENCE_DEPTH = 19;

export function isPreferenceScalar(value: unknown): value is string | number | boolean | null {
    return value === null || typeof value === "string" || typeof value === "boolean" ||
        (typeof value === "number" && Number.isFinite(value));
}

export function isPreferenceTimestamp(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function sanitizePreferenceValue(value: unknown, remainingDepth: number): unknown {
    if (isPreferenceScalar(value)) {
        return typeof value === "string" && value.length > MAX_PREFERENCE_STRING_LENGTH
            ? value.slice(0, MAX_PREFERENCE_STRING_LENGTH)
            : value;
    }
    if (remainingDepth === 0) return undefined;
    if (Array.isArray(value)) {
        const items: unknown[] = [];
        for (const item of value) {
            // Firestore supports arrays inside maps, but not direct nested arrays.
            if (Array.isArray(item)) return undefined;
            const cleanItem = sanitizePreferenceValue(item, remainingDepth - 1);
            if (cleanItem === undefined) return undefined;
            items.push(cleanItem);
        }
        return items;
    }
    if (!isPlainProgressMap(value)) return undefined;
    const clean = map<unknown>();
    for (const key of Object.keys(value)) {
        if (!isSafePreferenceKey(key)) continue;
        const cleanValue = sanitizePreferenceValue(value[key], remainingDepth - 1);
        if (cleanValue !== undefined) clean[key] = cleanValue;
    }
    return clean;
}

export function isValidRuleConstrainedPreference(key: string, value: unknown): boolean {
    if (key === "notes.playthrough") {
        return typeof value === "string" && value.length <= MAX_PLAYTHROUGH_NOTES_LENGTH;
    }
    if (key === "view.missions.mode") {
        return value === "route" || value === "index";
    }
    return true;
}

export function sanitizePreferencesMap(values: unknown, updatedAt: unknown): PreferenceMaps {
    const preferences = map<unknown>();
    const droppedKeys = new Set<string>();
    if (isPlainProgressMap(values)) {
        let count = 0;
        for (const key of Object.keys(values)) {
            if (count >= MAX_PREFERENCE_KEYS) break;
            if (!isSafePreferenceKey(key)) continue;
            const cleanValue = sanitizePreferenceValue(values[key], MAX_PREFERENCE_DEPTH);
            if (cleanValue !== undefined && isValidRuleConstrainedPreference(key, cleanValue)) {
                preferences[key] = cleanValue;
                count += 1;
            } else if (!isValidRuleConstrainedPreference(key, cleanValue)) {
                droppedKeys.add(key);
            }
        }
    }
    const preferenceUpdatedAt = sanitizePreferenceTimestamps(updatedAt);
    for (const key of droppedKeys) {
        delete preferenceUpdatedAt[key];
    }
    return {
        preferences,
        preferenceUpdatedAt,
    };
}

function sanitizePreferenceTimestamps(source: unknown): Record<string, number> {
    const timestamps = map<number>();
    if (isPlainProgressMap(source)) {
        let count = 0;
        for (const key of Object.keys(source)) {
            if (count >= MAX_PREFERENCE_KEYS) break;
            const timestamp = source[key];
            if (isPreferenceTimestamp(timestamp) && isSafePreferenceKey(key)) {
                timestamps[key] = timestamp;
                count += 1;
            }
        }
    }
    return timestamps;
}

export function parseCloudV2Doc(data: unknown, expectedSlug: string): CloudProgress | null {
    if (data === undefined) return { checked: map<boolean>(), ...sanitizePreferencesMap(undefined, undefined) };
    if (!isPlainProgressMap(data) || !Object.hasOwn(data, "guideSlug") ||
        data.guideSlug !== expectedSlug || !Object.hasOwn(data, "schemaVersion") ||
        (data.schemaVersion !== 1 && data.schemaVersion !== 2) ||
        !Object.hasOwn(data, "checked") || !isPlainProgressMap(data.checked)) return null;

    const isV2 = data.schemaVersion === 2;
    return {
        checked: sanitizeCheckedMap(data.checked, Infinity),
        ...sanitizePreferencesMap(
            isV2 && Object.hasOwn(data, "preferences") ? data.preferences : undefined,
            isV2 && Object.hasOwn(data, "preferenceUpdatedAt") ? data.preferenceUpdatedAt : undefined,
        ),
    };
}

export function resolveSyncBaseline(
    uid: string,
    cloudExists: boolean,
    storedBaseline: unknown,
): CheckedMap | null {
    if (isPlainProgressMap(storedBaseline) && storedBaseline.dirtyWhileSignedOut === true) {
        return null;
    }
    const matchesUid = isPlainProgressMap(storedBaseline) &&
        Object.hasOwn(storedBaseline, "uid") && storedBaseline.uid === uid;
    if (!cloudExists) {
        return storedBaseline == null || matchesUid ? map<boolean>() : null;
    }
    if (!matchesUid || !Object.hasOwn(storedBaseline, "checked") ||
        !isPlainProgressMap(storedBaseline.checked)) return null;
    return sanitizeCheckedMap(storedBaseline.checked, Infinity);
}

// Internal snapshots store only true: absent means unchecked.
export function sameChecked(left: CheckedMap, right: CheckedMap): boolean {
    if (left === right) return true;
    const keys = Object.keys(left);
    return keys.length === Object.keys(right).length && keys.every((key) => Object.hasOwn(right, key));
}

type CheckedDivergence = { merged: CheckedMap; onlyLocal: string[]; onlyCloud: string[] };

export function describeCheckedDivergence(
    local: CheckedMap,
    cloud: CheckedMap,
    baseline: CheckedMap | null,
): CheckedDivergence {
    const merged = map<boolean>();
    const onlyLocal: string[] = [];
    const onlyCloud: string[] = [];
    for (const key of Object.keys(local)) {
        if (Object.hasOwn(cloud, key)) {
            merged[key] = true;
        } else {
            onlyLocal.push(key);
            // An item present at the baseline was explicitly unchecked in the cloud.
            if (!baseline || !Object.hasOwn(baseline, key)) merged[key] = true;
        }
    }
    for (const key of Object.keys(cloud)) {
        if (Object.hasOwn(local, key)) continue;
        onlyCloud.push(key);
        // Likewise, do not resurrect an item explicitly unchecked here.
        if (!baseline || !Object.hasOwn(baseline, key)) merged[key] = true;
    }
    return { merged, onlyLocal: onlyLocal.sort(), onlyCloud: onlyCloud.sort() };
}

type CheckedReconciliation =
    | { status: "resolved"; next: CheckedMap; shouldWriteCloud: boolean }
    | ({ status: "conflict" } & CheckedDivergence);

export function reconcileChecked3Way(
    localValues: CheckedMap,
    cloudValues: CheckedMap,
    baselineValues: CheckedMap | null,
): CheckedReconciliation {
    const local = sanitizeCheckedMap(localValues, Infinity);
    const cloud = sanitizeCheckedMap(cloudValues, Infinity);
    const baseline = baselineValues === null ? null : sanitizeCheckedMap(baselineValues, Infinity);
    if (sameChecked(local, cloud) || (baseline !== null && sameChecked(local, baseline))) {
        return { status: "resolved", next: cloud, shouldWriteCloud: false };
    }
    if (baseline !== null && sameChecked(cloud, baseline)) {
        return { status: "resolved", next: local, shouldWriteCloud: true };
    }
    // Without a shared baseline, even an empty side could mean an intentional clear.
    return { status: "conflict", ...describeCheckedDivergence(local, cloud, baseline) };
}

function capPreferenceMaps(maps: PreferenceMaps): PreferenceMaps {
    const prefKeys = Object.keys(maps.preferences);
    const tsKeys = Object.keys(maps.preferenceUpdatedAt);
    if (prefKeys.length <= MAX_PREFERENCE_KEYS && tsKeys.length <= MAX_PREFERENCE_KEYS) {
        return maps;
    }

    const cappedPrefs =
        prefKeys.length <= MAX_PREFERENCE_KEYS ? maps.preferences : map<unknown>();
    if (prefKeys.length > MAX_PREFERENCE_KEYS) {
        prefKeys.sort((left, right) => {
            const diff =
                (maps.preferenceUpdatedAt[right] ?? -1) -
                (maps.preferenceUpdatedAt[left] ?? -1);
            return diff !== 0 ? diff : left.localeCompare(right);
        });
        for (let index = 0; index < MAX_PREFERENCE_KEYS; index += 1) {
            const key = prefKeys[index];
            cappedPrefs[key] = maps.preferences[key];
        }
    }

    const cappedTimestamps =
        tsKeys.length <= MAX_PREFERENCE_KEYS ? maps.preferenceUpdatedAt : map<number>();
    if (tsKeys.length > MAX_PREFERENCE_KEYS) {
        tsKeys.sort((left, right) => {
            const leftLive = Object.hasOwn(cappedPrefs, left) ? 1 : 0;
            const rightLive = Object.hasOwn(cappedPrefs, right) ? 1 : 0;
            if (leftLive !== rightLive) return rightLive - leftLive;
            const diff =
                maps.preferenceUpdatedAt[right] - maps.preferenceUpdatedAt[left];
            return diff !== 0 ? diff : left.localeCompare(right);
        });
        for (let index = 0; index < MAX_PREFERENCE_KEYS; index += 1) {
            const key = tsKeys[index];
            cappedTimestamps[key] = maps.preferenceUpdatedAt[key];
        }
    }

    return {
        preferences: cappedPrefs,
        preferenceUpdatedAt: cappedTimestamps,
    };
}

export function mergePreferences(
    localValues: unknown,
    localUpdatedAt: unknown,
    cloudValues: unknown,
    cloudUpdatedAt: unknown,
): PreferenceMaps {
    const local = sanitizePreferencesMap(localValues, localUpdatedAt);
    const cloud = sanitizePreferencesMap(cloudValues, cloudUpdatedAt);
    for (const key of Object.keys(local.preferences)) {
        const localTime = local.preferenceUpdatedAt[key];
        const cloudTime = cloud.preferenceUpdatedAt[key];
        if (!Object.hasOwn(cloud.preferences, key) || (localTime ?? 0) >= (cloudTime ?? 0)) {
            cloud.preferences[key] = local.preferences[key];
            if (localTime === undefined) delete cloud.preferenceUpdatedAt[key];
            else cloud.preferenceUpdatedAt[key] = localTime;
        }
    }
    for (const key of Object.keys(local.preferenceUpdatedAt)) {
        if (!Object.hasOwn(cloud.preferences, key) &&
            local.preferenceUpdatedAt[key] > (cloud.preferenceUpdatedAt[key] ?? -1)) {
            cloud.preferenceUpdatedAt[key] = local.preferenceUpdatedAt[key];
        }
    }
    return capPreferenceMaps(cloud);
}

/**
 * Persists an adopted v2 cloud progress snapshot to the three cloud-synced
 * localStorage keys only (`ffta2Guide.checked`, `ffta2Guide.preferences.v1`,
 * `ffta2Guide.syncBaseline.v1`). Deliberately never touches local-only keys
 * such as `ff-guides:companion:ffta2`.
 */
export function persistCloudAdoption(
    storage: Pick<Storage, "setItem"> | null | undefined,
    uid: string,
    cloud: CloudProgress,
    next: CloudProgress,
) {
    if (!storage) return;
    try {
        storage.setItem(STORAGE_KEY_CHECKED, JSON.stringify(next.checked));
        storage.setItem(
            STORAGE_KEY_PREFERENCES,
            JSON.stringify({
                values: next.preferences,
                updatedAt: next.preferenceUpdatedAt,
            }),
        );
        storage.setItem(
            STORAGE_KEY_SYNC_BASELINE,
            JSON.stringify({ uid, checked: cloud.checked }),
        );
    } catch {
        // Local persistence is best-effort; cloud sync still retains the state.
    }
}
