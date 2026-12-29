import React from "react";
import { isPlainProgressMap, isSafePreferenceKey } from "../lib/progressSync";
import { useProgress } from "./ProgressContext";

export type ChecklistKey =
    | "missions"
    | "clanTrials"
    | "retroAchievements"
    | "bazaar"
    | "equipment"
    | "abilityRace"
    | "abilityCharacters";

type ChecklistState = Record<ChecklistKey, boolean>;

interface ChecklistPreferences {
    trackingEnabled: boolean;
    namedRecruitAbilityChecksRace: boolean;
    checklists: ChecklistState;
    scopes: Partial<Record<ChecklistKey, Record<string, boolean>>>;
}

interface ChecklistPreferencesValue extends ChecklistPreferences {
    isChecklistEnabled: (key: ChecklistKey) => boolean;
    isScopeEnabled: (key: ChecklistKey, scopeId: string) => boolean;
    setChecklistEnabled: (key: ChecklistKey, enabled: boolean) => void;
    setNamedRecruitAbilityChecksRace: (enabled: boolean) => void;
    setScopeEnabled: (
        key: ChecklistKey,
        scopeId: string,
        enabled: boolean,
    ) => void;
    setTrackingEnabled: (enabled: boolean) => void;
}

const DEFAULT_CHECKLISTS: ChecklistState = {
    missions: true,
    clanTrials: true,
    retroAchievements: true,
    bazaar: true,
    equipment: true,
    abilityRace: true,
    abilityCharacters: true,
};

const DEFAULT_SCOPES: ChecklistPreferences["scopes"] = {
    missions: {
        "other-missions": true,
    },
};

const DEFAULT_PREFERENCES: ChecklistPreferences = {
    trackingEnabled: true,
    namedRecruitAbilityChecksRace: false,
    checklists: DEFAULT_CHECKLISTS,
    scopes: DEFAULT_SCOPES,
};

const ChecklistPreferencesContext =
    React.createContext<ChecklistPreferencesValue | null>(null);

function parsePreferences(raw: unknown): ChecklistPreferences {
    if (!isPlainProgressMap(raw)) return DEFAULT_PREFERENCES;

    const checklists = { ...DEFAULT_CHECKLISTS };
    const scopes = { ...DEFAULT_SCOPES };
    const storedChecklists = isPlainProgressMap(raw.checklists) ? raw.checklists : undefined;
    const storedScopes = isPlainProgressMap(raw.scopes) ? raw.scopes : undefined;
    for (const key of Object.keys(DEFAULT_CHECKLISTS) as ChecklistKey[]) {
        const enabled = storedChecklists?.[key];
        if (typeof enabled === "boolean") checklists[key] = enabled;

        const storedScope = storedScopes?.[key];
        if (!isPlainProgressMap(storedScope)) continue;
        const scope = Object.assign(Object.create(null) as Record<string, boolean>, DEFAULT_SCOPES[key]);
        for (const scopeId of Object.keys(storedScope)) {
            const scopeEnabled = storedScope[scopeId];
            if (typeof scopeEnabled === "boolean" && isSafePreferenceKey(scopeId)) scope[scopeId] = scopeEnabled;
        }
        scopes[key] = scope;
    }

    return {
        trackingEnabled: typeof raw.trackingEnabled === "boolean"
            ? raw.trackingEnabled
            : DEFAULT_PREFERENCES.trackingEnabled,
        namedRecruitAbilityChecksRace: typeof raw.namedRecruitAbilityChecksRace === "boolean"
            ? raw.namedRecruitAbilityChecksRace
            : DEFAULT_PREFERENCES.namedRecruitAbilityChecksRace,
        checklists,
        scopes,
    };
}

export function ChecklistPreferencesProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const { preferences: guidePreferences, setPreference } = useProgress();
    const preferences = React.useMemo(
        () => parsePreferences(guidePreferences.checklists ?? null),
        [guidePreferences.checklists],
    );

    const updatePreferences = React.useCallback(
        (
            update: (
                current: ChecklistPreferences,
            ) => ChecklistPreferences,
        ) => {
            setPreference<ChecklistPreferences>("checklists", (current) =>
                update(parsePreferences(current ?? null)),
            );
        },
        [setPreference],
    );

    const setTrackingEnabled = React.useCallback((enabled: boolean) => {
        updatePreferences((current) => ({
            ...current,
            trackingEnabled: enabled,
        }));
    }, [updatePreferences]);

    const setNamedRecruitAbilityChecksRace = React.useCallback(
        (enabled: boolean) => {
            updatePreferences((current) => ({
                ...current,
                namedRecruitAbilityChecksRace: enabled,
            }));
        },
        [updatePreferences],
    );

    const setChecklistEnabled = React.useCallback(
        (key: ChecklistKey, enabled: boolean) => {
            updatePreferences((current) => ({
                ...current,
                checklists: {
                    ...current.checklists,
                    [key]: enabled,
                },
            }));
        },
        [updatePreferences],
    );

    const setScopeEnabled = React.useCallback(
        (key: ChecklistKey, scopeId: string, enabled: boolean) => {
            if (!isSafePreferenceKey(scopeId)) return;
            updatePreferences((current) => ({
                ...current,
                scopes: {
                    ...current.scopes,
                    [key]: {
                        ...current.scopes[key],
                        [scopeId]: enabled,
                    },
                },
            }));
        },
        [updatePreferences],
    );

    const isChecklistEnabled = React.useCallback(
        (key: ChecklistKey) =>
            preferences.trackingEnabled && preferences.checklists[key],
        [preferences.checklists, preferences.trackingEnabled],
    );

    const isScopeEnabled = React.useCallback(
        (key: ChecklistKey, scopeId: string) =>
            preferences.trackingEnabled &&
            preferences.checklists[key] &&
            preferences.scopes[key]?.[scopeId] !== false,
        [
            preferences.checklists,
            preferences.scopes,
            preferences.trackingEnabled,
        ],
    );

    const value = React.useMemo<ChecklistPreferencesValue>(
        () => ({
            ...preferences,
            isChecklistEnabled,
            isScopeEnabled,
            setChecklistEnabled,
            setNamedRecruitAbilityChecksRace,
            setScopeEnabled,
            setTrackingEnabled,
        }),
        [
            isChecklistEnabled,
            isScopeEnabled,
            preferences,
            setChecklistEnabled,
            setNamedRecruitAbilityChecksRace,
            setScopeEnabled,
            setTrackingEnabled,
        ],
    );

    return (
        <ChecklistPreferencesContext.Provider value={value}>
            {children}
        </ChecklistPreferencesContext.Provider>
    );
}

export function useChecklistPreferences(): ChecklistPreferencesValue {
    const value = React.useContext(ChecklistPreferencesContext);
    if (!value) {
        throw new Error(
            "useChecklistPreferences must be used within ChecklistPreferencesProvider",
        );
    }
    return value;
}
