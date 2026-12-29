import { useEffect, useState } from "react";

export type WakeLockStatus = "idle" | "pending" | "active" | "unavailable";

export interface WakeLockControllerDeps {
    requestScreen: () => Promise<WakeLockSentinel>;
    getVisibilityState: () => DocumentVisibilityState;
    addVisibilityListener: (listener: () => void) => void;
    removeVisibilityListener: (listener: () => void) => void;
    onStatusChange: (status: WakeLockStatus) => void;
}

/**
 * Pure controller driving native `navigator.wakeLock.request("screen")` with
 * `visibilitychange` re-acquire and clean release on hidden/stop.
 */
export function startWakeLockController(deps: WakeLockControllerDeps): () => void {
    let stopped = false;
    let pending = false;
    let sentinel: WakeLockSentinel | undefined;

    async function acquire() {
        if (
            stopped ||
            pending ||
            (sentinel && !sentinel.released) ||
            deps.getVisibilityState() !== "visible"
        ) {
            return;
        }
        pending = true;
        deps.onStatusChange("pending");
        try {
            const acquired = await deps.requestScreen();
            if (stopped) {
                await acquired.release().catch(() => {});
                return;
            }
            sentinel = acquired;
            acquired.addEventListener(
                "release",
                () => {
                    if (stopped || sentinel !== acquired) return;
                    sentinel = undefined;
                    deps.onStatusChange(
                        deps.getVisibilityState() === "visible"
                            ? "unavailable"
                            : "idle",
                    );
                },
                { once: true },
            );
            deps.onStatusChange(acquired.released ? "unavailable" : "active");
        } catch {
            if (!stopped) {
                deps.onStatusChange("unavailable");
            }
        } finally {
            pending = false;
        }
    }

    const onVisibilityChange = () => {
        if (deps.getVisibilityState() === "visible") {
            void acquire();
        } else if (sentinel && !sentinel.released) {
            const current = sentinel;
            sentinel = undefined;
            deps.onStatusChange("idle");
            void current.release().catch(() => {});
        }
    };

    deps.addVisibilityListener(onVisibilityChange);
    void acquire();

    return () => {
        stopped = true;
        deps.removeVisibilityListener(onVisibilityChange);
        if (sentinel && !sentinel.released) {
            const current = sentinel;
            sentinel = undefined;
            void current.release().catch(() => {});
        }
    };
}

export function useWakeLock(enabled: boolean): {
    supported: boolean;
    status: WakeLockStatus;
} {
    const supported =
        typeof navigator !== "undefined" &&
        typeof navigator.wakeLock?.request === "function";
    const [status, setStatus] = useState<WakeLockStatus>("idle");

    useEffect(() => {
        if (!enabled || !supported) {
            setStatus("idle");
            return;
        }

        return startWakeLockController({
            requestScreen: () => navigator.wakeLock.request("screen"),
            getVisibilityState: () =>
                typeof document !== "undefined"
                    ? document.visibilityState
                    : "visible",
            addVisibilityListener: (listener) => {
                if (typeof document !== "undefined") {
                    document.addEventListener("visibilitychange", listener);
                }
            },
            removeVisibilityListener: (listener) => {
                if (typeof document !== "undefined") {
                    document.removeEventListener("visibilitychange", listener);
                }
            },
            onStatusChange: setStatus,
        });
    }, [enabled, supported]);

    return {
        supported,
        status: enabled && supported ? status : "idle",
    };
}
