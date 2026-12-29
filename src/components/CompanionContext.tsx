import React from "react";
import {
    companionStore,
    type CheckedPickups,
    type CompanionState,
    type PlaystyleMode,
} from "../lib/companionStore";
import {
    computePlaystyleCompletion,
    getCurrentRunLabel,
    getNextMissableCutoff,
    type NextCutoffInfo,
    type PlaystyleCompletionSummary,
} from "../data/companionData";
import { useCheckedProgress } from "./ProgressContext";

export interface CompanionContextValue {
    playstyle: PlaystyleMode;
    focusMode: boolean;
    checkedPickups: CheckedPickups;
    currentLabel: string;
    nextCutoff: NextCutoffInfo;
    completion: PlaystyleCompletionSummary;
    setPlaystyle: (playstyle: PlaystyleMode) => void;
    setFocusMode: (focusMode: boolean) => void;
    setPickupChecked: (pickupId: string, checked: boolean) => void;
    togglePickup: (pickupId: string) => void;
}

const CompanionContext = React.createContext<CompanionContextValue | null>(null);

function subscribeCompanion(listener: () => void): () => void {
    return companionStore.subscribe(listener);
}

function getCompanionSnapshot(): Readonly<CompanionState> {
    return companionStore.getSnapshot();
}

export function CompanionProvider({ children }: { children: React.ReactNode }) {
    const { checked } = useCheckedProgress();
    const state = React.useSyncExternalStore(
        subscribeCompanion,
        getCompanionSnapshot,
        getCompanionSnapshot,
    );

    const currentLabel = React.useMemo(
        () => getCurrentRunLabel(checked),
        [checked],
    );
    const nextCutoff = React.useMemo(
        () => getNextMissableCutoff(checked, state.playstyle),
        [checked, state.playstyle],
    );
    const completion = React.useMemo(
        () =>
            computePlaystyleCompletion(
                state.playstyle,
                checked,
                state.checkedPickups,
            ),
        [checked, state.checkedPickups, state.playstyle],
    );

    // Keep ff-guides:companion:ffta2 hub telemetry in sync whenever progress or playstyle changes.
    React.useEffect(() => {
        companionStore.syncTelemetry(currentLabel, nextCutoff.shortLabel);
    }, [currentLabel, nextCutoff.shortLabel]);

    const setPlaystyle = React.useCallback((next: PlaystyleMode) => {
        companionStore.setPlaystyle(next);
    }, []);

    const setFocusMode = React.useCallback((next: boolean) => {
        companionStore.setFocusMode(next);
    }, []);

    const setPickupChecked = React.useCallback(
        (pickupId: string, nextChecked: boolean) => {
            companionStore.setPickupChecked(pickupId, nextChecked);
        },
        [],
    );

    const togglePickup = React.useCallback((pickupId: string) => {
        companionStore.togglePickup(pickupId);
    }, []);

    const value = React.useMemo<CompanionContextValue>(
        () => ({
            playstyle: state.playstyle,
            focusMode: state.focusMode,
            checkedPickups: state.checkedPickups,
            currentLabel,
            nextCutoff,
            completion,
            setPlaystyle,
            setFocusMode,
            setPickupChecked,
            togglePickup,
        }),
        [
            completion,
            currentLabel,
            nextCutoff,
            setFocusMode,
            setPickupChecked,
            setPlaystyle,
            state.checkedPickups,
            state.focusMode,
            state.playstyle,
            togglePickup,
        ],
    );

    return (
        <CompanionContext.Provider value={value}>
            {children}
        </CompanionContext.Provider>
    );
}

export function useCompanion(): CompanionContextValue {
    const context = React.useContext(CompanionContext);
    if (!context) {
        throw new Error("useCompanion must be used within CompanionProvider");
    }
    return context;
}
