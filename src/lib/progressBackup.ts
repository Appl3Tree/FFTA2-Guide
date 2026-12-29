import {
    isPlainProgressMap,
    isPreferenceScalar,
    isPreferenceTimestamp,
    isSafePreferenceKey,
    isSafeProgressKey,
    isValidRuleConstrainedPreference,
    MAX_CHECKED_KEYS,
    MAX_PREFERENCE_DEPTH,
    MAX_PREFERENCE_KEYS,
    MAX_PREFERENCE_STRING_LENGTH,
    sanitizeCheckedMap,
    sanitizePreferencesMap,
} from "./progressSync.ts";

export { MAX_CHECKED_KEYS, MAX_PREFERENCE_KEYS, MAX_PREFERENCE_STRING_LENGTH };
export const MAX_BACKUP_BYTES = 1024 * 1024;

export type Ffta2ProgressBackup = {
    format: "ffta2-progress-v2";
    guideSlug: "ffta2";
    schemaVersion: 2;
    exportedAt: string;
    checked: Record<string, boolean>;
    preferences: Record<string, unknown>;
    preferenceUpdatedAt: Record<string, number>;
};

const FORMAT = "ffta2-progress-v2";
const GUIDE_SLUG = "ffta2";
const UNSAFE_KEY = "The backup contains an unsafe or invalid key.";
const CHECKED_LIMIT = `The backup can contain at most ${MAX_CHECKED_KEYS.toLocaleString("en-US")} checked entries.`;
const INVALID_PREFERENCES = "The backup has invalid guide preferences.";
const PREFERENCE_STRING_LIMIT = `Playthrough notes or preference text exceeds the ${MAX_PREFERENCE_STRING_LENGTH.toLocaleString("en-US")}-character limit.`;
const PREFERENCE_KEYS_LIMIT = `Backup contains too many preference entries (maximum ${MAX_PREFERENCE_KEYS.toLocaleString("en-US")}).`;

function checkBackupSize(text: string) {
    // Each UTF-16 code unit encodes to at most 3 UTF-8 bytes.
    if (text.length > MAX_BACKUP_BYTES || (text.length > MAX_BACKUP_BYTES / 3 &&
        new TextEncoder().encode(text).byteLength > MAX_BACKUP_BYTES)) {
        throw new Error("The backup is larger than 1 MiB.");
    }
}

export function buildProgressBackup(
    checked: Record<string, boolean>,
    preferences: Record<string, unknown>,
    preferenceUpdatedAt: Record<string, number>,
): Ffta2ProgressBackup {
    const cleanChecked = sanitizeCheckedMap(checked, MAX_CHECKED_KEYS + 1);
    if (Object.keys(cleanChecked).length > MAX_CHECKED_KEYS) throw new Error(CHECKED_LIMIT);
    const backup: Ffta2ProgressBackup = {
        format: FORMAT,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        exportedAt: new Date().toISOString(),
        checked: cleanChecked,
        ...sanitizePreferencesMap(preferences, preferenceUpdatedAt),
    };
    checkBackupSize(JSON.stringify(backup, null, 2));
    return backup;
}

function validatePreferenceValue(value: unknown, remainingDepth: number) {
    if (isPreferenceScalar(value)) {
        if (typeof value === "string" && value.length > MAX_PREFERENCE_STRING_LENGTH) {
            throw new Error(PREFERENCE_STRING_LIMIT);
        }
        return;
    }
    if (remainingDepth === 0) throw new Error(INVALID_PREFERENCES);
    if (Array.isArray(value)) {
        for (const item of value) {
            if (Array.isArray(item)) throw new Error(INVALID_PREFERENCES);
            validatePreferenceValue(item, remainingDepth - 1);
        }
        return;
    }
    if (!isPlainProgressMap(value)) throw new Error(INVALID_PREFERENCES);
    for (const key of Object.keys(value)) {
        if (!isSafePreferenceKey(key)) throw new Error(UNSAFE_KEY);
        validatePreferenceValue(value[key], remainingDepth - 1);
    }
}

export function parseProgressBackup(rawText: string): Ffta2ProgressBackup {
    checkBackupSize(rawText);
    let backup: unknown;
    try {
        backup = JSON.parse(rawText) as unknown;
    } catch {
        throw new Error("This file is not readable JSON. Choose an FFTA2 progress backup.");
    }
    if (!isPlainProgressMap(backup)) {
        throw new Error("This file is not an FFTA2 progress backup.");
    }
    if (backup.guideSlug !== GUIDE_SLUG || backup.format !== FORMAT) {
        throw new Error("This backup is for a different game or uses an unsupported format.");
    }
    if (backup.schemaVersion !== 2) throw new Error("This backup version is not supported.");
    if (Object.keys(backup).length !== 7 || typeof backup.exportedAt !== "string" ||
        !Number.isFinite(Date.parse(backup.exportedAt)) || !isPlainProgressMap(backup.checked) ||
        !isPlainProgressMap(backup.preferences) || !isPlainProgressMap(backup.preferenceUpdatedAt)) {
        throw new Error("This FFTA2 backup is incomplete or malformed.");
    }

    const checkedKeys = Object.keys(backup.checked);
    if (checkedKeys.length > MAX_CHECKED_KEYS) throw new Error(CHECKED_LIMIT);
    for (const key of checkedKeys) {
        if (!isSafeProgressKey(key)) throw new Error(UNSAFE_KEY);
        if (typeof backup.checked[key] !== "boolean") throw new Error("The backup has invalid checked progress.");
    }
    if (Object.keys(backup.preferences).length > MAX_PREFERENCE_KEYS) {
        throw new Error(PREFERENCE_KEYS_LIMIT);
    }
    validatePreferenceValue(backup.preferences, MAX_PREFERENCE_DEPTH + 1);
    for (const key of Object.keys(backup.preferences)) {
        if (!isValidRuleConstrainedPreference(key, backup.preferences[key])) {
            throw new Error(`The backup has an invalid value for preference "${key}".`);
        }
    }
    const preferenceTimestampKeys = Object.keys(backup.preferenceUpdatedAt);
    if (preferenceTimestampKeys.length > MAX_PREFERENCE_KEYS) {
        throw new Error(PREFERENCE_KEYS_LIMIT);
    }
    for (const key of preferenceTimestampKeys) {
        if (!isSafePreferenceKey(key)) throw new Error(UNSAFE_KEY);
        if (!isPreferenceTimestamp(backup.preferenceUpdatedAt[key])) {
            throw new Error("The backup has invalid preference timestamps.");
        }
    }

    return {
        format: FORMAT,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        exportedAt: backup.exportedAt,
        checked: sanitizeCheckedMap(backup.checked),
        ...sanitizePreferencesMap(backup.preferences, backup.preferenceUpdatedAt),
    };
}
