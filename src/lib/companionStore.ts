/**
 * Dedicated local-only companion store (`ff-guides:companion:ffta2`).
 *
 * STRICT CLOUD SYNC ISOLATION:
 * `playstyle`, `focusMode`, `currentLabel`, `nextCutoff`, and local route
 * `checkedPickups` live exclusively in `ff-guides:companion:ffta2` and are
 * NEVER written to `ffta2Guide.checked`, `ffta2Guide.preferences.v1`, or
 * Firestore v2 (`firestore.rules`). Signed-in reloads and cloud adoption can
 * never overwrite the player's local companion mode or Focus Mode state.
 */

export type PlaystyleMode = "story" | "platinum" | "100%";

export type CheckedPickups = Readonly<Record<string, true>>;

export interface CompanionState {
    playstyle: PlaystyleMode;
    focusMode: boolean;
    currentLabel: string | null;
    nextCutoff: string | null;
    checkedPickups: CheckedPickups;
    updatedAt: number;
}

export type CompanionPatch = Partial<
    Omit<CompanionState, "updatedAt" | "checkedPickups">
>;

export interface CompanionStorageHost {
    storage: Pick<Storage, "getItem" | "setItem"> | null;
    events: Pick<EventTarget, "addEventListener" | "removeEventListener"> | null;
}

export const COMPANION_STORAGE_KEY = "ff-guides:companion:ffta2";

const MAX_COMPANION_TEXT_LENGTH = 120;
const MAX_CHECKED_PICKUPS = 200;
const PICKUP_KEY_PATTERN = /^pickup-[a-z0-9-]{1,80}$/;

const FORBIDDEN_KEYS: Readonly<Record<string, boolean>> = Object.freeze({
    constructor: true,
    prototype: true,
    tostring: true,
    valueof: true,
    hasownproperty: true,
    isprototypeof: true,
    propertyisenumerable: true,
    tolocalestring: true,
});

const EMPTY_PICKUPS: CheckedPickups = Object.freeze(
    Object.create(null) as Record<string, true>,
);

export const DEFAULT_COMPANION_STATE: Readonly<CompanionState> = Object.freeze({
    playstyle: "100%",
    focusMode: false,
    currentLabel: null,
    nextCutoff: null,
    checkedPickups: EMPTY_PICKUPS,
    updatedAt: 0,
});

export function isPlaystyleMode(value: unknown): value is PlaystyleMode {
    return value === "story" || value === "platinum" || value === "100%";
}

export function isPickupId(id: unknown): id is string {
    if (typeof id !== "string") return false;
    if (!PICKUP_KEY_PATTERN.test(id)) return false;
    const lowered = id.toLowerCase();
    return (
        lowered !== "__proto__" &&
        !Object.hasOwn(FORBIDDEN_KEYS, lowered) &&
        !/^__.*__$/.test(lowered)
    );
}

export function sanitizeCompanionText(value: unknown): string | null {
    if (typeof value !== "string") return null;
    // Strip ASCII control characters (0x00-0x1F, 0x7F) and normalize whitespace.
    let stripped = "";
    for (let index = 0; index < value.length; index += 1) {
        const code = value.charCodeAt(index);
        stripped += code <= 31 || code === 127 ? " " : value[index]!;
    }
    const cleaned = stripped.replace(/\s+/g, " ").trim();
    if (cleaned.length === 0) return null;
    return cleaned.length > MAX_COMPANION_TEXT_LENGTH
        ? cleaned.slice(0, MAX_COMPANION_TEXT_LENGTH)
        : cleaned;
}

function sanitizeCheckedPickups(raw: unknown): CheckedPickups {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        return EMPTY_PICKUPS;
    }
    const clean = Object.create(null) as Record<string, true>;
    let count = 0;
    for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
        if (count >= MAX_CHECKED_PICKUPS) break;
        if (value === true && isPickupId(key)) {
            clean[key] = true;
            count += 1;
        }
    }
    return Object.freeze(clean);
}

export function parseCompanionState(raw: string | null): Readonly<CompanionState> {
    if (typeof raw !== "string" || raw.trim().length === 0) {
        return DEFAULT_COMPANION_STATE;
    }
    let parsed: unknown;
    try {
        parsed = JSON.parse(raw);
    } catch {
        return DEFAULT_COMPANION_STATE;
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return DEFAULT_COMPANION_STATE;
    }
    const record = parsed as Record<string, unknown>;
    const rawPlaystyle = Object.hasOwn(record, "playstyle")
        ? record.playstyle
        : undefined;
    const rawFocusMode = Object.hasOwn(record, "focusMode")
        ? record.focusMode
        : undefined;
    const rawCurrentLabel = Object.hasOwn(record, "currentLabel")
        ? record.currentLabel
        : undefined;
    const rawNextCutoff = Object.hasOwn(record, "nextCutoff")
        ? record.nextCutoff
        : undefined;
    const rawPickups = Object.hasOwn(record, "checkedPickups")
        ? record.checkedPickups
        : undefined;
    const rawUpdatedAt = Object.hasOwn(record, "updatedAt")
        ? record.updatedAt
        : undefined;

    return Object.freeze({
        playstyle: isPlaystyleMode(rawPlaystyle) ? rawPlaystyle : "100%",
        focusMode: rawFocusMode === true,
        currentLabel: sanitizeCompanionText(rawCurrentLabel),
        nextCutoff: sanitizeCompanionText(rawNextCutoff),
        checkedPickups: sanitizeCheckedPickups(rawPickups),
        updatedAt:
            typeof rawUpdatedAt === "number" &&
            Number.isFinite(rawUpdatedAt) &&
            rawUpdatedAt >= 0
                ? rawUpdatedAt
                : 0,
    });
}

function samePickups(left: CheckedPickups, right: CheckedPickups): boolean {
    const leftKeys = Object.keys(left);
    const rightKeys = Object.keys(right);
    if (leftKeys.length !== rightKeys.length) return false;
    return leftKeys.every((key) => right[key] === true);
}

function sameCompanionContent(
    left: Readonly<CompanionState>,
    right: Readonly<CompanionState>,
): boolean {
    return (
        left.playstyle === right.playstyle &&
        left.focusMode === right.focusMode &&
        left.currentLabel === right.currentLabel &&
        left.nextCutoff === right.nextCutoff &&
        samePickups(left.checkedPickups, right.checkedPickups)
    );
}

function serializeCompanionState(state: Readonly<CompanionState>): string {
    const pickupsPayload: Record<string, true> = {};
    for (const key of Object.keys(state.checkedPickups).sort()) {
        if (state.checkedPickups[key] === true) {
            pickupsPayload[key] = true;
        }
    }
    return JSON.stringify({
        playstyle: state.playstyle,
        focusMode: state.focusMode,
        currentLabel: state.currentLabel,
        nextCutoff: state.nextCutoff,
        checkedPickups: pickupsPayload,
        updatedAt: state.updatedAt,
    });
}

/**
 * Safely resolves browser storage & events.
 * Wraps the `window.localStorage` getter itself in `try/catch` because
 * restricted iframes / privacy modes can throw synchronously on property access.
 */
export function resolveBrowserHost(
    win: unknown = typeof window !== "undefined" ? window : undefined,
): CompanionStorageHost {
    if (!win || typeof win !== "object") {
        return { storage: null, events: null };
    }
    const candidate = win as {
        localStorage?: Storage;
        addEventListener?: EventTarget["addEventListener"];
        removeEventListener?: EventTarget["removeEventListener"];
    };
    let storage: Pick<Storage, "getItem" | "setItem"> | null = null;
    try {
        const ls = candidate.localStorage;
        if (
            ls &&
            typeof ls.getItem === "function" &&
            typeof ls.setItem === "function"
        ) {
            storage = ls;
        }
    } catch {
        storage = null;
    }

    let events: Pick<EventTarget, "addEventListener" | "removeEventListener"> | null =
        null;
    try {
        if (
            typeof candidate.addEventListener === "function" &&
            typeof candidate.removeEventListener === "function"
        ) {
            events = candidate as Pick<
                EventTarget,
                "addEventListener" | "removeEventListener"
            >;
        }
    } catch {
        events = null;
    }

    return { storage, events };
}

export interface CompanionStore {
    getSnapshot: () => Readonly<CompanionState>;
    subscribe: (listener: () => void) => () => void;
    update: (patch: CompanionPatch) => void;
    setPlaystyle: (playstyle: PlaystyleMode) => void;
    setFocusMode: (focusMode: boolean) => void;
    setPickupChecked: (pickupId: string, checked: boolean) => void;
    togglePickup: (pickupId: string) => void;
    syncTelemetry: (currentLabel: string | null, nextCutoff: string | null) => void;
}

export function createCompanionStore(
    getHost: () => CompanionStorageHost = () => resolveBrowserHost(),
    now: () => number = () => Date.now(),
): CompanionStore {
    const listeners = new Set<() => void>();
    let savedRaw: string | null = null;
    let snapshot: Readonly<CompanionState> = DEFAULT_COMPANION_STATE;
    let boundEvents: Pick<
        EventTarget,
        "addEventListener" | "removeEventListener"
    > | null = null;

    function notify() {
        for (const listener of listeners) {
            listener();
        }
    }

    function refresh(): boolean {
        const { storage } = getHost();
        if (!storage) return false;
        let raw: string | null = null;
        try {
            raw = storage.getItem(COMPANION_STORAGE_KEY);
        } catch {
            return false;
        }
        if (raw === savedRaw) return false;
        savedRaw = raw;
        const parsed = parseCompanionState(raw);
        const changed =
            !sameCompanionContent(snapshot, parsed) ||
            snapshot.updatedAt !== parsed.updatedAt;
        snapshot = parsed;
        return changed;
    }

    function persist(next: Readonly<CompanionState>) {
        snapshot = next;
        const { storage } = getHost();
        if (!storage) return;
        try {
            const raw = serializeCompanionState(next);
            storage.setItem(COMPANION_STORAGE_KEY, raw);
            savedRaw = raw;
        } catch {
            // Quota or privacy restrictions: keep live in-memory state functional.
        }
    }

    const onStorage: EventListener = (event) => {
        const storageEvent = event as StorageEvent;
        if (
            storageEvent.key !== COMPANION_STORAGE_KEY &&
            storageEvent.key !== null
        ) {
            return;
        }
        if (refresh()) {
            notify();
        }
    };

    refresh();

    function applyNext(
        buildNext: (base: Readonly<CompanionState>) => Readonly<CompanionState>,
    ) {
        const before = snapshot;
        refresh();
        const candidate = buildNext(snapshot);
        if (!sameCompanionContent(snapshot, candidate)) {
            persist(
                Object.freeze({
                    ...candidate,
                    updatedAt: Math.max(now(), snapshot.updatedAt + 1),
                }),
            );
        }
        if (before !== snapshot) {
            notify();
        }
    }

    return {
        getSnapshot: () => snapshot,
        subscribe(listener: () => void) {
            if (listeners.size === 0) {
                refresh();
                const { events } = getHost();
                if (events) {
                    events.addEventListener("storage", onStorage);
                    boundEvents = events;
                }
            }
            listeners.add(listener);
            return () => {
                listeners.delete(listener);
                if (listeners.size === 0 && boundEvents) {
                    boundEvents.removeEventListener("storage", onStorage);
                    boundEvents = null;
                }
            };
        },
        update(patch: CompanionPatch) {
            applyNext((base) => {
                const nextPlaystyle =
                    patch.playstyle !== undefined &&
                    isPlaystyleMode(patch.playstyle)
                        ? patch.playstyle
                        : base.playstyle;
                const nextFocusMode =
                    patch.focusMode !== undefined
                        ? patch.focusMode === true
                        : base.focusMode;
                const nextCurrentLabel =
                    patch.currentLabel !== undefined
                        ? sanitizeCompanionText(patch.currentLabel)
                        : base.currentLabel;
                const nextCutoff =
                    patch.nextCutoff !== undefined
                        ? sanitizeCompanionText(patch.nextCutoff)
                        : base.nextCutoff;
                return Object.freeze({
                    ...base,
                    playstyle: nextPlaystyle,
                    focusMode: nextFocusMode,
                    currentLabel: nextCurrentLabel,
                    nextCutoff,
                });
            });
        },
        setPlaystyle(playstyle: PlaystyleMode) {
            if (!isPlaystyleMode(playstyle)) return;
            this.update({ playstyle });
        },
        setFocusMode(focusMode: boolean) {
            this.update({ focusMode: focusMode === true });
        },
        setPickupChecked(pickupId: string, checked: boolean) {
            if (!isPickupId(pickupId)) return;
            applyNext((base) => {
                const currentlyChecked = base.checkedPickups[pickupId] === true;
                if (currentlyChecked === checked) return base;
                const nextPickups = Object.assign(
                    Object.create(null) as Record<string, true>,
                    base.checkedPickups,
                );
                if (checked) {
                    if (Object.keys(nextPickups).length >= MAX_CHECKED_PICKUPS) {
                        return base;
                    }
                    nextPickups[pickupId] = true;
                } else {
                    delete nextPickups[pickupId];
                }
                return Object.freeze({
                    ...base,
                    checkedPickups: Object.freeze(nextPickups),
                });
            });
        },
        togglePickup(pickupId: string) {
            if (!isPickupId(pickupId)) return;
            refresh();
            const currentlyChecked = snapshot.checkedPickups[pickupId] === true;
            this.setPickupChecked(pickupId, !currentlyChecked);
        },
        syncTelemetry(currentLabel: string | null, nextCutoff: string | null) {
            this.update({ currentLabel, nextCutoff });
        },
    };
}

export const companionStore = createCompanionStore();
