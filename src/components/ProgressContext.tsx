import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import type { Auth, User } from "firebase/auth";
import type * as FirebaseRuntime from "../lib/firebase";
import { firebaseEnabled, GUIDE_SLUG } from "../lib/firebaseConfig";
import {
    describeCheckedDivergence,
    isPlainProgressMap,
    isSafePreferenceKey,
    isSafeProgressKey,
    MAX_CHECKED_KEYS,
    MAX_PREFERENCE_KEYS,
    mergePreferences,
    parseCloudV2Doc,
    persistCloudAdoption,
    reconcileChecked3Way,
    resolveSyncBaseline,
    sameChecked,
    sanitizeCheckedMap,
    sanitizePreferencesMap,
    STORAGE_KEY_CHECKED,
    STORAGE_KEY_PREFERENCES,
    STORAGE_KEY_SYNC_BASELINE,
    type CheckedMap,
    type CloudProgress,
    type PreferenceMaps,
} from "../lib/progressSync";

type FirebaseRuntimeModule = typeof FirebaseRuntime;

type ProgressMap = CheckedMap;
export type GuidePreferences = Record<string, unknown>;
type PreferenceTimestamps = Record<string, number>;
type PreferenceValue<T> = T | ((current: T | undefined) => T);
type AuthStatus = "disabled" | "loading" | "signed-out" | "signed-in";
type SyncStatus = "local-only" | "idle" | "loading" | "syncing" | "saved" | "error";
export type SyncConflictChoice = "local" | "cloud" | "merge";

export interface SyncConflict {
    local: ProgressMap;
    cloud: ProgressMap;
    merged: ProgressMap;
    localOnly: string[];
    cloudOnly: string[];
    localCount: number;
    cloudCount: number;
    mergedCount: number;
    isCrossAccount: boolean;
    preferenceDiffCount: number;
}

export interface CheckedProgressContextValue {
    checked: ProgressMap;
    setCheck: (key: string, next?: boolean) => void;
    toggleCheck: (key: string) => void;
}

interface PreferencesContextValue {
    preferences: GuidePreferences;
    preferenceUpdatedAt: PreferenceTimestamps;
    setPreference: <T>(key: string, next: PreferenceValue<T>) => void;
}

export interface ProgressContextValue {
    checked: ProgressMap;
    preferences: GuidePreferences;
    preferenceUpdatedAt: PreferenceTimestamps;
    setCheck: (key: string, next?: boolean) => void;
    setPreference: <T>(key: string, next: PreferenceValue<T>) => void;
    replaceAllProgress: (
        nextChecked: Record<string, boolean>,
        nextPreferences?: Record<string, unknown>,
        nextPrefUpdatedAt?: Record<string, number>,
    ) => void;
    mergeImportedProgress: (
        importedChecked: Record<string, boolean>,
        importedPreferences?: Record<string, unknown>,
        importedPrefUpdatedAt?: Record<string, number>,
    ) => void;
    user: User | null;
    authStatus: AuthStatus;
    syncStatus: SyncStatus;
    authError: string | null;
    authNotice: string | null;
    syncError: string | null;
    syncConflict: SyncConflict | null;
    progressSession: number;
    getProgressSession: () => number;
    createAccountWithEmail: (email: string, password: string) => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
    signInWithEmail: (email: string, password: string) => Promise<void>;
    signInWithGoogle: () => Promise<void>;
    signOut: () => Promise<void>;
    resolveSyncConflict: (choice: SyncConflictChoice) => void;
    retrySync: () => Promise<void>;
}

const CheckedProgressContext = createContext<
    CheckedProgressContextValue | undefined
>(undefined);
const PreferencesContext = createContext<PreferencesContextValue | undefined>(
    undefined,
);
const ProgressContext = createContext<ProgressContextValue | undefined>(
    undefined,
);

const LEGACY_CHECKLIST_PREFERENCES_KEY =
    "ffta2-guide:checklist-preferences:v1";
const LEGACY_WIDE_LAYOUT_KEY = "ffta2-guide:wide-layout";
const SYNC_DEBOUNCE_MS = 1000;
const SIGN_OUT_FLUSH_MS = 1500;
const CHECKED_CAP_MESSAGE = `Cloud sync supports up to ${MAX_CHECKED_KEYS.toLocaleString("en-US")} checked items. Uncheck extra items to resume cloud sync.`;
const CONFLICT_CAP_MESSAGE = `That option has more than ${MAX_CHECKED_KEYS.toLocaleString("en-US")} checked items, which exceeds the cloud sync limit. Choose Use Cloud or reduce checked items first.`;
const INCOMPATIBLE_SCHEMA_MESSAGE =
    "Your cloud save uses a newer or incompatible format. Cloud sync is paused so your cloud data is not overwritten.";
const OFFLINE_CLOUD_MESSAGE =
    "Could not reach the cloud. Check your connection and retry.";
const LOAD_CLOUD_MESSAGE =
    "Could not load cloud progress. Check your connection and retry.";
const SAVE_CLOUD_MESSAGE =
    "Could not save progress to the cloud. Check your connection and retry.";

type CloudConflictState = {
    syncGen: number;
    cloud: CloudProgress;
    baseline: CheckedMap | null;
    isCrossAccount: boolean;
};

type InFlightWrite = {
    snapshot: CloudProgress;
    done?: Promise<void>;
};

function readStoredJson(key: string): unknown {
    if (typeof window === "undefined") return null;
    try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? null : (JSON.parse(raw) as unknown);
    } catch {
        return null;
    }
}

function writeStoredJson(key: string, value: unknown) {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Local persistence is best-effort; cloud sync still gets a chance.
    }
}

function markSignedOutBaselineDirty() {
    const existing = readStoredJson(STORAGE_KEY_SYNC_BASELINE);
    const existingUid =
        isPlainProgressMap(existing) && typeof existing.uid === "string"
            ? existing.uid
            : null;
    writeStoredJson(STORAGE_KEY_SYNC_BASELINE, {
        uid: existingUid,
        checked: {},
        dirtyWhileSignedOut: true,
    });
}

function readLocalProgress(): ProgressMap {
    return sanitizeCheckedMap(readStoredJson(STORAGE_KEY_CHECKED), Infinity);
}

function readLocalPreferences(): PreferenceMaps {
    if (typeof window === "undefined") {
        return sanitizePreferencesMap(undefined, undefined);
    }

    let rawText: string | null = null;
    try {
        rawText = window.localStorage.getItem(STORAGE_KEY_PREFERENCES);
    } catch {
        return sanitizePreferencesMap(undefined, undefined);
    }

    if (rawText !== null) {
        try {
            const parsed = JSON.parse(rawText) as unknown;
            if (isPlainProgressMap(parsed)) {
                return sanitizePreferencesMap(parsed.values, parsed.updatedAt);
            }
        } catch {
            // Fall through to empty sanitized maps if v1 storage is corrupt.
        }
        return sanitizePreferencesMap(undefined, undefined);
    }

    // Only migrate legacy keys before v1 preference storage exists so clearing preferences never resurrects them.
    const preferences = Object.create(null) as GuidePreferences;
    const preferenceUpdatedAt = Object.create(null) as PreferenceTimestamps;
    const migratedAt = Date.now();

    const legacyChecklists = readStoredJson(LEGACY_CHECKLIST_PREFERENCES_KEY);
    if (isPlainProgressMap(legacyChecklists)) {
        const cleaned = sanitizePreferencesMap(
            { checklists: legacyChecklists },
            { checklists: migratedAt },
        );
        if (Object.hasOwn(cleaned.preferences, "checklists")) {
            preferences.checklists = cleaned.preferences.checklists;
            preferenceUpdatedAt.checklists = migratedAt;
        }
    }

    try {
        const legacyWide = window.localStorage.getItem(LEGACY_WIDE_LAYOUT_KEY);
        if (legacyWide === "true" || legacyWide === "false") {
            preferences["layout.wide"] = legacyWide === "true";
            preferenceUpdatedAt["layout.wide"] = migratedAt;
        }
    } catch {
        // Ignore restricted storage.
    }

    return { preferences, preferenceUpdatedAt };
}

function writeLocalPreferences(state: PreferenceMaps) {
    writeStoredJson(STORAGE_KEY_PREFERENCES, {
        values: state.preferences,
        updatedAt: state.preferenceUpdatedAt,
    });
}

function sameJsonValue(left: unknown, right: unknown): boolean {
    if (Object.is(left, right)) return true;
    if (
        left === null ||
        right === null ||
        typeof left !== "object" ||
        typeof right !== "object"
    ) {
        return false;
    }
    if (Array.isArray(left) || Array.isArray(right)) {
        return (
            Array.isArray(left) &&
            Array.isArray(right) &&
            left.length === right.length &&
            left.every((item, index) => sameJsonValue(item, right[index]))
        );
    }
    const leftRecord = left as Record<string, unknown>;
    const rightRecord = right as Record<string, unknown>;
    const leftKeys = Object.keys(leftRecord);
    return (
        leftKeys.length === Object.keys(rightRecord).length &&
        leftKeys.every(
            (key) =>
                Object.hasOwn(rightRecord, key) &&
                sameJsonValue(leftRecord[key], rightRecord[key]),
        )
    );
}

function samePreferenceMaps(left: PreferenceMaps, right: PreferenceMaps): boolean {
    return (
        sameJsonValue(left.preferences, right.preferences) &&
        sameJsonValue(left.preferenceUpdatedAt, right.preferenceUpdatedAt)
    );
}

function sameProgressSnapshot(
    left: CloudProgress,
    right: CloudProgress,
): boolean {
    return (
        sameChecked(left.checked, right.checked) &&
        samePreferenceMaps(left, right)
    );
}

function countPreferenceDiffs(
    localPrefs: GuidePreferences,
    cloudPrefs: GuidePreferences,
): number {
    const allKeys = new Set([
        ...Object.keys(localPrefs),
        ...Object.keys(cloudPrefs),
    ]);
    let diffCount = 0;
    for (const key of allKeys) {
        if (
            !Object.hasOwn(localPrefs, key) ||
            !Object.hasOwn(cloudPrefs, key) ||
            !sameJsonValue(localPrefs[key], cloudPrefs[key])
        ) {
            diffCount += 1;
        }
    }
    return diffCount;
}

function matchesPreferenceType<T>(raw: unknown, defaultValue: T): raw is T {
    if (raw === null || raw === undefined) return false;
    if (typeof defaultValue === "string") return typeof raw === "string";
    if (typeof defaultValue === "boolean") return typeof raw === "boolean";
    if (typeof defaultValue === "number") {
        return typeof raw === "number" && Number.isFinite(raw);
    }
    if (Array.isArray(defaultValue)) {
        if (!Array.isArray(raw)) return false;
        if (defaultValue.length === 0) {
            return raw.every(
                (item) =>
                    typeof item === "string" ||
                    typeof item === "boolean" ||
                    (typeof item === "number" && Number.isFinite(item)),
            );
        }
        return raw.every((item) =>
            matchesPreferenceType(item, defaultValue[0]),
        );
    }
    if (isPlainProgressMap(defaultValue)) return isPlainProgressMap(raw);
    return true;
}

function toAuthErrorMessage(error: unknown, fallback: string): string {
    const code =
        error !== null && typeof error === "object" && "code" in error
            ? error.code
            : undefined;
    switch (code) {
        case "auth/email-already-in-use":
            return "That email address already has an account.";
        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
            return "Email or password was not accepted.";
        case "auth/invalid-email":
            return "Enter a valid email address.";
        case "auth/popup-blocked":
            return "Sign-in popup was blocked by your browser. Allow popups for this site and try again.";
        case "auth/popup-closed-by-user":
        case "auth/cancelled-popup-request":
            return "Google sign-in was closed before finishing.";
        case "auth/too-many-requests":
            return "Too many attempts. Please wait a moment and try again.";
        case "auth/weak-password":
            return "Password must be at least 6 characters.";
        case "auth/network-request-failed":
            return "Network error while contacting the account service. Check your connection and try again.";
        default:
            return fallback;
    }
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
    const [checked, setChecked] = useState<ProgressMap>(readLocalProgress);
    const [preferenceState, setPreferenceState] =
        useState<PreferenceMaps>(readLocalPreferences);
    const [user, setUser] = useState<User | null>(null);
    const [authStatus, setAuthStatus] = useState<AuthStatus>(
        firebaseEnabled ? "loading" : "disabled",
    );
    const [syncStatus, setSyncStatus] = useState<SyncStatus>(
        firebaseEnabled ? "idle" : "local-only",
    );
    const [authError, setAuthError] = useState<string | null>(null);
    const [authNotice, setAuthNotice] = useState<string | null>(null);
    const [syncError, setSyncError] = useState<string | null>(null);
    const [cloudConflict, setCloudConflict] =
        useState<CloudConflictState | null>(null);
    const [progressSession, setProgressSession] = useState(0);

    const checkedRef = useRef(checked);
    const preferenceStateRef = useRef(preferenceState);
    const firebaseRuntimeRef = useRef<FirebaseRuntimeModule | null>(null);
    const activeUidRef = useRef<string | null>(null);
    // Monotonic account/session guard (changes on every auth transition, including A→B→A).
    const authGenRef = useRef(0);
    // Monotonic sync generation (changes on auth transitions and manual retrySync).
    const syncGenRef = useRef(0);
    const writeSeqRef = useRef(0);
    const confirmedWriteSeqRef = useRef(0);
    const saveTimerRef = useRef<number | null>(null);
    // Null until a compatible server snapshot has been accepted for this sync generation.
    const lastSyncedSnapshotRef = useRef<CloudProgress | null>(null);
    const inFlightWriteRef = useRef<InFlightWrite | null>(null);

    const cancelPendingSave = useCallback(() => {
        if (saveTimerRef.current !== null) {
            window.clearTimeout(saveTimerRef.current);
            saveTimerRef.current = null;
        }
    }, []);

    const invalidateSync = useCallback(() => {
        syncGenRef.current += 1;
        confirmedWriteSeqRef.current = writeSeqRef.current;
        cancelPendingSave();
        lastSyncedSnapshotRef.current = null;
        inFlightWriteRef.current = null;
    }, [cancelPendingSave]);

    const applyLocalChecked = useCallback((next: ProgressMap, persist = true) => {
        if (sameChecked(checkedRef.current, next)) return;
        checkedRef.current = next;
        if (persist) writeStoredJson(STORAGE_KEY_CHECKED, next);
        setChecked(next);
    }, []);

    const applyLocalPreferences = useCallback(
        (next: PreferenceMaps, persist = true) => {
            if (samePreferenceMaps(preferenceStateRef.current, next)) return;
            preferenceStateRef.current = next;
            if (persist) writeLocalPreferences(next);
            setPreferenceState(next);
        },
        [],
    );

    const currentSnapshot = useCallback(
        (): CloudProgress => ({
            checked: checkedRef.current,
            preferences: preferenceStateRef.current.preferences,
            preferenceUpdatedAt: preferenceStateRef.current.preferenceUpdatedAt,
        }),
        [],
    );

    const writeCloud = useCallback((): Promise<void> | undefined => {
        cancelPendingSave();
        const runtime = firebaseRuntimeRef.current;
        const uid = activeUidRef.current;
        const synced = lastSyncedSnapshotRef.current;
        if (!runtime || !uid || !synced || runtime.auth?.currentUser?.uid !== uid) {
            return;
        }

        const next = currentSnapshot();
        if (Object.keys(next.checked).length > MAX_CHECKED_KEYS) {
            setSyncError(CHECKED_CAP_MESSAGE);
            setSyncStatus("error");
            return;
        }

        const inFlight = inFlightWriteRef.current;
        if (inFlight && sameProgressSnapshot(inFlight.snapshot, next)) {
            return inFlight.done;
        }
        if (!inFlight && sameProgressSnapshot(synced, next)) {
            return;
        }

        const authGen = authGenRef.current;
        const syncGen = syncGenRef.current;
        const seq = ++writeSeqRef.current;
        const write: InFlightWrite = { snapshot: next };
        inFlightWriteRef.current = write;
        setSyncError(null);
        setSyncStatus("syncing");

        write.done = (async () => {
            try {
                await runtime.setDoc(runtime.guideDocRef(uid), {
                    checked: next.checked,
                    preferences: next.preferences,
                    preferenceUpdatedAt: next.preferenceUpdatedAt,
                    guideSlug: GUIDE_SLUG,
                    schemaVersion: 2,
                    updatedAt: runtime.serverTimestamp(),
                });
                if (
                    authGen !== authGenRef.current ||
                    syncGen !== syncGenRef.current ||
                    runtime.auth?.currentUser?.uid !== uid
                ) {
                    return;
                }
                // Persist every monotonically newer server-confirmed write so a subsequent failed write cannot resurrect unchecked items on reload.
                if (seq > confirmedWriteSeqRef.current) {
                    confirmedWriteSeqRef.current = seq;
                    writeStoredJson(STORAGE_KEY_SYNC_BASELINE, {
                        uid,
                        checked: next.checked,
                    });
                }
                if (seq !== writeSeqRef.current) {
                    return;
                }
                inFlightWriteRef.current = null;
                lastSyncedSnapshotRef.current = next;
                if (sameProgressSnapshot(currentSnapshot(), next)) {
                    setSyncStatus("saved");
                }
            } catch {
                if (
                    authGen !== authGenRef.current ||
                    syncGen !== syncGenRef.current ||
                    seq !== writeSeqRef.current ||
                    runtime.auth?.currentUser?.uid !== uid
                ) {
                    return;
                }
                cancelPendingSave();
                lastSyncedSnapshotRef.current = null;
                inFlightWriteRef.current = null;
                setSyncError(SAVE_CLOUD_MESSAGE);
                setSyncStatus("error");
            }
        })();

        return write.done;
    }, [cancelPendingSave, currentSnapshot]);

    const scheduleCloudWrite = useCallback(() => {
        cancelPendingSave();
        const pending = inFlightWriteRef.current;
        const expected = pending?.snapshot ?? lastSyncedSnapshotRef.current;
        if (!expected) return;

        const next = currentSnapshot();
        if (sameProgressSnapshot(next, expected)) {
            if (!pending) {
                setSyncError(null);
                setSyncStatus("saved");
            }
            return;
        }
        if (Object.keys(next.checked).length > MAX_CHECKED_KEYS) {
            setSyncError(CHECKED_CAP_MESSAGE);
            setSyncStatus("error");
            return;
        }
        setSyncError(null);
        setSyncStatus("syncing");
        saveTimerRef.current = window.setTimeout(() => {
            void writeCloud();
        }, SYNC_DEBOUNCE_MS);
    }, [cancelPendingSave, currentSnapshot, writeCloud]);

    const acceptCloudSnapshot = useCallback(
        (
            uid: string,
            cloud: CloudProgress,
            next: CloudProgress,
            writeImmediately = false,
        ) => {
            lastSyncedSnapshotRef.current = cloud;
            setCloudConflict(null);
            setSyncError(null);
            applyLocalChecked(next.checked, false);
            applyLocalPreferences(
                {
                    preferences: next.preferences,
                    preferenceUpdatedAt: next.preferenceUpdatedAt,
                },
                false,
            );
            let browserStorage: Storage | null = null;
            if (typeof window !== "undefined") {
                try {
                    browserStorage = window.localStorage;
                } catch {
                    browserStorage = null;
                }
            }
            persistCloudAdoption(browserStorage, uid, cloud, next);
            if (sameProgressSnapshot(cloud, next)) {
                setSyncStatus("saved");
            } else if (writeImmediately) {
                void writeCloud();
            } else {
                scheduleCloudWrite();
            }
        },
        [applyLocalChecked, applyLocalPreferences, scheduleCloudWrite, writeCloud],
    );

    const loadCloudProgress = useCallback(
        async (uid: string) => {
            const runtime = firebaseRuntimeRef.current;
            if (!runtime) return;

            invalidateSync();
            const authGen = authGenRef.current;
            const syncGen = syncGenRef.current;
            setCloudConflict(null);
            setSyncError(null);
            setSyncStatus("loading");

            try {
                const snapshot = await runtime.getDoc(runtime.guideDocRef(uid));
                if (
                    authGen !== authGenRef.current ||
                    syncGen !== syncGenRef.current ||
                    runtime.auth?.currentUser?.uid !== uid
                ) {
                    return;
                }

                if (snapshot.metadata.fromCache) {
                    setSyncError(OFFLINE_CLOUD_MESSAGE);
                    setSyncStatus("error");
                    return;
                }

                const cloud = parseCloudV2Doc(
                    snapshot.exists() ? snapshot.data() : undefined,
                    GUIDE_SLUG,
                );
                if (cloud === null) {
                    setSyncError(INCOMPATIBLE_SCHEMA_MESSAGE);
                    setSyncStatus("error");
                    return;
                }

                const storedBaseline = readStoredJson(STORAGE_KEY_SYNC_BASELINE);
                const baseline = resolveSyncBaseline(
                    uid,
                    snapshot.exists(),
                    storedBaseline,
                );
                const hasForeignBaseline =
                    isPlainProgressMap(storedBaseline) &&
                    typeof storedBaseline.uid === "string" &&
                    storedBaseline.uid.length > 0 &&
                    storedBaseline.uid !== uid;
                const dirtyWhileSignedOut =
                    isPlainProgressMap(storedBaseline) &&
                    storedBaseline.dirtyWhileSignedOut === true;
                const isCrossAccount =
                    hasForeignBaseline || dirtyWhileSignedOut;

                // Read live refs AFTER awaiting getDoc so edits made during loading are preserved.
                const liveChecked = checkedRef.current;
                const livePrefs = preferenceStateRef.current;
                const reconciliation = reconcileChecked3Way(
                    liveChecked,
                    cloud.checked,
                    baseline,
                );

                if (
                    reconciliation.status === "conflict" ||
                    (isCrossAccount && !samePreferenceMaps(livePrefs, cloud))
                ) {
                    setCloudConflict({
                        syncGen,
                        cloud,
                        baseline,
                        isCrossAccount,
                    });
                    setSyncStatus("idle");
                    return;
                }

                const mergedPrefs = mergePreferences(
                    livePrefs.preferences,
                    livePrefs.preferenceUpdatedAt,
                    cloud.preferences,
                    cloud.preferenceUpdatedAt,
                );
                const nextSnapshot: CloudProgress = {
                    checked: reconciliation.next,
                    preferences: mergedPrefs.preferences,
                    preferenceUpdatedAt: mergedPrefs.preferenceUpdatedAt,
                };
                acceptCloudSnapshot(uid, cloud, nextSnapshot);
            } catch {
                if (
                    authGen !== authGenRef.current ||
                    syncGen !== syncGenRef.current ||
                    runtime.auth?.currentUser?.uid !== uid
                ) {
                    return;
                }
                setSyncError(LOAD_CLOUD_MESSAGE);
                setSyncStatus("error");
            }
        },
        [acceptCloudSnapshot, invalidateSync],
    );

    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key === STORAGE_KEY_CHECKED) {
                applyLocalChecked(readLocalProgress(), false);
                scheduleCloudWrite();
            }
            if (event.key === STORAGE_KEY_PREFERENCES) {
                applyLocalPreferences(readLocalPreferences(), false);
                scheduleCloudWrite();
            }
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, [applyLocalChecked, applyLocalPreferences, scheduleCloudWrite]);

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === "hidden") {
                void writeCloud();
            }
        };
        const handlePageHide = () => {
            void writeCloud();
        };

        window.addEventListener("pagehide", handlePageHide);
        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => {
            window.removeEventListener("pagehide", handlePageHide);
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange,
            );
        };
    }, [writeCloud]);

    useEffect(() => {
        let active = true;
        let unsubscribe: (() => void) | undefined;

        if (!firebaseEnabled) {
            setAuthStatus("disabled");
            setSyncStatus("local-only");
            return;
        }

        const initializeFirebase = async () => {
            try {
                // Lazy-load Firebase Auth + Firestore only when cloud sync is configured.
                const runtime = await import("../lib/firebase");
                if (!active) return;

                firebaseRuntimeRef.current = runtime;
                const auth = runtime.auth;
                if (!auth) {
                    setAuthStatus("disabled");
                    setSyncStatus("local-only");
                    return;
                }

                unsubscribe = runtime.onAuthStateChanged(
                    auth,
                    (nextUser: User | null) => {
                    if (!active) return;

                    authGenRef.current += 1;
                    setProgressSession(authGenRef.current);
                    activeUidRef.current = nextUser?.uid ?? null;
                    setUser(nextUser);
                    setAuthError(null);
                    setAuthNotice(null);

                    if (!nextUser) {
                        invalidateSync();
                        setCloudConflict(null);
                        setSyncError(null);
                        setAuthStatus("signed-out");
                        setSyncStatus("idle");
                        return;
                    }

                    setAuthStatus("signed-in");
                    void loadCloudProgress(nextUser.uid);
                },
                );
            } catch {
                if (!active) return;
                setSyncError("Unable to initialize cloud progress.");
                setAuthStatus("disabled");
                setSyncStatus("error");
            }
        };

        void initializeFirebase();

        return () => {
            active = false;
            unsubscribe?.();
            authGenRef.current += 1;
            invalidateSync();
            activeUidRef.current = null;
        };
    }, [invalidateSync, loadCloudProgress]);

    const setCheck = useCallback(
        (key: string, next?: boolean) => {
            if (!isSafeProgressKey(key)) return;
            const prev = checkedRef.current;
            const current = Object.hasOwn(prev, key);
            const value = next ?? !current;
            if (value === current) return;

            const updated = Object.assign(
                Object.create(null) as ProgressMap,
                prev,
            );
            if (value) updated[key] = true;
            else delete updated[key];

            applyLocalChecked(updated);
            scheduleCloudWrite();
        },
        [applyLocalChecked, scheduleCloudWrite],
    );

    const toggleCheck = useCallback(
        (key: string) => {
            setCheck(key);
        },
        [setCheck],
    );

    const setPreference = useCallback(
        <T,>(key: string, next: PreferenceValue<T>) => {
            if (!isSafePreferenceKey(key)) return;
            const current = preferenceStateRef.current;
            const currentValue = current.preferences[key] as T | undefined;
            const rawNextValue =
                typeof next === "function"
                    ? (next as (value: T | undefined) => T)(currentValue)
                    : next;
            const cleaned = sanitizePreferencesMap({ [key]: rawNextValue }, {});
            if (!Object.hasOwn(cleaned.preferences, key)) return;
            const nextValue = cleaned.preferences[key];
            if (
                Object.hasOwn(current.preferences, key) &&
                sameJsonValue(currentValue, nextValue)
            ) {
                return;
            }

            const now = Math.max(
                Date.now(),
                (current.preferenceUpdatedAt[key] ?? 0) + 1,
            );
            const nextValues = Object.assign(
                Object.create(null) as GuidePreferences,
                current.preferences,
            );
            const nextTimestamps = Object.assign(
                Object.create(null) as PreferenceTimestamps,
                current.preferenceUpdatedAt,
            );
            nextValues[key] = nextValue;
            nextTimestamps[key] = now;

            const valueKeys = Object.keys(nextValues);
            if (valueKeys.length > MAX_PREFERENCE_KEYS) {
                valueKeys.sort(
                    (left, right) =>
                        (nextTimestamps[left] ?? -1) -
                        (nextTimestamps[right] ?? -1),
                );
                let excess = valueKeys.length - MAX_PREFERENCE_KEYS;
                for (const candidate of valueKeys) {
                    if (excess <= 0) break;
                    if (candidate === key) continue;
                    delete nextValues[candidate];
                    excess -= 1;
                }
            }

            const timestampKeys = Object.keys(nextTimestamps);
            if (timestampKeys.length > MAX_PREFERENCE_KEYS) {
                timestampKeys.sort((left, right) => {
                    const leftLive = Object.hasOwn(nextValues, left) ? 1 : 0;
                    const rightLive = Object.hasOwn(nextValues, right) ? 1 : 0;
                    if (leftLive !== rightLive) return leftLive - rightLive;
                    return nextTimestamps[left] - nextTimestamps[right];
                });
                let excess = timestampKeys.length - MAX_PREFERENCE_KEYS;
                for (const candidate of timestampKeys) {
                    if (excess <= 0) break;
                    if (candidate === key) continue;
                    delete nextTimestamps[candidate];
                    excess -= 1;
                }
            }

            applyLocalPreferences({
                preferences: nextValues,
                preferenceUpdatedAt: nextTimestamps,
            });
            scheduleCloudWrite();
        },
        [applyLocalPreferences, scheduleCloudWrite],
    );

    const replaceAllProgress = useCallback(
        (
            nextChecked: Record<string, boolean>,
            nextPreferences?: Record<string, unknown>,
            nextPrefUpdatedAt?: Record<string, number>,
        ) => {
            const cleanedChecked = sanitizeCheckedMap(
                nextChecked,
                MAX_CHECKED_KEYS + 1,
            );
            if (Object.keys(cleanedChecked).length > MAX_CHECKED_KEYS) {
                throw new Error(
                    `Progress cannot exceed ${MAX_CHECKED_KEYS.toLocaleString("en-US")} checked items.`,
                );
            }
            if (!activeUidRef.current) {
                // Signed-out clear/import must trigger SyncConflictDialog on next sign-in.
                markSignedOutBaselineDirty();
            }
            applyLocalChecked(cleanedChecked);
            if (nextPreferences !== undefined) {
                applyLocalPreferences(
                    sanitizePreferencesMap(
                        nextPreferences,
                        nextPrefUpdatedAt ?? {},
                    ),
                );
            }
            scheduleCloudWrite();
        },
        [applyLocalChecked, applyLocalPreferences, scheduleCloudWrite],
    );

    const mergeImportedProgress = useCallback(
        (
            importedChecked: Record<string, boolean>,
            importedPreferences?: Record<string, unknown>,
            importedPrefUpdatedAt?: Record<string, number>,
        ) => {
            const cleanedImport = sanitizeCheckedMap(importedChecked, Infinity);
            const mergedChecked = Object.assign(
                Object.create(null) as ProgressMap,
                checkedRef.current,
            );
            for (const key of Object.keys(cleanedImport)) {
                mergedChecked[key] = true;
            }
            if (Object.keys(mergedChecked).length > MAX_CHECKED_KEYS) {
                throw new Error(
                    `Merging this backup would exceed the ${MAX_CHECKED_KEYS.toLocaleString("en-US")} checked items limit.`,
                );
            }
            if (!activeUidRef.current) {
                markSignedOutBaselineDirty();
            }
            applyLocalChecked(mergedChecked);
            if (importedPreferences !== undefined) {
                const current = preferenceStateRef.current;
                applyLocalPreferences(
                    mergePreferences(
                        current.preferences,
                        current.preferenceUpdatedAt,
                        importedPreferences,
                        importedPrefUpdatedAt ?? {},
                    ),
                );
            }
            scheduleCloudWrite();
        },
        [applyLocalChecked, applyLocalPreferences, scheduleCloudWrite],
    );

    const syncConflict = useMemo<SyncConflict | null>(() => {
        if (!cloudConflict) return null;
        const divergence = describeCheckedDivergence(
            checked,
            cloudConflict.cloud.checked,
            cloudConflict.baseline,
        );
        return {
            local: checked,
            cloud: cloudConflict.cloud.checked,
            merged: divergence.merged,
            localOnly: divergence.onlyLocal,
            cloudOnly: divergence.onlyCloud,
            localCount: Object.keys(checked).length,
            cloudCount: Object.keys(cloudConflict.cloud.checked).length,
            mergedCount: Object.keys(divergence.merged).length,
            isCrossAccount: cloudConflict.isCrossAccount,
            preferenceDiffCount: countPreferenceDiffs(
                preferenceState.preferences,
                cloudConflict.cloud.preferences,
            ),
        };
    }, [checked, cloudConflict, preferenceState.preferences]);

    const resolveSyncConflict = useCallback(
        (choice: SyncConflictChoice) => {
            const runtime = firebaseRuntimeRef.current;
            const uid = activeUidRef.current;
            if (
                !runtime ||
                !uid ||
                runtime.auth?.currentUser?.uid !== uid ||
                !cloudConflict ||
                cloudConflict.syncGen !== syncGenRef.current ||
                lastSyncedSnapshotRef.current !== null
            ) {
                return;
            }

            // Read live refs at confirmation time so edits made while modal was open are never dropped.
            const liveChecked = checkedRef.current;
            const livePrefs = preferenceStateRef.current;
            const { cloud, baseline } = cloudConflict;

            const nextChecked =
                choice === "cloud"
                    ? cloud.checked
                    : choice === "local"
                      ? liveChecked
                      : describeCheckedDivergence(
                            liveChecked,
                            cloud.checked,
                            baseline,
                        ).merged;

            const nextPrefs =
                choice === "cloud"
                    ? {
                          preferences: cloud.preferences,
                          preferenceUpdatedAt: cloud.preferenceUpdatedAt,
                      }
                    : choice === "local"
                      ? livePrefs
                      : mergePreferences(
                            livePrefs.preferences,
                            livePrefs.preferenceUpdatedAt,
                            cloud.preferences,
                            cloud.preferenceUpdatedAt,
                        );

            if (
                choice !== "cloud" &&
                Object.keys(nextChecked).length > MAX_CHECKED_KEYS
            ) {
                setSyncError(CONFLICT_CAP_MESSAGE);
                setSyncStatus("error");
                return;
            }

            const nextSnapshot: CloudProgress = {
                checked: nextChecked,
                preferences: nextPrefs.preferences,
                preferenceUpdatedAt: nextPrefs.preferenceUpdatedAt,
            };
            acceptCloudSnapshot(uid, cloud, nextSnapshot, choice !== "cloud");
        },
        [acceptCloudSnapshot, cloudConflict],
    );

    const runAuthAction = useCallback(
        async (
            action: (
                runtime: FirebaseRuntimeModule,
                auth: Auth,
            ) => Promise<unknown>,
            fallbackError: string,
            notice?: string,
        ) => {
            const runtime = firebaseRuntimeRef.current;
            const auth = runtime?.auth;
            if (!runtime || !auth) {
                setAuthError("Cloud sign-in is not configured.");
                return;
            }
            setAuthError(null);
            setAuthNotice(null);
            const authGen = authGenRef.current;
            try {
                await action(runtime, auth);
                if (notice && authGen === authGenRef.current) {
                    setAuthNotice(notice);
                }
            } catch (error) {
                if (authGen === authGenRef.current) {
                    setAuthError(toAuthErrorMessage(error, fallbackError));
                }
            }
        },
        [],
    );

    const handleGoogleSignIn = useCallback(async () => {
        await runAuthAction(
            (runtime, auth) => {
                const provider = runtime.googleProvider;
                if (!provider) {
                    throw new Error("Google sign-in is not configured.");
                }
                return runtime.signInWithPopup(auth, provider);
            },
            "Unable to sign in with Google.",
        );
    }, [runAuthAction]);

    const handleEmailSignIn = useCallback(
        async (email: string, password: string) => {
            await runAuthAction(
                (runtime, auth) =>
                    runtime.signInWithEmailAndPassword(auth, email, password),
                "Unable to sign in with email.",
            );
        },
        [runAuthAction],
    );

    const handleEmailCreateAccount = useCallback(
        async (email: string, password: string) => {
            await runAuthAction(
                (runtime, auth) =>
                    runtime.createUserWithEmailAndPassword(
                        auth,
                        email,
                        password,
                    ),
                "Unable to create account.",
            );
        },
        [runAuthAction],
    );

    const handlePasswordReset = useCallback(
        async (email: string) => {
            await runAuthAction(
                (runtime, auth) => runtime.sendPasswordResetEmail(auth, email),
                "Unable to send password reset email.",
                "If an account exists for that email address, you will receive a password reset email.",
            );
        },
        [runAuthAction],
    );

    const handleSignOut = useCallback(async () => {
        const runtime = firebaseRuntimeRef.current;
        const auth = runtime?.auth;
        if (!runtime || !auth) return;

        setAuthError(null);
        setAuthNotice(null);

        const uid = activeUidRef.current;
        const authGen = authGenRef.current;
        const syncGen = syncGenRef.current;
        if (uid && auth.currentUser?.uid === uid) {
            const deadlineAt = Date.now() + SIGN_OUT_FLUSH_MS;
            while (
                auth.currentUser?.uid === uid &&
                authGenRef.current === authGen &&
                syncGenRef.current === syncGen
            ) {
                const pending = writeCloud();
                if (!pending) break;
                const remainingMs = deadlineAt - Date.now();
                if (remainingMs <= 0) break;
                let timedOut = false;
                let timer = 0;
                const timeout = new Promise<void>((resolve) => {
                    timer = window.setTimeout(() => {
                        timedOut = true;
                        resolve();
                    }, remainingMs);
                });
                await Promise.race([pending, timeout]);
                window.clearTimeout(timer);
                if (timedOut) break;
            }
        }

        if (
            uid &&
            (auth.currentUser?.uid !== uid || authGenRef.current !== authGen)
        ) {
            return;
        }

        setCloudConflict(null);
        try {
            await runtime.firebaseSignOut(auth);
        } catch (error) {
            if (authGenRef.current === authGen) {
                setAuthError(toAuthErrorMessage(error, "Unable to sign out."));
            }
        }
    }, [writeCloud]);

    const retrySync = useCallback(async () => {
        const runtime = firebaseRuntimeRef.current;
        const uid = activeUidRef.current;
        if (runtime && uid && runtime.auth?.currentUser?.uid === uid) {
            await loadCloudProgress(uid);
        }
    }, [loadCloudProgress]);

    const getProgressSession = useCallback(() => authGenRef.current, []);

    const checkedValue = useMemo<CheckedProgressContextValue>(
        () => ({
            checked,
            setCheck,
            toggleCheck,
        }),
        [checked, setCheck, toggleCheck],
    );

    const preferencesValue = useMemo<PreferencesContextValue>(
        () => ({
            preferences: preferenceState.preferences,
            preferenceUpdatedAt: preferenceState.preferenceUpdatedAt,
            setPreference,
        }),
        [
            preferenceState.preferenceUpdatedAt,
            preferenceState.preferences,
            setPreference,
        ],
    );

    const value = useMemo<ProgressContextValue>(
        () => ({
            checked,
            preferences: preferenceState.preferences,
            preferenceUpdatedAt: preferenceState.preferenceUpdatedAt,
            setCheck,
            setPreference,
            replaceAllProgress,
            mergeImportedProgress,
            user,
            authStatus,
            syncStatus,
            authError,
            authNotice,
            syncError,
            syncConflict,
            progressSession,
            getProgressSession,
            createAccountWithEmail: handleEmailCreateAccount,
            resetPassword: handlePasswordReset,
            signInWithEmail: handleEmailSignIn,
            signInWithGoogle: handleGoogleSignIn,
            signOut: handleSignOut,
            resolveSyncConflict,
            retrySync,
        }),
        [
            authError,
            authNotice,
            authStatus,
            checked,
            getProgressSession,
            handleEmailCreateAccount,
            handleEmailSignIn,
            handleGoogleSignIn,
            handlePasswordReset,
            handleSignOut,
            mergeImportedProgress,
            preferenceState.preferenceUpdatedAt,
            preferenceState.preferences,
            progressSession,
            replaceAllProgress,
            resolveSyncConflict,
            retrySync,
            setCheck,
            setPreference,
            syncConflict,
            syncError,
            syncStatus,
            user,
        ],
    );

    return (
        <CheckedProgressContext.Provider value={checkedValue}>
            <PreferencesContext.Provider value={preferencesValue}>
                <ProgressContext.Provider value={value}>
                    {children}
                </ProgressContext.Provider>
            </PreferencesContext.Provider>
        </CheckedProgressContext.Provider>
    );
}

export function useCheckedProgress(): CheckedProgressContextValue {
    const ctx = useContext(CheckedProgressContext);
    if (!ctx) {
        throw new Error(
            "useCheckedProgress must be used within a ProgressProvider",
        );
    }
    return ctx;
}

export function useProgress(): ProgressContextValue {
    const ctx = useContext(ProgressContext);
    if (!ctx) {
        throw new Error("useProgress must be used within a ProgressProvider");
    }
    return ctx;
}

export function useGuidePreference<T>(
    key: string,
    defaultValue: T,
): [T, React.Dispatch<React.SetStateAction<T>>] {
    const ctx = useContext(PreferencesContext);
    if (!ctx) {
        throw new Error(
            "useGuidePreference must be used within a ProgressProvider",
        );
    }
    const { preferences, setPreference } = ctx;
    const raw = Object.hasOwn(preferences, key) ? preferences[key] : undefined;
    const storedValue = matchesPreferenceType(raw, defaultValue)
        ? raw
        : defaultValue;

    const setStoredValue = useCallback<React.Dispatch<React.SetStateAction<T>>>(
        (next) => {
            setPreference<T>(key, (current) => {
                const resolvedCurrent = matchesPreferenceType(
                    current,
                    defaultValue,
                )
                    ? current
                    : defaultValue;
                return typeof next === "function"
                    ? (next as (value: T) => T)(resolvedCurrent)
                    : next;
            });
        },
        [defaultValue, key, setPreference],
    );

    return [storedValue, setStoredValue];
}
