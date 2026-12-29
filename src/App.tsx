import React from "react";
import {
    AlertCircle,
    CheckCircle2,
    Cloud,
    Coffee,
    Database,
    GitMerge,
    Github,
    HardDrive,
    Info,
    LogIn,
    LogOut,
    Mail,
    Maximize2,
    Minimize2,
    RefreshCw,
    Search,
    Settings,
} from "lucide-react";
import {
    ProgressProvider,
    useGuidePreference,
    useProgress,
    type SyncConflict,
    type SyncConflictChoice,
} from "./components/ProgressContext";
import { ChecklistPreferencesProvider } from "./components/ChecklistPreferencesContext";
import { CompanionProvider, useCompanion } from "./components/CompanionContext";
import { PLAYSTYLE_OPTIONS } from "./data/companionData";
import { PanelProgress } from "./components/ui/PanelProgress";
import { FolioCornerFlourish, GameEmblem } from "./components/ui/GameEmblem";
import {
    AuctionGavelCoinIcon,
    BazaarAnvilPouchIcon,
    ClanPrivilegeCrownIcon,
    CrimsonQuillCursor,
    JyllandCompassIcon,
    PubNoticeBoardIcon,
    RiftTrophySealIcon,
    ScionCrystalSealIcon,
    WingedGrimoireIcon,
} from "./components/ui/GameIcons";
import { ThemeToggle } from "./components/ui/ThemeToggle";
import { MAX_CHECKED_KEYS } from "./lib/progressSync";

const BeforeYouStartPanel = React.lazy(() =>
    import("./components/meta/BeforeYouStartPanel").then((module) => ({
        default: module.BeforeYouStartPanel,
    })),
);
const FaqPanel = React.lazy(() =>
    import("./components/meta/FaqPanel").then((module) => ({
        default: module.FaqPanel,
    })),
);
const ClanTrialsPanel = React.lazy(() =>
    import("./components/meta/ClanTrialsPanel").then((module) => ({
        default: module.ClanTrialsPanel,
    })),
);
const BestiaryReferencePanel = React.lazy(() =>
    import("./components/meta/BestiaryReferencePanel").then((module) => ({
        default: module.BestiaryReferencePanel,
    })),
);
const RetroAchievementsPanels = React.lazy(() =>
    import("./components/meta/RetroAchievementsPanels").then((module) => ({
        default: module.RetroAchievementsPanels,
    })),
);
const BazaarRecipesPanel = React.lazy(() =>
    import("./components/meta/BazaarPanel").then((module) => ({
        default: module.BazaarRecipesPanel,
    })),
);
const EquipmentHubPanel = React.lazy(() =>
    import("./components/meta/EquipmentHub").then((module) => ({
        default: module.EquipmentHubPanel,
    })),
);
const AbilityHubPanel = React.lazy(() =>
    import("./components/meta/AbilityHub").then((module) => ({
        default: module.AbilityHubPanel,
    })),
);
const MissionsPanel = React.lazy(() =>
    import("./components/missions/MissionsPanel").then((module) => ({
        default: module.MissionsPanel,
    })),
);
const GlobalSearchPanel = React.lazy(() =>
    import("./components/meta/GlobalSearchPanel").then((module) => ({
        default: module.GlobalSearchPanel,
    })),
);
const ChecklistSettingsDialog = React.lazy(() =>
    import("./components/settings/ChecklistSettingsDialog").then((module) => ({
        default: module.ChecklistSettingsDialog,
    })),
);
const BackupDialog = React.lazy(() =>
    import("./components/settings/BackupDialog").then((module) => ({
        default: module.BackupDialog,
    })),
);

type AppView =
    | "guide"
    | "missions"
    | "codex"
    | "clan"
    | "collection"
    | "abilities"
    | "challenges";

const APP_VIEWS: Array<{
    id: AppView;
    label: string;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
}> = [
    {
        id: "guide",
        label: "Start Here",
        title: "Plan your playthrough",
        description:
            "Core systems, early decisions, Auctions, Brightmoon Tor, and practical answers for a new or returning run.",
        icon: WingedGrimoireIcon,
    },
    {
        id: "missions",
        label: "Missions",
        title: "Mission planning",
        description:
            "Follow all 300 Quest Report missions and 47 EX/ME events with inline enemy, reward, Bazaar, and job dossiers.",
        icon: PubNoticeBoardIcon,
    },
    {
        id: "codex",
        label: "Bestiary & Codex",
        title: "Bestiary, Scions, Auctions & Brightmoon Tor",
        description:
            "Look up all 97 monsters and named bosses, all 13 Scions, 6 Auction House regions + 11 records, and the 3 Brightmoon Tor towers.",
        icon: JyllandCompassIcon,
    },
    {
        id: "clan",
        label: "Clan Trials",
        title: "Clan development",
        description:
            "Plan Trial title clears, privilege upgrades, and non-stacking discount tradeoffs.",
        icon: ClanPrivilegeCrownIcon,
    },
    {
        id: "collection",
        label: "Gear & Bazaar",
        title: "Collection and crafting",
        description:
            "Connect all 355 Bazaar recipes to the 404 equipment pieces, exact immunities, stats, and abilities they unlock.",
        icon: BazaarAnvilPouchIcon,
    },
    {
        id: "abilities",
        label: "Jobs & Abilities",
        title: "Jobs and ability mastery",
        description:
            "Explore all 56 playable jobs, Blue Magick learning rules, and separate mastery lists for named recruits.",
        icon: ScionCrystalSealIcon,
    },
    {
        id: "challenges",
        label: "Achievements",
        title: "Challenge progress",
        description:
            "Track all 185 RetroAchievements, mission challenges, and missable conditions.",
        icon: RiftTrophySealIcon,
    },
];

const JYLLAND_LEDGER_HIGHLIGHTS: ReadonlyArray<{
    label: string;
    value: string;
    icon: React.ComponentType<{ className?: string }>;
}> = [
    {
        label: "Quest Pub & Events",
        value: "300 Quests · 47 EX/ME",
        icon: PubNoticeBoardIcon,
    },
    {
        label: "Bazaar & Armory",
        value: "355 Bazaar · 404 Gear",
        icon: BazaarAnvilPouchIcon,
    },
    {
        label: "Auctions & Towers",
        value: "6 Regions · 3 Tor Spires",
        icon: AuctionGavelCoinIcon,
    },
    {
        label: "Jobs, Scions & Lore",
        value: "56 Jobs · 13 Scions · 97 Foes",
        icon: ScionCrystalSealIcon,
    },
];

function isAppView(value: string): value is AppView {
    return APP_VIEWS.some((view) => view.id === value);
}

class GuideErrorBoundary extends React.Component<
    { children: React.ReactNode; resetKey?: string },
    { hasError: boolean }
> {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidUpdate(prevProps: { resetKey?: string }) {
        if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
            this.setState({ hasError: false });
        }
    }

    render() {
        if (this.state.hasError) {
            return (
                <div
                    role="alert"
                    className="rounded-xl border border-rose-300 bg-rose-50 p-6 text-center text-rose-950 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-100"
                >
                    <p className="text-base font-bold">Could not load this section</p>
                    <p className="mt-1.5 text-sm">
                        A guide module failed to load (this can happen after an update or while offline).
                    </p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#9e1b20] px-4 py-2 text-sm font-semibold text-white hover:bg-[#821519] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                        Reload guide
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

function ViewReady({
    onReady,
    view,
}: {
    onReady: () => void;
    view: AppView;
}) {
    React.useLayoutEffect(() => {
        onReady();
    }, [onReady, view]);

    return null;
}

export default function App() {
    return (
        <ProgressProvider>
            <ChecklistPreferencesProvider>
                <CompanionProvider>
                    <AppInner />
                </CompanionProvider>
            </ChecklistPreferencesProvider>
        </ProgressProvider>
    );
}

function AppInner() {
    const { resolveSyncConflict, signOut, syncConflict, syncError } =
        useProgress();
    const { playstyle, setPlaystyle, completion, nextCutoff } = useCompanion();
    const [settingsOpen, setSettingsOpen] = React.useState(false);
    const [backupOpen, setBackupOpen] = React.useState(false);
    const [globalSearchOpen, setGlobalSearchOpen] = React.useState(false);
    const globalSearchTriggerRef = React.useRef<HTMLButtonElement>(null);
    const navPointerScrollRef = React.useRef<number | null>(null);
    const pendingViewScrollRef = React.useRef<{ y: number } | null>(null);
    const [activeView, setActiveView] = React.useState<AppView>(() => {
        if (typeof window === "undefined") return "guide";
        const hashView = window.location.hash.replace(/^#/, "");
        return isAppView(hashView) ? hashView : "guide";
    });
    const [wideLayout, setWideLayout] = useGuidePreference(
        "layout.wide",
        false,
    );

    React.useEffect(() => {
        const syncViewFromLocation = () => {
            const hashView = window.location.hash.replace(/^#/, "");
            if (isAppView(hashView)) setActiveView(hashView);
        };

        window.addEventListener("popstate", syncViewFromLocation);
        window.addEventListener("hashchange", syncViewFromLocation);
        return () => {
            window.removeEventListener("popstate", syncViewFromLocation);
            window.removeEventListener("hashchange", syncViewFromLocation);
        };
    }, []);

    React.useEffect(() => {
        if (!syncConflict) return;
        setGlobalSearchOpen(false);
        setBackupOpen(false);
        setSettingsOpen(false);
    }, [syncConflict]);

    React.useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.repeat || event.altKey || event.isComposing || event.defaultPrevented) {
                return;
            }
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                if (
                    !globalSearchOpen &&
                    (settingsOpen ||
                        backupOpen ||
                        Boolean(syncConflict) ||
                        Boolean(document.querySelector('[role="dialog"], dialog[open]')))
                ) {
                    return;
                }
                event.preventDefault();
                setGlobalSearchOpen((current) => !current);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [backupOpen, globalSearchOpen, settingsOpen, syncConflict]);

    const completeViewTransition = React.useCallback(() => {
        const pending = pendingViewScrollRef.current;
        if (!pending) return;

        const restorePosition = () => {
            if (pendingViewScrollRef.current !== pending) return;
            const maxScroll = Math.max(
                0,
                document.documentElement.scrollHeight - window.innerHeight,
            );
            window.scrollTo({
                behavior: "auto",
                left: 0,
                top: Math.min(pending.y, maxScroll),
            });
        };

        restorePosition();
        window.requestAnimationFrame(() => restorePosition());
        window.setTimeout(restorePosition, 80);
        window.setTimeout(() => {
            if (pendingViewScrollRef.current !== pending) return;
            restorePosition();
            document.documentElement.classList.remove("ffta2-no-anchor");
            pendingViewScrollRef.current = null;
        }, 220);
    }, []);

    const selectView = (view: AppView) => {
        if (view === activeView) return;
        pendingViewScrollRef.current = {
            y: navPointerScrollRef.current ?? window.scrollY,
        };
        navPointerScrollRef.current = null;
        document.documentElement.classList.add("ffta2-no-anchor");
        window.history.pushState(null, "", `#${view}`);
        React.startTransition(() => setActiveView(view));
    };

    const activeViewMeta =
        APP_VIEWS.find((view) => view.id === activeView) ?? APP_VIEWS[0]!;
    const ActiveViewIcon = activeViewMeta.icon;

    const mainClassName = wideLayout
        ? "w-full max-w-none px-2 sm:px-4 lg:px-6 py-4 sm:py-6"
        : "w-full max-w-6xl px-2 sm:px-6 lg:px-8 py-4 sm:py-8";

    return (
        <div className="flex min-h-screen flex-col items-center text-[#241612] transition-colors dark:text-[#f7efe4]">
            <a
                href="#guide-main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#9e1b20] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
            >
                Skip to guide content
            </a>

            <main id="guide-main" className={mainClassName}>
                <div className="grimoire-folio">
                    {/* Top Nintendo DS Jylland Skyband + Open Dual-Column Folio Title Stage — NO overflow-hidden so tooltips never clip */}
                    <header role="banner">
                        <div className="grimoire-banner-filigree w-full" aria-hidden="true" />

                        {/* Sky-Cerulean DS Header Skyband (Light) / Nocturnal Mahogany-Crimson Twilight Band (Dark) */}
                        <div className="grimoire-skyband px-3.5 py-2 text-white sm:px-5 sm:py-2.5">
                            <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-3">
                                <div className="flex min-w-0 items-center gap-2.5">
                                    <a
                                        href="https://appl3tree.github.io/FF-Guides/"
                                        className="grimoire-hub-link inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                                    >
                                        <span aria-hidden="true" className="text-amber-200">
                                            ←
                                        </span>
                                        <span>All Guides</span>
                                    </a>
                                    <p className="inline-flex min-w-0 items-center gap-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.12em] text-amber-100">
                                        <span
                                            aria-hidden="true"
                                            className="grimoire-seal h-2.5 w-2.5 shrink-0"
                                        >
                                            <span className="grimoire-seal-core bg-[#c6282d] dark:bg-amber-300" />
                                        </span>
                                        <span>
                                            Jylland Chronicle
                                            <span className="hidden xl:inline">
                                                {" "}· DS 100% Companion
                                            </span>
                                        </span>
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5 lg:shrink-0 lg:flex-nowrap lg:justify-end">
                                    <AuthSyncControl />
                                    <ThemeToggle />
                                    <button
                                        type="button"
                                        onClick={() => setBackupOpen(true)}
                                        className="grimoire-banner-control inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                                        aria-haspopup="dialog"
                                        aria-expanded={backupOpen}
                                        aria-label="Open progress backup and restore"
                                    >
                                        <Database className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
                                        <span>Backup</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSettingsOpen(true)}
                                        className="grimoire-banner-control inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                                        aria-haspopup="dialog"
                                        aria-expanded={settingsOpen}
                                        aria-label="Open checklist settings"
                                    >
                                        <Settings className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
                                        <span>Checklists</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setWideLayout((prev) => !prev)}
                                        className="grimoire-banner-control inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                                        aria-pressed={wideLayout}
                                        aria-label={
                                            wideLayout
                                                ? "Use default content width"
                                                : "Use full window width"
                                        }
                                    >
                                        {wideLayout ? (
                                            <Minimize2 className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
                                        ) : (
                                            <Maximize2 className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
                                        )}
                                        <span>{wideLayout ? "Default" : "Full width"}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Open Dual-Column Jylland Folio Stage with Illuminated Gold-Scroll Corner Flourishes */}
                        <div className="grimoire-folio-stage relative px-4 py-3.5 sm:px-7 sm:py-4">
                            <FolioCornerFlourish corner="tl" />
                            <FolioCornerFlourish corner="tr" />
                            <FolioCornerFlourish corner="bl" />
                            <FolioCornerFlourish corner="br" />

                            <div className="relative z-10 grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1.04fr)] lg:gap-0">
                                {/* Left Folio Page: Overlapping Winged Grimoire & FINAL FANTASY TACTICS A2 Title Emblem */}
                                <div className="min-w-0 lg:pr-5">
                                    <GameEmblem />
                                </div>

                                {/* Right Folio Page: DS-Inspired Crimson-Framed Jylland Clan Chronicle Dossier */}
                                <div className="grimoire-folio-gutter min-w-0 lg:pl-5">
                                    <div className="grimoire-clan-plate p-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rift-gold-soft)] pb-2">
                                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-display text-xs font-bold uppercase tracking-[0.12em] text-[#8e181d] dark:text-[#f7cd74]">
                                                <ClanPrivilegeCrownIcon className="h-3.5 w-3.5 shrink-0" />
                                                <span>Clan Chronicle</span>
                                            </span>
                                            <span className="shrink-0 whitespace-nowrap rounded-sm border border-[var(--rift-crimson-soft)] bg-[var(--rift-vellum)] px-1.5 py-0.5 font-mono text-[0.64rem] font-semibold uppercase tracking-wider text-[#7f1519] dark:text-amber-200">
                                                {completion.percentLabel} · {playstyle === "story" ? "Story Mode" : playstyle === "platinum" ? "185 RA Mode" : "True 100%"}
                                            </span>
                                        </div>
                                        <dl className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                                            {JYLLAND_LEDGER_HIGHLIGHTS.map((entry) => {
                                                const EntryIcon = entry.icon;
                                                return (
                                                    <div
                                                        key={entry.label}
                                                        className="flex min-w-0 items-center gap-2 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)]/80 px-2 py-1.5"
                                                    >
                                                        <EntryIcon className="h-4 w-4 shrink-0 text-[#9a1b20] dark:text-[#f5c55b]" />
                                                        <div className="min-w-0">
                                                            <dt className="font-mono text-[0.6rem] font-semibold uppercase tracking-wider text-stone-700 dark:text-amber-200/80">
                                                                {entry.label}
                                                            </dt>
                                                            <dd className="font-serif text-[0.74rem] font-semibold leading-snug text-[#241612] dark:text-[#fff6e5]">
                                                                {entry.value}
                                                            </dd>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </dl>
                                    </div>
                                </div>
                            </div>

                            {/* Playstyle Mode Selector & Live Companion Progress Bar (Local-Only: ff-guides:companion:ffta2) */}
                            <div className="grimoire-companion-strip relative z-10 mt-3.5 rounded-sm px-3 py-2.5">
                                <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
                                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
                                        <span className="shrink-0 font-mono text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#7f1519] dark:text-amber-300">
                                            Playstyle Mode
                                        </span>
                                        <div
                                            role="group"
                                            aria-label="Playstyle completion mode"
                                            className="inline-flex flex-wrap gap-1 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] p-0.5"
                                        >
                                            {PLAYSTYLE_OPTIONS.map((option) => {
                                                const active =
                                                    playstyle === option.id;
                                                return (
                                                    <button
                                                        key={option.id}
                                                        type="button"
                                                        aria-pressed={active}
                                                        title={option.tagline}
                                                        onClick={() =>
                                                            setPlaystyle(
                                                                option.id,
                                                            )
                                                        }
                                                        className={`inline-flex min-h-9 items-center gap-1 rounded-sm px-2.5 py-1 text-[0.72rem] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-800 dark:focus-visible:ring-amber-300 ${
                                                            active
                                                                ? "bg-[#9e1b20] text-[#fff9ec] shadow-sm dark:bg-[#9c1f24]"
                                                                : "text-stone-800 hover:bg-[var(--rift-vellum)] dark:text-stone-200 dark:hover:bg-[#2d1a1e]"
                                                        }`}
                                                    >
                                                        {active ? (
                                                            <CrimsonQuillCursor className="h-3 w-3 shrink-0 text-amber-200" />
                                                        ) : null}
                                                        <span>
                                                            {option.label}
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="min-w-0 flex-1 lg:max-w-md">
                                        <PanelProgress
                                            completed={completion.completed}
                                            total={completion.total}
                                            label={
                                                playstyle === "story"
                                                    ? "Story · Zero Missables"
                                                    : playstyle === "platinum"
                                                      ? "RetroAchievements Run"
                                                      : "True 100% Ledger"
                                            }
                                            meta={completion.breakdown}
                                            tone={
                                                playstyle === "story"
                                                    ? "amber"
                                                    : playstyle === "platinum"
                                                      ? "violet"
                                                      : "cyan"
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rift-gold-soft)] pt-1.5 text-[0.7rem] text-stone-700 dark:text-stone-300">
                                    <span className="inline-flex min-w-0 items-center gap-1.5">
                                        <span className="font-mono text-[0.64rem] font-bold uppercase tracking-wider text-[#8e181d] dark:text-amber-300">
                                            Next Cutoff:
                                        </span>
                                        <span className="truncate font-semibold text-stone-900 dark:text-amber-50">
                                            {nextCutoff.shortLabel}
                                        </span>
                                    </span>
                                    <span className="font-mono text-[0.62rem] uppercase tracking-wider text-stone-600 dark:text-stone-400">
                                        Saved locally · Zero cloud overwrite
                                    </span>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Crimson-Seal Hanging Bookmark Ribbon Tab Rail */}
                    <nav
                        aria-label="Primary guide sections"
                        className="grimoire-index sticky top-0 z-30 flex backdrop-blur"
                    >
                        <div className="flex min-w-0 flex-1 divide-x divide-amber-800/15 overflow-x-auto lg:overflow-visible dark:divide-amber-400/15">
                            {APP_VIEWS.map((view) => {
                                const Icon = view.icon;
                                const selected = activeView === view.id;

                                return (
                                    <button
                                        key={view.id}
                                        type="button"
                                        aria-current={selected ? "page" : undefined}
                                        onPointerDown={() => {
                                            navPointerScrollRef.current = window.scrollY;
                                        }}
                                        onClick={() => selectView(view.id)}
                                        className={`flex min-h-14 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-3 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-800 lg:flex-1 lg:basis-auto lg:gap-1 lg:px-2 lg:text-[0.75rem] xl:gap-1.5 xl:px-2.5 xl:text-[0.8125rem] dark:focus-visible:ring-amber-300 ${
                                            selected
                                                ? "grimoire-ribbon-tab-active"
                                                : "grimoire-ribbon-tab"
                                        }`}
                                    >
                                        {selected ? (
                                            <CrimsonQuillCursor className="grimoire-quill-active h-3.5 w-3.5 shrink-0 text-amber-200 xl:h-4 xl:w-4" />
                                        ) : null}
                                        <Icon
                                            className={`h-4 w-4 shrink-0 ${
                                                selected
                                                    ? "text-amber-200"
                                                    : "text-[#8e1a1f] dark:text-[#e4ac46]"
                                            }`}
                                        />
                                        <span>{view.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                        <button
                            ref={globalSearchTriggerRef}
                            type="button"
                            onClick={() => setGlobalSearchOpen(true)}
                            aria-expanded={globalSearchOpen}
                            aria-haspopup="dialog"
                            aria-label="Open global search (Ctrl+K)"
                            title="Global search (Ctrl+K)"
                            className="inline-flex h-14 shrink-0 items-center justify-center gap-1.5 border-l border-amber-800/30 px-3 text-[#7f1519] transition-colors hover:bg-amber-900/10 hover:text-[#4e0d10] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-800 dark:border-amber-400/25 dark:text-amber-200 dark:hover:bg-red-950/60 dark:hover:text-amber-100 dark:focus-visible:ring-amber-300"
                        >
                            <Search aria-hidden="true" className="h-4 w-4 shrink-0" />
                            <kbd className="hidden rounded-sm border border-amber-800/40 bg-[#fffcf5] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#7f1519] sm:inline dark:border-amber-400/40 dark:bg-[#1a1113] dark:text-amber-200">
                                Ctrl+K
                            </kbd>
                        </button>
                    </nav>

                    <section
                        aria-labelledby="active-view-title"
                        className="min-h-[60vh] px-3 pb-6 pt-6 sm:px-6 sm:pb-8 sm:pt-7"
                    >
                        <div className="grimoire-rubric mb-5 pb-4 sm:mb-6">
                            <div className="flex items-start gap-3.5">
                                <span
                                    aria-hidden="true"
                                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--rift-gold)] bg-[var(--rift-vellum)] text-[#9a1b20] shadow-[inset_0_0_0_2px_var(--rift-paper),inset_0_0_0_3px_var(--rift-crimson-soft)] dark:text-[#f7cd74]"
                                >
                                    <ActiveViewIcon className="h-5 w-5 shrink-0" />
                                </span>
                                <div>
                                    <h2
                                        id="active-view-title"
                                        className="font-display text-xl font-bold tracking-wide text-[#241612] sm:text-2xl dark:text-amber-50"
                                    >
                                        {activeViewMeta.title}
                                    </h2>
                                    <p className="mt-1 max-w-3xl font-serif text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                                        {activeViewMeta.description}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 sm:space-y-5">
                            <GuideErrorBoundary resetKey={activeView}>
                                <React.Suspense fallback={<SectionLoading />}>
                                    {activeView === "guide" ? (
                                        <>
                                            <BeforeYouStartPanel />
                                            <FaqPanel />
                                        </>
                                    ) : null}
                                    {activeView === "missions" ? <MissionsPanel /> : null}
                                    {activeView === "codex" ? <BestiaryReferencePanel /> : null}
                                    {activeView === "clan" ? <ClanTrialsPanel /> : null}
                                    {activeView === "collection" ? (
                                        <>
                                            <BazaarRecipesPanel />
                                            <EquipmentHubPanel />
                                        </>
                                    ) : null}
                                    {activeView === "abilities" ? <AbilityHubPanel /> : null}
                                    {activeView === "challenges" ? (
                                        <RetroAchievementsPanels />
                                    ) : null}
                                    <ViewReady
                                        onReady={completeViewTransition}
                                        view={activeView}
                                    />
                                </React.Suspense>
                            </GuideErrorBoundary>
                        </div>
                    </section>
                </div>
            </main>

            <footer className="mb-6 mt-10 flex flex-wrap items-center justify-center gap-x-3 text-xs text-stone-600 dark:text-zinc-400">
                <span>Final Fantasy Tactics A2: Grimoire of the Rift — 100% Companion</span>
                <span aria-hidden="true" className="text-stone-400 dark:text-zinc-600">
                    |
                </span>
                <a
                    href="https://github.com/Appl3Tree/FFTA2-Guide/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View the source code on GitHub (opens in a new tab)"
                    className="inline-flex min-h-11 items-center gap-1.5 px-1.5 font-medium text-stone-700 transition-colors hover:text-[#7f1519] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-800 dark:text-stone-300 dark:hover:text-amber-200 dark:focus-visible:ring-amber-300"
                >
                    <Github aria-hidden="true" className="h-4 w-4" />
                    <span>Source</span>
                </a>
                <a
                    href="https://ko-fi.com/appl3tree"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Support the guide on Ko-fi (opens in a new tab)"
                    className="inline-flex min-h-11 items-center gap-1.5 px-1.5 font-medium text-stone-700 transition-colors hover:text-[#7f1519] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-800 dark:text-stone-300 dark:hover:text-amber-200 dark:focus-visible:ring-amber-300"
                >
                    <Coffee aria-hidden="true" className="h-4 w-4" />
                    <span>Ko-fi</span>
                </a>
            </footer>

            <GuideErrorBoundary resetKey={String(globalSearchOpen)}>
                <DeferredGlobalSearch
                    open={globalSearchOpen}
                    onOpenChange={setGlobalSearchOpen}
                    returnFocusRef={globalSearchTriggerRef}
                />
            </GuideErrorBoundary>
            {backupOpen ? (
                <GuideErrorBoundary resetKey="backup">
                    <React.Suspense fallback={<SettingsLoadingDialog label="Loading backup tools..." />}>
                        <BackupDialog open onClose={() => setBackupOpen(false)} />
                    </React.Suspense>
                </GuideErrorBoundary>
            ) : null}
            {settingsOpen ? (
                <GuideErrorBoundary resetKey="settings">
                    <React.Suspense fallback={<SettingsLoadingDialog label="Loading checklist settings..." />}>
                        <ChecklistSettingsDialog
                            open
                            onClose={() => setSettingsOpen(false)}
                        />
                    </React.Suspense>
                </GuideErrorBoundary>
            ) : null}
            {syncConflict ? (
                <SyncConflictDialog
                    conflict={syncConflict}
                    syncError={syncError}
                    onConfirm={resolveSyncConflict}
                    onSignOut={signOut}
                />
            ) : null}
        </div>
    );
}

function SectionLoading() {
    return (
        <div
            role="status"
            aria-label="Loading section"
            className="min-h-40 animate-pulse border-y border-stone-200 py-5 motion-reduce:animate-none dark:border-zinc-800"
        >
            <div className="h-4 w-40 rounded bg-stone-200 dark:bg-zinc-800" />
            <div className="mt-3 h-3 w-full max-w-xl rounded bg-stone-100 dark:bg-zinc-900" />
            <div className="mt-2 h-3 w-4/5 max-w-lg rounded bg-stone-100 dark:bg-zinc-900" />
        </div>
    );
}

function SettingsLoadingDialog({ label }: { label: string }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            role="status"
            aria-label={label}
        >
            <div className="w-full max-w-xl rounded-xl border border-stone-300 bg-[#fffcf5] px-5 py-6 text-sm text-stone-800 shadow-2xl dark:border-amber-500/30 dark:bg-[#1a1113] dark:text-stone-200">
                {label}
            </div>
        </div>
    );
}

function DeferredGlobalSearch({
    onOpenChange,
    open,
    returnFocusRef,
}: {
    onOpenChange: (open: boolean) => void;
    open: boolean;
    returnFocusRef: React.RefObject<HTMLButtonElement>;
}) {
    const [requested, setRequested] = React.useState(open);

    React.useEffect(() => {
        if (open) setRequested(true);
    }, [open]);

    if (!requested) return null;

    return (
        <React.Suspense fallback={open ? <SearchLoadingDialog /> : null}>
            <GlobalSearchPanel
                onOpenChange={onOpenChange}
                open={open}
                returnFocusRef={returnFocusRef}
            />
        </React.Suspense>
    );
}

function SearchLoadingDialog() {
    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
            role="status"
            aria-label="Loading global search"
        >
            <div className="w-full max-w-5xl rounded-t-xl border border-stone-300 bg-[#fffcf5] px-5 py-6 text-sm text-stone-800 shadow-2xl sm:rounded-xl dark:border-amber-500/30 dark:bg-[#1a1113] dark:text-stone-200">
                Loading global search...
            </div>
        </div>
    );
}

function AuthSyncControl() {
    const {
        authError,
        authStatus,
        retrySync,
        signOut,
        syncConflict,
        syncError,
        syncStatus,
        user,
    } = useProgress();
    const [authDialogOpen, setAuthDialogOpen] = React.useState(false);
    const [isBusy, setIsBusy] = React.useState(false);

    const syncLabel = user
        ? syncConflict
            ? "Choose progress source"
            : syncStatus === "loading"
              ? "Loading cloud data"
              : syncStatus === "syncing"
                ? "Syncing to cloud"
                : syncStatus === "saved"
                  ? "Cloud data saved"
                  : syncStatus === "error"
                    ? "Cloud sync issue"
                    : "Cloud sync ready"
        : "Guide data saved locally";
    const storageHelpText = user
        ? "Your checked progress, filters, checklist choices, and display preferences sync to the cloud under your account. Access is restricted so only your signed-in account can read or update your guide data."
        : "Checked progress, filters, checklist choices, and display preferences are saved in this browser. Sign in to sync them across devices.";

    const statusIcon =
        syncStatus === "error" ? (
            <AlertCircle className="h-3.5 w-3.5 shrink-0 text-rose-300" aria-hidden="true" />
        ) : syncStatus === "saved" ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
        ) : (
            <Cloud className="h-3.5 w-3.5 shrink-0 text-amber-200" aria-hidden="true" />
        );

    const handleSignOut = async () => {
        setIsBusy(true);
        try {
            await signOut();
        } finally {
            setIsBusy(false);
        }
    };

    if (authStatus === "disabled") {
        return (
            <div className="grimoire-banner-control relative inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-xs text-amber-50">
                <Cloud className="h-3.5 w-3.5 shrink-0 text-amber-200" aria-hidden="true" />
                <span>Guide data saved locally</span>
                <StorageHelpTooltip text={storageHelpText} />
            </div>
        );
    }

    return (
        <div className="flex flex-col items-stretch gap-1 lg:items-end">
            <div className="grimoire-banner-control inline-flex items-center justify-between gap-2 rounded-sm px-3 py-1 text-xs text-white">
                <span className="inline-flex min-w-0 items-center gap-2">
                    {statusIcon}
                    <span className="truncate">
                        {user?.email ?? "Guide data saved locally"}
                    </span>
                    <StorageHelpTooltip text={storageHelpText} />
                </span>
                {user ? (
                    <button
                        type="button"
                        onClick={handleSignOut}
                        disabled={isBusy}
                        aria-label="Sign out"
                        className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 py-1 font-semibold text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Sign out</span>
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={() => setAuthDialogOpen(true)}
                        disabled={isBusy || authStatus === "loading"}
                        className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 py-1 font-semibold text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Sign in</span>
                    </button>
                )}
            </div>
            {user ? (
                <div className="flex flex-wrap items-center justify-end gap-2 text-right text-xs text-indigo-100/90">
                    <span role="status">{syncLabel}</span>
                    {syncStatus === "error" ? (
                        <button
                            type="button"
                            onClick={() => void retrySync()}
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-amber-300/40 bg-amber-400/20 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-400/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                        >
                            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Retry sync</span>
                        </button>
                    ) : null}
                </div>
            ) : null}
            {syncError && !syncConflict ? (
                <div role="alert" className="max-w-sm text-right text-xs text-rose-200">
                    {syncError}
                </div>
            ) : null}
            {authError && !authDialogOpen ? (
                <div role="alert" className="max-w-xs text-right text-xs text-rose-200">
                    {authError}
                </div>
            ) : null}
            {authDialogOpen ? (
                <AuthDialog onClose={() => setAuthDialogOpen(false)} />
            ) : null}
        </div>
    );
}

function useModalFocus(
    dialogRef: React.RefObject<HTMLDivElement>,
    onEscape?: () => void,
) {
    React.useEffect(() => {
        const previouslyFocused = document.activeElement as HTMLElement | null;
        document.body.classList.add("ffta2-modal-open");

        const focusFrame = window.requestAnimationFrame(() => {
            const initialFocus =
                dialogRef.current?.querySelector<HTMLElement>(
                    "[data-dialog-initial-focus]",
                ) ??
                dialogRef.current?.querySelector<HTMLElement>(
                    'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [href], [tabindex]:not([tabindex="-1"])',
                );
            initialFocus?.focus();
        });

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && onEscape) {
                event.preventDefault();
                onEscape();
                return;
            }
            if (event.key !== "Tab" || !dialogRef.current) return;

            const focusable = Array.from(
                dialogRef.current.querySelectorAll<HTMLElement>(
                    'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [href], [tabindex]:not([tabindex="-1"])',
                ),
            ).filter((element) => !element.hasAttribute("hidden"));
            if (focusable.length === 0) return;

            const first = focusable[0]!;
            const last = focusable[focusable.length - 1]!;
            if (!dialogRef.current.contains(document.activeElement)) {
                event.preventDefault();
                (event.shiftKey ? last : first).focus();
            } else if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            window.cancelAnimationFrame(focusFrame);
            document.body.classList.remove("ffta2-modal-open");
            document.removeEventListener("keydown", handleKeyDown);
            previouslyFocused?.focus();
        };
    }, [dialogRef, onEscape]);
}

function AuthDialog({ onClose }: { onClose: () => void }) {
    const {
        authError,
        authNotice,
        createAccountWithEmail,
        resetPassword,
        signInWithEmail,
        signInWithGoogle,
        user,
    } = useProgress();
    const [email, setEmail] = React.useState("");
    const [mode, setMode] = React.useState<"signin" | "create">("signin");
    const [password, setPassword] = React.useState("");
    const [isBusy, setIsBusy] = React.useState(false);
    const dialogRef = React.useRef<HTMLDivElement>(null);

    useModalFocus(dialogRef, onClose);

    React.useEffect(() => {
        if (user) {
            onClose();
        }
    }, [onClose, user]);

    const canSubmit = email.trim().length > 0 && password.length >= 6 && !isBusy;
    const title = mode === "signin" ? "Sign in" : "Create account";

    const handleEmailSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canSubmit) return;

        setIsBusy(true);
        try {
            if (mode === "signin") {
                await signInWithEmail(email.trim(), password);
            } else {
                await createAccountWithEmail(email.trim(), password);
            }
        } catch {
            // Error state is handled by ProgressContext.
        } finally {
            setIsBusy(false);
        }
    };

    const handleGoogleSubmit = async () => {
        setIsBusy(true);
        try {
            await signInWithGoogle();
        } catch {
            // Error state is handled by ProgressContext.
        } finally {
            setIsBusy(false);
        }
    };

    const handleReset = async () => {
        if (email.trim().length === 0 || isBusy) return;
        setIsBusy(true);
        try {
            await resetPassword(email.trim());
        } catch {
            // Error state is handled by ProgressContext.
        } finally {
            setIsBusy(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="auth-dialog-title"
                aria-describedby="auth-dialog-description"
                className="w-full max-w-md rounded-xl border border-[var(--rift-gold-soft)] bg-[#fffcf5] text-stone-900 shadow-2xl dark:border-amber-500/35 dark:bg-[#1a1113] dark:text-stone-100"
            >
                <div className="border-b border-stone-200 px-4 py-4 sm:px-5 dark:border-zinc-800">
                    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-amber-300">
                        Cloud sync
                    </p>
                    <h2 id="auth-dialog-title" className="mt-1 text-lg font-semibold">
                        {title}
                    </h2>
                    <p
                        id="auth-dialog-description"
                        className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300"
                    >
                        Use an account to sync checked progress, filters, and
                        display preferences across browsers and devices.
                    </p>
                </div>

                <form className="space-y-3 px-4 py-4 sm:px-5" onSubmit={handleEmailSubmit}>
                    <label className="block space-y-1.5 text-sm">
                        <span className="font-semibold text-stone-800 dark:text-zinc-200">
                            Email
                        </span>
                        <input
                            type="email"
                            data-dialog-initial-focus
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            autoComplete="email"
                            className="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 outline-none transition-colors placeholder:text-stone-500 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/30 sm:text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400 dark:focus:border-amber-400 dark:focus:ring-amber-300/30"
                            placeholder="you@example.com"
                        />
                    </label>

                    <label className="block space-y-1.5 text-sm">
                        <span className="font-semibold text-stone-800 dark:text-zinc-200">
                            Password
                        </span>
                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete={
                                mode === "signin" ? "current-password" : "new-password"
                            }
                            className="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 outline-none transition-colors placeholder:text-stone-500 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/30 sm:text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400 dark:focus:border-amber-400 dark:focus:ring-amber-300/30"
                            placeholder="Minimum 6 characters"
                        />
                    </label>

                    <button
                        type="submit"
                        disabled={!canSubmit}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300"
                    >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        {mode === "signin" ? "Sign in with email" : "Create account"}
                    </button>

                    <button
                        type="button"
                        onClick={handleGoogleSubmit}
                        disabled={isBusy}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-stone-300 bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-200 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                    >
                        <LogIn className="h-4 w-4" aria-hidden="true" />
                        Continue with Google
                    </button>

                    {authError ? (
                        <p
                            role="alert"
                            className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs leading-relaxed text-rose-900 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
                        >
                            {authError}
                        </p>
                    ) : null}
                    {authNotice ? (
                        <p
                            role="status"
                            className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs leading-relaxed text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200"
                        >
                            {authNotice}
                        </p>
                    ) : null}
                </form>

                <div className="flex flex-col gap-2 border-t border-stone-200 px-4 py-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-zinc-800">
                    <div className="flex flex-wrap gap-x-3 gap-y-2">
                        <button
                            type="button"
                            onClick={() =>
                                setMode((current) =>
                                    current === "signin" ? "create" : "signin",
                                )
                            }
                            className="inline-flex min-h-11 items-center font-semibold text-indigo-700 hover:text-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-amber-300 dark:hover:text-amber-200 dark:focus-visible:ring-amber-300"
                        >
                            {mode === "signin"
                                ? "Create an account"
                                : "Use existing account"}
                        </button>
                        {mode === "signin" ? (
                            <button
                                type="button"
                                onClick={handleReset}
                                disabled={email.trim().length === 0 || isBusy}
                                className="inline-flex min-h-11 items-center font-semibold text-stone-700 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-300 dark:hover:text-zinc-100 dark:focus-visible:ring-amber-300"
                            >
                                Reset password
                            </button>
                        ) : null}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex min-h-11 items-center font-semibold text-stone-600 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-zinc-400 dark:hover:text-zinc-100 dark:focus-visible:ring-amber-300"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

function SyncConflictDialog({
    conflict,
    syncError,
    onConfirm,
    onSignOut,
}: {
    conflict: SyncConflict;
    syncError: string | null;
    onConfirm: (choice: SyncConflictChoice) => void;
    onSignOut: () => Promise<void>;
}) {
    const mergeOverCap = conflict.mergedCount > MAX_CHECKED_KEYS;
    const localOverCap = conflict.localCount > MAX_CHECKED_KEYS;
    const defaultChoice: SyncConflictChoice =
        conflict.isCrossAccount || mergeOverCap ? "cloud" : "merge";
    const [choice, setChoice] =
        React.useState<SyncConflictChoice>(defaultChoice);
    const [isSigningOut, setIsSigningOut] = React.useState(false);
    const [nameMaps, setNameMaps] = React.useState<ProgressNameMaps>({
        abilities: new Map(),
        bazaar: new Map(),
        clanTrials: new Map(),
        equipment: new Map(),
        missions: new Map(),
        retroAchievements: new Map(),
    });
    const dialogRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        setChoice(defaultChoice);
    }, [defaultChoice]);

    const handleSignOutInstead = React.useCallback(() => {
        if (isSigningOut) return;
        setIsSigningOut(true);
        void onSignOut().finally(() => {
            setIsSigningOut(false);
        });
    }, [isSigningOut, onSignOut]);

    useModalFocus(dialogRef, handleSignOutInstead);

    React.useEffect(() => {
        let active = true;

        void Promise.all([
            import("./data/missions/allMissions"),
            import("./data/meta/clanTrials"),
            import("./data/retroAchievements"),
            import("./data/bazaarRecipes"),
            import("./data/equipment/equipment.index"),
            import("./data/abilities/abilities"),
        ])
            .then(([missions, clanTrials, retroAchievements, bazaar, equipment, abilities]) => {
                if (!active) return;

                setNameMaps({
                    missions: new Map(
                        missions.ALL_MISSIONS.map((mission) => [mission.id, mission.name]),
                    ),
                    clanTrials: new Map(
                        clanTrials.CLAN_TRIALS.map((trial) => [trial.id, trial.name]),
                    ),
                    retroAchievements: new Map(
                        [
                            ...retroAchievements.GLOBAL_RETRO_ACHIEVEMENTS,
                            ...Object.values(
                                retroAchievements.RETRO_ACHIEVEMENTS_BY_MISSION_ID,
                            ).flat(),
                        ].map((achievement) => [achievement.id, achievement.name]),
                    ),
                    bazaar: new Map(
                        bazaar.BAZAAR_RECIPES.map((recipe) => [
                            recipe.id,
                            `${recipe.section} (${recipe.rank}) — ${recipe.result}`,
                        ]),
                    ),
                    equipment: new Map(
                        Object.entries(equipment.EQUIPMENT).map(([id, item]) => [id, item.name]),
                    ),
                    abilities: new Map(
                        Object.entries(abilities.ABILITIES).map(([id, ab]) => [id, ab.name]),
                    ),
                });
            })
            .catch(() => undefined);

        return () => {
            active = false;
        };
    }, []);

    const options: Array<{
        choice: SyncConflictChoice;
        description: string;
        disabled: boolean;
        icon: React.ReactNode;
        label: string;
        total: number;
    }> = [
        {
            choice: "local",
            description: localOverCap
                ? `Exceeds the ${MAX_CHECKED_KEYS} cloud item limit.`
                : "Use only the progress saved in this browser.",
            disabled: localOverCap,
            icon: <HardDrive className="h-4 w-4" aria-hidden="true" />,
            label: "Use Local",
            total: conflict.localCount,
        },
        {
            choice: "cloud",
            description: "Use only the progress synced to your account.",
            disabled: false,
            icon: <Cloud className="h-4 w-4" aria-hidden="true" />,
            label: "Use Cloud",
            total: conflict.cloudCount,
        },
        {
            choice: "merge",
            description: mergeOverCap
                ? `Merged total exceeds the ${MAX_CHECKED_KEYS} cloud item limit.`
                : "Keep anything checked in either place (respecting unchecks).",
            disabled: mergeOverCap,
            icon: <GitMerge className="h-4 w-4" aria-hidden="true" />,
            label: "Merge Both",
            total: conflict.mergedCount,
        },
    ];

    const selectedDisabled =
        (choice === "local" && localOverCap) || (choice === "merge" && mergeOverCap);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm">
            <div
                ref={dialogRef}
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="sync-conflict-title"
                aria-describedby="sync-conflict-description"
                className="max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-auto rounded-xl border border-[var(--rift-gold-soft)] bg-[#fffcf5] text-stone-900 shadow-2xl dark:border-amber-500/35 dark:bg-[#1a1113] dark:text-stone-100"
            >
                <div className="border-b border-stone-200 px-4 py-4 sm:px-5 dark:border-zinc-800">
                    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-amber-300">
                        Progress sync
                    </p>
                    <h2 id="sync-conflict-title" className="mt-1 text-lg font-semibold">
                        Choose which progress to keep
                    </h2>
                    <p
                        id="sync-conflict-description"
                        className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300"
                    >
                        This browser and your cloud account have different guide
                        progress. Pick the source you want to keep going forward,
                        or sign out to leave both untouched.
                    </p>
                </div>

                <div className="space-y-4 px-4 py-4 sm:px-5">
                    {conflict.isCrossAccount ? (
                        <p
                            role="alert"
                            className="rounded-lg border border-amber-400 bg-amber-50 px-3 py-2.5 text-xs font-medium leading-relaxed text-amber-950 dark:border-amber-500/60 dark:bg-amber-950/40 dark:text-amber-100"
                        >
                            Local progress on this browser belongs to another
                            account or signed-out edits — Keep Cloud is selected
                            by default so accounts stay separate.
                        </p>
                    ) : null}

                    {conflict.preferenceDiffCount > 0 ? (
                        <p
                            role="status"
                            className="rounded-lg border border-indigo-200 bg-indigo-50/80 px-3 py-2 text-xs leading-relaxed text-indigo-950 dark:border-indigo-800/70 dark:bg-indigo-950/35 dark:text-indigo-200"
                        >
                            {conflict.preferenceDiffCount}{" "}
                            {conflict.preferenceDiffCount === 1
                                ? "preference or playthrough note differs"
                                : "preferences or playthrough notes differ"}{" "}
                            between this browser and your cloud save.
                        </p>
                    ) : null}

                    {syncError ? (
                        <p
                            role="alert"
                            className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-900 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200"
                        >
                            {syncError}
                        </p>
                    ) : null}

                    <div className="grid gap-3 sm:grid-cols-3">
                        {options.map((option) => {
                            const selected = choice === option.choice;
                            return (
                                <button
                                    key={option.choice}
                                    type="button"
                                    disabled={option.disabled || isSigningOut}
                                    onClick={() => setChoice(option.choice)}
                                    data-dialog-initial-focus={selected ? "true" : undefined}
                                    className={[
                                        "rounded-lg border p-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-amber-300",
                                        selected
                                            ? "border-indigo-600 bg-indigo-50 text-stone-950 dark:border-amber-400 dark:bg-amber-400/10 dark:text-white"
                                            : "border-stone-300 bg-white text-stone-800 hover:border-stone-400 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-600",
                                    ].join(" ")}
                                    aria-pressed={selected}
                                >
                                    <span className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-2 text-sm font-semibold">
                                            {option.icon}
                                            {option.label}
                                        </span>
                                        {selected ? (
                                            <CheckCircle2
                                                className="h-4 w-4 text-indigo-700 dark:text-amber-300"
                                                aria-hidden="true"
                                            />
                                        ) : null}
                                    </span>
                                    <span className="mt-2 block text-2xl font-bold">
                                        {option.total}
                                    </span>
                                    <span className="block text-xs text-stone-600 dark:text-zinc-400">
                                        checked items
                                    </span>
                                    <span className="mt-2 block text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
                                        {option.description}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <details className="rounded-lg border border-stone-300 bg-stone-50/80 dark:border-zinc-800 dark:bg-zinc-900/70">
                        <summary className="flex min-h-11 cursor-pointer items-center px-3 py-2 text-sm font-semibold text-stone-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-600 dark:text-zinc-200 dark:focus-visible:ring-amber-300">
                            Show differences
                        </summary>
                        <div className="grid gap-3 border-t border-stone-200 p-3 sm:grid-cols-2 dark:border-zinc-800">
                            <DifferenceList
                                emptyText="No checked items exist only locally."
                                items={conflict.localOnly}
                                nameMaps={nameMaps}
                                title={`Only local (${conflict.localOnly.length})`}
                            />
                            <DifferenceList
                                emptyText="No checked items exist only in cloud."
                                items={conflict.cloudOnly}
                                nameMaps={nameMaps}
                                title={`Only cloud (${conflict.cloudOnly.length})`}
                            />
                        </div>
                    </details>
                </div>

                <div className="flex flex-col gap-2 border-t border-stone-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-zinc-800">
                    <p className="text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                        Confirming applies the chosen progress across this browser and your account.
                    </p>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                        <button
                            type="button"
                            disabled={isSigningOut}
                            onClick={handleSignOutInstead}
                            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-amber-300"
                        >
                            {isSigningOut ? "Signing out..." : "Sign out instead"}
                        </button>
                        <button
                            type="button"
                            disabled={selectedDisabled || isSigningOut}
                            onClick={() => onConfirm(choice)}
                            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300 dark:focus-visible:ring-amber-200"
                        >
                            Confirm{" "}
                            {choice === "merge"
                                ? "Merge"
                                : choice === "local"
                                  ? "Local"
                                  : "Cloud"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function DifferenceList({
    emptyText,
    items,
    nameMaps,
    title,
}: {
    emptyText: string;
    items: string[];
    nameMaps: ProgressNameMaps;
    title: string;
}) {
    return (
        <div>
            <h3 className="text-xs font-semibold uppercase text-stone-600 dark:text-zinc-400">
                {title}
            </h3>
            {items.length > 0 ? (
                <ul
                    tabIndex={0}
                    role="region"
                    aria-label={title}
                    className="mt-2 max-h-44 space-y-1 overflow-auto rounded-md pr-1 text-xs text-stone-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-zinc-300 dark:focus-visible:ring-amber-300"
                >
                    {items.map((item) => (
                        <li
                            key={item}
                            className="rounded-md bg-white px-2 py-1 ring-1 ring-stone-200 dark:bg-zinc-950/70 dark:ring-zinc-800"
                        >
                            {formatProgressKey(item, nameMaps)}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mt-2 text-xs text-stone-600 dark:text-zinc-400">{emptyText}</p>
            )}
        </div>
    );
}

interface ProgressNameMaps {
    abilities: Map<string, string>;
    bazaar: Map<string, string>;
    clanTrials: Map<string, string>;
    equipment: Map<string, string>;
    missions: Map<string, string>;
    retroAchievements: Map<string, string>;
}

function formatProgressKey(key: string, nameMaps: ProgressNameMaps): string {
    const [scope, ...rest] = key.split(":");

    if (scope === "mission") {
        const missionId = rest.join(":");
        return `Mission: ${missionId} — ${nameMaps.missions.get(missionId) ?? friendlyId(missionId)}`;
    }
    if (scope === "retro") {
        const achievementId = rest.join(":");
        return `RetroAchievement: ${
            nameMaps.retroAchievements.get(achievementId) ?? friendlyId(achievementId)
        }`;
    }
    if (scope === "trial" || scope === "clan-trial") {
        const [trialId, ...titleParts] = rest;
        const trialName = nameMaps.clanTrials.get(trialId) ?? friendlyId(trialId);
        const title = titleParts.join(":");
        return title ? `Clan trial: ${trialName} — ${title}` : `Clan trial: ${trialName}`;
    }
    if (scope === "bazaar") {
        const recipeId = rest.join(":");
        return `Bazaar: ${nameMaps.bazaar.get(recipeId) ?? friendlyId(recipeId)}`;
    }
    if (scope === "equipment") {
        const itemId = rest.join(":");
        return `Equipment: ${nameMaps.equipment.get(itemId) ?? friendlyId(itemId)}`;
    }
    if (scope === "ability-race" || scope === "ability-character") {
        const [targetId, ...abilityParts] = rest;
        const abilityId = abilityParts.join(":");
        const abilityName = nameMaps.abilities.get(abilityId) ?? friendlyId(abilityId);
        const prefix = scope === "ability-race" ? "Race ability" : "Recruit ability";
        return `${prefix} (${friendlyId(targetId)}): ${abilityName}`;
    }

    return `Progress: ${friendlyId(rest.join(":") || key)}`;
}

function friendlyId(value: string): string {
    return value
        .replace(/^ra-/, "")
        .replace(/[_-]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function StorageHelpTooltip({ text }: { text: string }) {
    const tooltipId = React.useId();
    const [open, setOpen] = React.useState(false);

    React.useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        const onPointerDown = (event: PointerEvent) => {
            const target = event.target as HTMLElement | null;
            if (!target?.closest(`[data-storage-help="${tooltipId}"]`)) {
                setOpen(false);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("pointerdown", onPointerDown);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("pointerdown", onPointerDown);
        };
    }, [open, tooltipId]);

    return (
        <span data-storage-help={tooltipId} className="relative inline-flex shrink-0">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-describedby={open ? tooltipId : undefined}
                aria-label="How progress storage works"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-indigo-200 transition-colors hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
                <Info className="h-4 w-4" aria-hidden="true" />
            </button>
            {open ? (
                <span
                    id={tooltipId}
                    role="tooltip"
                    className="fixed left-1/2 top-24 z-40 w-72 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-[var(--rift-gold)] bg-[#fffcf5] px-3.5 py-2.5 text-left text-xs font-normal leading-relaxed text-stone-800 shadow-xl sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:translate-x-0 dark:border-amber-400/45 dark:bg-[#1a1113] dark:text-stone-200"
                >
                    {text}
                </span>
            ) : null}
        </span>
    );
}
