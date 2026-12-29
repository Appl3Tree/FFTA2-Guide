import React from "react";
import { Moon, Sun } from "lucide-react";

export type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "ffta2Guide.theme";
const THEME_CHANGE_EVENT = "ffta2-theme-change";

function readStoredTheme(): ThemeMode {
    if (typeof window === "undefined") {
        return "dark";
    }
    try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "light" || stored === "dark") {
            return stored;
        }
    } catch {
        // Ignore storage read restrictions and keep the default dark theme.
    }
    return "dark";
}

function applyTheme(theme: ThemeMode): void {
    if (typeof document === "undefined") {
        return;
    }
    document.documentElement.classList.toggle("dark", theme === "dark");
}

function persistTheme(theme: ThemeMode): void {
    if (typeof window === "undefined") {
        return;
    }
    try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
        // Local persistence is best-effort; the active document class still updates.
    }
}

export function initTheme(): ThemeMode {
    const theme = readStoredTheme();
    applyTheme(theme);
    return theme;
}

export function ThemeToggle(): JSX.Element {
    const [theme, setTheme] = React.useState<ThemeMode>(() => initTheme());

    React.useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    React.useEffect(() => {
        const syncFromStorage = (event: StorageEvent) => {
            if (event.key !== THEME_STORAGE_KEY) return;
            const next = readStoredTheme();
            applyTheme(next);
            setTheme(next);
        };

        const syncFromEvent = (event: Event) => {
            const detail = (event as CustomEvent<ThemeMode>).detail;
            if (detail === "light" || detail === "dark") {
                applyTheme(detail);
                setTheme(detail);
            }
        };

        window.addEventListener("storage", syncFromStorage);
        window.addEventListener(THEME_CHANGE_EVENT, syncFromEvent);
        return () => {
            window.removeEventListener("storage", syncFromStorage);
            window.removeEventListener(THEME_CHANGE_EVENT, syncFromEvent);
        };
    }, []);

    const isDark = theme === "dark";
    const actionLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

    const handleToggle = () => {
        const next: ThemeMode = isDark ? "light" : "dark";
        applyTheme(next);
        persistTheme(next);
        setTheme(next);
        window.dispatchEvent(
            new CustomEvent<ThemeMode>(THEME_CHANGE_EVENT, { detail: next }),
        );
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            aria-label={actionLabel}
            title={actionLabel}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
            {isDark ? (
                <Sun
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-amber-300"
                />
            ) : (
                <Moon
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-amber-200"
                />
            )}
            <span>{isDark ? "Light" : "Dark"}</span>
        </button>
    );
}
