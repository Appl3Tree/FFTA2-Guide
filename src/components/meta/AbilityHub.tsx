import React from "react";
import { ChevronDown } from "lucide-react";
import {
    ClanPrivilegeCrownIcon,
    CrimsonQuillCursor,
    ScionCrystalSealIcon,
    WingedGrimoireIcon,
} from "../ui/GameIcons";
import {
    ABILITIES,
    ABILITY_SETS,
    type AbilityMeta,
    type AbilitySetMeta,
} from "../../data/abilities/abilities";
import {
    NAMED_RECRUIT_ABILITY_TARGETS,
    RACE_ABILITY_TARGETS,
    namedRecruitAbilityProgressKey,
    raceAbilityProgressKey,
    uniqueAbilitiesForTarget,
    type AbilityTrackingTarget,
} from "../../data/abilityTracking";
import {
    type ChecklistKey,
    useChecklistPreferences,
} from "../ChecklistPreferencesContext";
import { useCheckedProgress, useGuidePreference } from "../ProgressContext";
import { Panel } from "../ui/Panel";
import { scopeSlug } from "../../data/checklistScopeIds";
import { PanelProgress } from "../ui/PanelProgress";
import {
    BLUE_MAGICK_GUIDANCE,
    getBlueMagickReference,
} from "../../data/blueMagickReference";
import {
    CHOCOCRAFT_MOUNT_ABILITIES,
    getAbilityJobReferences,
    getJobAbilityReference,
    getJobPrerequisites,
    type JobAbilityReference,
} from "../../data/jobReferenceDetails";
import {
    getSpecialJobExtraAbilities,
    type SpecialJobExtraAbilityGroup,
} from "../../data/referenceEncyclopedia";

type AbilityHubMode = "browse" | "race" | "characters";
type ProgressKeyFactory = (targetId: string, abilityId: string) => string;
const DEFAULT_OPEN_ABILITY_SETS: Record<string, boolean> = {};
const DEFAULT_OPEN_ABILITY_JOBS: Record<string, boolean> = {};

const ABILITY_MODE_TABS: readonly {
    id: AbilityHubMode;
    label: string;
    tabId: string;
    panelId: string;
    icon: React.ComponentType<{ className?: string }>;
}[] = [
    {
        id: "browse",
        label: "All abilities",
        tabId: "ability-tab-browse",
        panelId: "ability-panel-browse",
        icon: WingedGrimoireIcon,
    },
    {
        id: "race",
        label: "Race jobs",
        tabId: "ability-tab-race",
        panelId: "ability-panel-race",
        icon: ClanPrivilegeCrownIcon,
    },
    {
        id: "characters",
        label: "Recruits",
        tabId: "ability-tab-characters",
        panelId: "ability-panel-characters",
        icon: ScionCrystalSealIcon,
    },
];

function abilitySearchText(ability: AbilityMeta, set: AbilitySetMeta): string {
    const references = getAbilityJobReferences(ability.id);
    const blueReference = getBlueMagickReference(ability.id);
    const parts = [
        set.name,
        set.description,
        ability.name,
        ...references.flatMap(({ job, reference }) => [
            job,
            reference.type,
            ability.blueMagic ? null : reference.item,
            reference.ap != null ? `${reference.ap} ap` : null,
            reference.mp != null ? `${reference.mp} mp` : null,
            reference.range,
        ]),
        ...(blueReference?.sources ?? []),
        blueReference?.note,
    ];
    if (ability.description) parts.push(...ability.description);
    if (ability.blueMagic) parts.push("blue", "blue magic", "blue-magic");
    return parts.filter(Boolean).join(" ").toLowerCase();
}

function trackingAbilitySearchText(ability: AbilityMeta, job: string): string {
    const set = ABILITY_SETS[ability.setId];
    const reference = getJobAbilityReference(job, ability.id);
    const blueReference = getBlueMagickReference(ability.id);
    return [
        job,
        set?.name,
        ability.name,
        reference?.type,
        ability.blueMagic ? "" : reference?.item,
        reference?.ap != null ? `${reference.ap} ap` : "",
        reference?.mp != null ? `${reference.mp} mp` : "",
        reference?.range,
        ...(blueReference?.sources ?? []),
        blueReference?.note,
        ...(ability.description ?? []),
        ability.blueMagic ? "blue magic" : "",
    ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
}

export function AbilityHubPanel() {
    const { checked } = useCheckedProgress();
    const { isChecklistEnabled, isScopeEnabled } = useChecklistPreferences();
    const raceTrackingEnabled = isChecklistEnabled("abilityRace");
    const characterTrackingEnabled = isChecklistEnabled("abilityCharacters");

    const activeProgressKeys = React.useMemo(() => {
        const keys: string[] = [];

        if (raceTrackingEnabled) {
            for (const target of RACE_ABILITY_TARGETS) {
                if (!isScopeEnabled("abilityRace", target.id)) continue;
                for (const ability of uniqueAbilitiesForTarget(target)) {
                    keys.push(raceAbilityProgressKey(target.id, ability.id));
                }
            }
        }

        if (characterTrackingEnabled) {
            for (const target of NAMED_RECRUIT_ABILITY_TARGETS) {
                if (!isScopeEnabled("abilityCharacters", target.id)) continue;
                for (const ability of uniqueAbilitiesForTarget(target)) {
                    keys.push(
                        namedRecruitAbilityProgressKey(target.id, ability.id),
                    );
                }
            }
        }

        return keys;
    }, [characterTrackingEnabled, isScopeEnabled, raceTrackingEnabled]);

    const completed = React.useMemo(
        () => activeProgressKeys.filter((key) => checked[key]).length,
        [activeProgressKeys, checked],
    );

    return (
        <Panel
            title="Ability Hub"
            subtitle="Browse every ability or track mastery across enabled race and recruit lists."
            tone="blue"
            defaultOpen
            collapsible={false}
            headerAddon={
                activeProgressKeys.length > 0 ? (
                    <PanelProgress
                        completed={completed}
                        label="Learnable abilities"
                        total={activeProgressKeys.length}
                    />
                ) : undefined
            }
        >
            <AbilityHub />
        </Panel>
    );
}

export function AbilityHub() {
    const [mode, setMode] = useGuidePreference<AbilityHubMode>(
        "selection.abilities.mode",
        "race",
    );
    const [query, setQuery] = useGuidePreference(
        "filters.abilities.query",
        "",
    );
    const searchId = React.useId();

    const raceTargets = RACE_ABILITY_TARGETS;
    const characterTargets = NAMED_RECRUIT_ABILITY_TARGETS;
    const tabRefs = React.useRef<
        Record<AbilityHubMode, HTMLButtonElement | null>
    >({
        browse: null,
        race: null,
        characters: null,
    });

    const handleTabKeyDown = (
        event: React.KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) => {
        let nextIndex: number | null = null;
        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % ABILITY_MODE_TABS.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex =
                (index - 1 + ABILITY_MODE_TABS.length) %
                ABILITY_MODE_TABS.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = ABILITY_MODE_TABS.length - 1;
        }

        if (nextIndex !== null) {
            event.preventDefault();
            const nextMode = ABILITY_MODE_TABS[nextIndex]!.id;
            setMode(nextMode);
            tabRefs.current[nextMode]?.focus();
        }
    };

    return (
        <div className="space-y-4 text-sm text-stone-900 dark:text-zinc-100">
            <div
                role="tablist"
                aria-label="Ability Hub view"
                className="grid grid-cols-3 border-b border-stone-200 dark:border-zinc-800"
            >
                {ABILITY_MODE_TABS.map((tab, index) => {
                    const Icon = tab.icon;
                    return (
                        <ModeTab
                            key={tab.id}
                            active={mode === tab.id}
                            icon={
                                <Icon
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            }
                            id={tab.tabId}
                            label={tab.label}
                            onClick={() => setMode(tab.id)}
                            onKeyDown={(event) =>
                                handleTabKeyDown(event, index)
                            }
                            panelId={tab.panelId}
                            tabRef={(el) => {
                                tabRefs.current[tab.id] = el;
                            }}
                        />
                    );
                })}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <label
                    htmlFor={searchId}
                    className="text-xs font-semibold uppercase text-stone-600 dark:text-zinc-400"
                >
                    Search abilities
                </label>
                <input
                    id={searchId}
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by job, set, ability, or effect..."
                    className="min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 placeholder:text-stone-500 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/40 sm:w-80 sm:text-sm dark:border-zinc-700/80 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-400 dark:focus:border-sky-500/70 dark:focus:ring-sky-500/70"
                />
            </div>

            {mode === "browse" ? (
                <BrowseAbilities query={query} />
            ) : mode === "race" ? (
                <AbilityChecklistView
                    checklistKey="abilityRace"
                    progressKey={raceAbilityProgressKey}
                    query={query}
                    targets={raceTargets}
                    viewLabel="race"
                />
            ) : (
                <AbilityChecklistView
                    checklistKey="abilityCharacters"
                    progressKey={namedRecruitAbilityProgressKey}
                    query={query}
                    targets={characterTargets}
                    viewLabel="named recruit"
                />
            )}
        </div>
    );
}

function ModeTab({
    active,
    disabled = false,
    icon,
    id,
    label,
    onClick,
    onKeyDown,
    panelId,
    tabRef,
}: {
    active: boolean;
    disabled?: boolean;
    icon: React.ReactNode;
    id: string;
    label: string;
    onClick: () => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
    panelId: string;
    tabRef: (element: HTMLButtonElement | null) => void;
}) {
    return (
        <button
            ref={tabRef}
            id={id}
            type="button"
            role="tab"
            tabIndex={active ? 0 : -1}
            aria-controls={active ? panelId : undefined}
            aria-selected={active}
            disabled={disabled}
            onClick={onClick}
            onKeyDown={onKeyDown}
            className={`flex min-h-11 items-center justify-center gap-1.5 border-b-2 px-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-800 disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm dark:focus-visible:ring-amber-300 ${
                active
                    ? "border-[#9e1b20] bg-[#9e1b20]/10 text-[#7f1519] dark:border-amber-400 dark:bg-red-950/40 dark:text-amber-200"
                    : "border-transparent text-stone-700 hover:text-stone-950 dark:text-stone-400 dark:hover:text-amber-100"
            }`}
        >
            {active ? (
                <CrimsonQuillCursor className="h-3.5 w-3.5 shrink-0 text-[#9e1b20] dark:text-amber-300" />
            ) : null}
            {icon}
            <span>{label}</span>
        </button>
    );
}

function BrowseAbilities({ query }: { query: string }) {
    const [openSets, setOpenSets] = useGuidePreference<
        Record<string, boolean>
    >("disclosure.abilities.sets", DEFAULT_OPEN_ABILITY_SETS);

    const setsWithAbilities = React.useMemo(() => {
        const map: Record<string, AbilityMeta[]> = {};

        for (const ability of Object.values(ABILITIES)) {
            for (const setId of [ability.setId, ...(ability.otherSetIds ?? [])]) {
                const list = map[setId] ?? (map[setId] = []);
                list.push(ability);
            }
        }

        return Object.values(ABILITY_SETS)
            .map((set) => ({
                set,
                abilities: (map[set.id] ?? []).sort((left, right) =>
                    left.name.localeCompare(right.name),
                ),
            }))
            .sort((left, right) => left.set.name.localeCompare(right.set.name));
    }, []);

    const filtered = React.useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();
        if (!normalizedQuery) return setsWithAbilities;

        return setsWithAbilities.flatMap(({ set, abilities }) => {
            const setMatches =
                set.name.toLowerCase().includes(normalizedQuery) ||
                (set.description ?? "").toLowerCase().includes(normalizedQuery);
            const matchingAbilities = abilities.filter((ability) =>
                abilitySearchText(ability, set).includes(normalizedQuery),
            );

            if (!setMatches && matchingAbilities.length === 0) return [];
            return [
                {
                    set,
                    abilities:
                        matchingAbilities.length > 0
                            ? matchingAbilities
                            : abilities,
                },
            ];
        });
    }, [query, setsWithAbilities]);

    const searching = query.trim().length > 0;

    return (
        <div
            id="ability-panel-browse"
            role="tabpanel"
            aria-labelledby="ability-tab-browse"
            className="space-y-3 lg:max-h-[70vh] lg:overflow-y-auto lg:pr-2"
        >
            {filtered.length === 0 ? (
                <p
                    role="status"
                    className="py-4 text-sm text-stone-600 dark:text-zinc-400"
                >
                    No ability sets match your search.
                </p>
            ) : (
                <>
                    <p className="sr-only" role="status">
                        {filtered.length} matching ability sets.
                    </p>
                    {filtered.map(({ set, abilities }) => {
                        const isOpen = searching || openSets[set.id] === true;
                        const setContentId = `ability-set-${scopeSlug(set.id)}`;

                        return (
                            <section
                                key={set.id}
                                className="overflow-hidden rounded-md border border-stone-300 bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60"
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenSets((current) => ({
                                            ...current,
                                            [set.id]: !isOpen,
                                        }))
                                    }
                                    aria-controls={
                                        isOpen ? setContentId : undefined
                                    }
                                    aria-expanded={isOpen}
                                    className="flex min-h-11 w-full items-center justify-between gap-3 bg-[#faf5ea] px-3 py-2.5 text-left transition-colors hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600 sm:px-4 sm:py-3 dark:bg-zinc-900/80 dark:hover:bg-zinc-900 dark:focus-visible:ring-sky-300"
                                >
                            <span className="min-w-0">
                                <span className="block text-sm font-semibold text-stone-950 sm:text-base dark:text-zinc-50">
                                    {set.name}
                                </span>
                                {set.description ? (
                                    <span className="mt-0.5 block text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                                        {set.description}
                                    </span>
                                ) : null}
                            </span>
                            <span className="flex shrink-0 items-center gap-2 text-xs text-stone-600 dark:text-zinc-400">
                                {abilities.length}
                                <ChevronDown
                                    className={`h-4 w-4 transition-transform ${
                                        isOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </span>
                        </button>

                                {isOpen ? (
                                    <div id={setContentId}>
                                        {set.id === "blue-magick" ? (
                                            <BlueMagickGuidance />
                                        ) : null}
                                        <ul className="divide-y divide-stone-200 dark:divide-zinc-800/70">
                                            {abilities.map((ability) => (
                                                <AbilityDescription
                                                    key={ability.id}
                                                    ability={ability}
                                                />
                                            ))}
                                        </ul>
                                    </div>
                                ) : null}
                            </section>
                        );
                    })}
                </>
            )}
        </div>
    );
}

function AbilityChecklistView({
    checklistKey,
    progressKey,
    query,
    targets,
    viewLabel,
}: {
    checklistKey: ChecklistKey;
    progressKey: ProgressKeyFactory;
    query: string;
    targets: AbilityTrackingTarget[];
    viewLabel: string;
}) {
    const { checked, setCheck } = useCheckedProgress();
    const {
        isScopeEnabled,
        namedRecruitAbilityChecksRace,
    } = useChecklistPreferences();
    const preferenceScope =
        checklistKey === "abilityRace" ? "race" : "characters";
    const [selectedId, setSelectedId] = useGuidePreference(
        `selection.abilities.${preferenceScope}`,
        targets[0]?.id ?? "",
    );
    const [openJobs, setOpenJobs] = useGuidePreference<
        Record<string, boolean>
    >(
        `disclosure.abilities.${preferenceScope}.jobs`,
        DEFAULT_OPEN_ABILITY_JOBS,
    );
    const selectId = React.useId();

    React.useEffect(() => {
        if (!targets.some((target) => target.id === selectedId)) {
            setSelectedId(targets[0]?.id ?? "");
        }
    }, [selectedId, setSelectedId, targets]);

    const panelId =
        checklistKey === "abilityRace"
            ? "ability-panel-race"
            : "ability-panel-characters";
    const tabId =
        checklistKey === "abilityRace"
            ? "ability-tab-race"
            : "ability-tab-characters";

    const target =
        targets.find((candidate) => candidate.id === selectedId) ?? targets[0];

    if (!target) {
        return (
            <div
                id={panelId}
                role="tabpanel"
                aria-labelledby={tabId}
            >
                <p
                    role="status"
                    className="py-4 text-sm text-stone-600 dark:text-zinc-400"
                >
                    No {viewLabel} checklists are enabled. Re-enable one in
                    Checklist settings.
                </p>
            </div>
        );
    }

    const activeRace = !target.raceTargetId
        ? RACE_ABILITY_TARGETS.some((r) => r.id === target.id)
            ? target.label
            : null
        : (RACE_ABILITY_TARGETS.find((r) => r.id === target.raceTargetId)
              ?.label ?? null);

    const targetAbilities = uniqueAbilitiesForTarget(target);
    const targetTrackingEnabled = isScopeEnabled(checklistKey, target.id);
    const completed = targetAbilities.filter((ability) =>
        checked[progressKey(target.id, ability.id)],
    ).length;
    const normalizedQuery = query.trim().toLowerCase();
    const groups = target.groups
        .map((group) => {
            const specialExtra = getSpecialJobExtraAbilities(group.job);
            const isChocoboKnight = group.job === "Chocobo Knight";
            const matchingAbilities = normalizedQuery
                ? group.abilities.filter((ability) =>
                      trackingAbilitySearchText(ability, group.job).includes(
                          normalizedQuery,
                      ),
                  )
                : group.abilities;
            const specialExtraMatches =
                Boolean(normalizedQuery && specialExtra) &&
                [
                    specialExtra!.job,
                    specialExtra!.character,
                    specialExtra!.note,
                    ...specialExtra!.abilities.flatMap((extra) => [
                        extra.name,
                        extra.type,
                        extra.equipment,
                        `${extra.ap} ap`,
                        extra.effect,
                    ]),
                ]
                    .join(" ")
                    .toLowerCase()
                    .includes(normalizedQuery);
            const chococraftMatches =
                Boolean(normalizedQuery && isChocoboKnight) &&
                [
                    group.job,
                    "chococraft mount chocobo popocho animist",
                    ...CHOCOCRAFT_MOUNT_ABILITIES.flatMap((move) => [
                        move.name,
                        move.mount,
                        move.effect,
                    ]),
                ]
                    .join(" ")
                    .toLowerCase()
                    .includes(normalizedQuery);
            return {
                ...group,
                abilities: matchingAbilities,
                specialExtra,
                specialExtraMatches,
                chococraftMatches,
            };
        })
        .filter(
            (group) =>
                group.abilities.length > 0 ||
                group.specialExtraMatches ||
                group.chococraftMatches ||
                (!normalizedQuery && Boolean(group.note)),
        );
    const searching = normalizedQuery.length > 0;

    return (
        <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            className="space-y-4"
        >
            <div className="grid gap-3 border-y border-stone-200 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] sm:items-end dark:border-zinc-800">
                <div>
                    <label
                        htmlFor={selectId}
                        className="text-xs font-semibold uppercase text-stone-600 dark:text-zinc-400"
                    >
                        {viewLabel}
                    </label>
                    <select
                        id={selectId}
                        value={target.id}
                        onChange={(event) => setSelectedId(event.target.value)}
                        className="mt-1 min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/40 sm:text-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:ring-sky-400"
                    >
                        {targets.map((option) => (
                            <option key={option.id} value={option.id}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                        {target.description}
                    </p>
                </div>
                {targetTrackingEnabled ? (
                    <PanelProgress
                        completed={completed}
                        label={target.label}
                        total={targetAbilities.length}
                    />
                ) : (
                    <div className="flex min-h-11 items-center justify-between border-y border-stone-200 py-2 text-sm sm:border-y-0 sm:py-0 dark:border-zinc-800">
                        <span className="text-stone-600 dark:text-zinc-400">
                            Reference list
                        </span>
                        <span className="font-semibold text-stone-900 dark:text-zinc-200">
                            {targetAbilities.length} abilities
                        </span>
                    </div>
                )}
            </div>

            <p
                role="status"
                className="text-xs text-stone-600 dark:text-zinc-400"
            >
                {searching
                    ? `${groups.reduce((total, group) => total + group.abilities.length, 0)} matching entries across ${groups.length} ${groups.length === 1 ? "job" : "jobs"}.`
                    : `${targetAbilities.length} unique abilities across ${target.groups.length} ${target.groups.length === 1 ? "job" : "jobs"}. Shared abilities update everywhere they appear.`}
            </p>

            {groups.length === 0 ? (
                <p className="py-4 text-sm text-stone-600 dark:text-zinc-400">
                    No abilities match your search for {target.label}.
                </p>
            ) : (
                <div className="space-y-3 lg:max-h-[64vh] lg:overflow-y-auto lg:pr-2">
                    {groups.map((group) => {
                        const jobPrerequisites = getJobPrerequisites(
                            group.job,
                            activeRace,
                        );
                        if (
                            group.abilities.length === 0 &&
                            !group.specialExtraMatches
                        ) {
                            const isChocoboKnight =
                                group.job === "Chocobo Knight";
                            return (
                                <section
                                    key={group.job}
                                    className="overflow-hidden rounded-md border border-stone-300 bg-white dark:border-zinc-800 dark:bg-zinc-950/60"
                                >
                                    <div className="flex min-h-11 items-start justify-between gap-3 bg-[#faf5ea] px-3 py-3 sm:px-4 dark:bg-zinc-900/80">
                                        <span className="min-w-0">
                                            <span className="block font-semibold text-stone-950 dark:text-zinc-100">
                                                {group.job}
                                            </span>
                                            {group.summary ? (
                                                <span className="mt-0.5 block text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                                                    {group.summary}
                                                </span>
                                            ) : null}
                                            {group.note ? (
                                                <span className="mt-1 block text-xs leading-relaxed text-sky-800 dark:text-sky-300">
                                                    {group.note}
                                                </span>
                                            ) : null}
                                        </span>
                                        <span className="shrink-0 text-xs text-stone-600 dark:text-zinc-400">
                                            {isChocoboKnight
                                                ? `${CHOCOCRAFT_MOUNT_ABILITIES.length} mount skills (non-AP)`
                                                : "Reference only"}
                                        </span>
                                    </div>
                                    {isChocoboKnight ? (
                                        <div className="space-y-2.5 border-t border-stone-200 px-3 py-3 text-xs leading-relaxed sm:px-4 dark:border-zinc-800">
                                            <p>
                                                <span className="font-semibold text-stone-800 dark:text-zinc-200">
                                                    Unlock:
                                                </span>{" "}
                                                <span className="text-stone-700 dark:text-zinc-300">
                                                    {jobPrerequisites ??
                                                        "Complete Quest C4-05 (Popocho's Chocobos), master 2 Animist A-abilities."}
                                                </span>
                                            </p>
                                            <p className="text-stone-700 dark:text-zinc-300">
                                                <span className="font-semibold text-stone-800 dark:text-zinc-200">
                                                    Mounting:
                                                </span>{" "}
                                                Bring an eligible Moogle Chocobo
                                                Knight, lower the wild chocobo
                                                to HP-Critical on dry ground
                                                with no debuffs (such as
                                                Berserk), move adjacent, and
                                                select Mount. Mount skills are
                                                not mastered with AP and do not
                                                count toward AP-mastery totals.
                                            </p>
                                            <div className="overflow-x-auto rounded border border-stone-200 dark:border-zinc-800">
                                                <table className="w-full border-collapse text-left text-xs">
                                                    <thead>
                                                        <tr className="border-b border-stone-200 bg-[#f6f1e7] text-[11px] uppercase tracking-wide text-stone-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                                                            <th className="px-2.5 py-1.5 font-semibold">
                                                                Skill
                                                            </th>
                                                            <th className="px-2.5 py-1.5 font-semibold">
                                                                Mount
                                                            </th>
                                                            <th className="px-2.5 py-1.5 font-semibold">
                                                                MP / Range
                                                            </th>
                                                            <th className="px-2.5 py-1.5 font-semibold">
                                                                Effect
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-stone-200 dark:divide-zinc-800">
                                                        {CHOCOCRAFT_MOUNT_ABILITIES.map(
                                                            (move) => (
                                                                <tr
                                                                    key={
                                                                        move.id
                                                                    }
                                                                >
                                                                    <td className="whitespace-nowrap px-2.5 py-1.5 font-semibold text-stone-900 dark:text-zinc-100">
                                                                        {
                                                                            move.name
                                                                        }
                                                                    </td>
                                                                    <td className="whitespace-nowrap px-2.5 py-1.5 text-stone-700 dark:text-zinc-300">
                                                                        {
                                                                            move.mount
                                                                        }
                                                                    </td>
                                                                    <td className="whitespace-nowrap px-2.5 py-1.5 font-mono text-[11px] text-stone-700 dark:text-zinc-300">
                                                                        {move.mp !=
                                                                        null
                                                                            ? `${move.mp} MP`
                                                                            : "0 MP"}{" "}
                                                                        ·{" "}
                                                                        {
                                                                            move.range
                                                                        }
                                                                    </td>
                                                                    <td className="px-2.5 py-1.5 text-stone-700 dark:text-zinc-300">
                                                                        {
                                                                            move.effect
                                                                        }
                                                                    </td>
                                                                </tr>
                                                            ),
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    ) : null}
                                </section>
                            );
                        }

                        const groupId = `${target.id}:${group.job}`;
                        const jobContentId = `ability-job-${scopeSlug(groupId)}`;
                        const isOpen = searching || openJobs[groupId] === true;
                        const groupComplete = group.abilities.filter((ability) =>
                            checked[progressKey(target.id, ability.id)],
                        ).length;

                        return (
                            <section
                                key={group.job}
                                className="overflow-hidden rounded-md border border-stone-300 bg-white dark:border-zinc-800 dark:bg-zinc-950/60"
                            >
                                <button
                                    type="button"
                                    aria-controls={
                                        isOpen ? jobContentId : undefined
                                    }
                                    aria-expanded={isOpen}
                                    onClick={() =>
                                        setOpenJobs((current) => ({
                                            ...current,
                                            [groupId]: !isOpen,
                                        }))
                                    }
                                    className="flex min-h-11 w-full items-center justify-between gap-3 bg-[#faf5ea] px-3 py-2.5 text-left transition-colors hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600 sm:px-4 dark:bg-zinc-900/80 dark:hover:bg-zinc-900 dark:focus-visible:ring-sky-300"
                                >
                                    <span className="min-w-0">
                                        <span className="block font-semibold text-stone-950 dark:text-zinc-100">
                                            {group.job}
                                        </span>
                                        {group.summary ? (
                                            <span className="mt-0.5 block text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                                                {group.summary}
                                            </span>
                                        ) : null}
                                        {group.note ? (
                                            <span className="mt-1 block text-xs leading-relaxed text-sky-800 dark:text-sky-300">
                                                {group.note}
                                            </span>
                                        ) : null}
                                    </span>
                                    <span className="flex shrink-0 items-center gap-2 text-xs text-stone-600 dark:text-zinc-400">
                                        {targetTrackingEnabled
                                            ? `${groupComplete}/${group.abilities.length}`
                                            : `${group.abilities.length}`}
                                        <ChevronDown
                                            className={`h-4 w-4 transition-transform ${
                                                isOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </span>
                                </button>

                                {isOpen ? (
                                    <div id={jobContentId}>
                                        <div className="space-y-2 border-b border-stone-200 bg-[#f6f1e7]/70 px-3 py-2.5 text-xs leading-relaxed sm:px-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                                            <p>
                                                <span className="font-semibold text-stone-800 dark:text-zinc-300">
                                                    Unlock:
                                                </span>{" "}
                                                <span className="text-stone-700 dark:text-zinc-400">
                                                    {jobPrerequisites ??
                                                        "Base starting job (available immediately)"}
                                                </span>
                                            </p>
                                            {group.job === "Blue Mage" ? (
                                                <BlueMagickGuidance embedded />
                                            ) : null}
                                            {group.specialExtra ? (
                                                <SpecialJobExtraAbilitiesNote
                                                    group={group.specialExtra}
                                                />
                                            ) : null}
                                        </div>
                                        {group.abilities.length > 0 ? (
                                            <ul className="divide-y divide-stone-200 dark:divide-zinc-800/70">
                                                {group.abilities.map((ability) => {
                                                    const key = progressKey(
                                                        target.id,
                                                        ability.id,
                                                    );
                                                    const setName =
                                                        ABILITY_SETS[ability.setId]?.name ??
                                                        ability.setId;
                                                    const reference =
                                                        getJobAbilityReference(
                                                            group.job,
                                                            ability.id,
                                                        );

                                                    const ItemWrapper =
                                                        targetTrackingEnabled
                                                            ? "label"
                                                            : "div";

                                                    return (
                                                        <li key={ability.id}>
                                                            <ItemWrapper
                                                                className={`flex min-h-12 items-start gap-3 px-3 py-2.5 transition-colors sm:px-4 ${
                                                                    targetTrackingEnabled
                                                                        ? "cursor-pointer hover:bg-stone-100/80 focus-within:ring-2 focus-within:ring-inset focus-within:ring-sky-600 dark:hover:bg-zinc-900/60 dark:focus-within:ring-sky-300"
                                                                        : ""
                                                                }`}
                                                            >
                                                                {targetTrackingEnabled ? (
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={!!checked[key]}
                                                                        onChange={(event) => {
                                                                            const learned =
                                                                                event.target
                                                                                    .checked;
                                                                            setCheck(key, learned);

                                                                            if (
                                                                                !learned ||
                                                                                checklistKey !==
                                                                                    "abilityCharacters" ||
                                                                                !namedRecruitAbilityChecksRace ||
                                                                                !target.raceTargetId
                                                                            ) {
                                                                                return;
                                                                            }

                                                                            const raceTarget =
                                                                                RACE_ABILITY_TARGETS.find(
                                                                                    (candidate) =>
                                                                                        candidate.id ===
                                                                                        target.raceTargetId,
                                                                                );
                                                                            if (
                                                                                raceTarget &&
                                                                                uniqueAbilitiesForTarget(
                                                                                    raceTarget,
                                                                                ).some(
                                                                                    (racialAbility) =>
                                                                                        racialAbility.id ===
                                                                                        ability.id,
                                                                                )
                                                                            ) {
                                                                                setCheck(
                                                                                    raceAbilityProgressKey(
                                                                                        target.raceTargetId,
                                                                                        ability.id,
                                                                                    ),
                                                                                    true,
                                                                                );
                                                                            }
                                                                        }}
                                                                        className="mt-0.5 h-5 w-5 shrink-0 rounded border-stone-400 text-sky-700 focus:ring-sky-500 dark:border-zinc-500 dark:text-sky-500 dark:focus:ring-sky-400"
                                                                    />
                                                                ) : null}
                                                                <span className="min-w-0">
                                                                    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                                                        <span className="font-medium text-stone-950 dark:text-zinc-100">
                                                                            {ability.name}
                                                                        </span>
                                                                        <span className="text-xs text-stone-600 dark:text-zinc-400">
                                                                            {setName}
                                                                        </span>
                                                                    </span>
                                                                    {ability.description?.length ? (
                                                                        <span className="mt-0.5 block space-y-0.5 text-xs leading-relaxed text-stone-700 dark:text-zinc-400">
                                                                            {ability.description.map(
                                                                                (
                                                                                    line,
                                                                                    index,
                                                                                ) => (
                                                                                    <span
                                                                                        key={`${ability.id}:${index}`}
                                                                                        className="block"
                                                                                    >
                                                                                        {
                                                                                            line
                                                                                        }
                                                                                    </span>
                                                                                ),
                                                                            )}
                                                                        </span>
                                                                    ) : null}
                                                                    {reference ? (
                                                                        <AbilityReferenceLine
                                                                            ability={ability}
                                                                            reference={
                                                                                reference
                                                                            }
                                                                        />
                                                                    ) : null}
                                                                    {ability.blueMagic ? (
                                                                        <BlueMagickLearning
                                                                            abilityId={
                                                                                ability.id
                                                                            }
                                                                        />
                                                                    ) : null}
                                                                </span>
                                                            </ItemWrapper>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        ) : null}
                                    </div>
                                ) : null}
                            </section>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

function SpecialJobExtraAbilitiesNote({
    group,
}: {
    group: SpecialJobExtraAbilityGroup;
}) {
    return (
        <div className="rounded-md border border-amber-300 bg-amber-50/80 p-2.5 text-xs leading-relaxed text-stone-800 dark:border-amber-700/60 dark:bg-amber-950/25 dark:text-zinc-200">
            <p className="font-semibold text-amber-950 dark:text-amber-200">
                Additional Reaction &amp; Passive abilities ({group.character})
            </p>
            <p className="mt-0.5 text-stone-700 dark:text-zinc-300">
                {group.note}
            </p>
            <ul className="mt-2 space-y-1.5 border-t border-amber-200/90 pt-2 dark:border-amber-800/60">
                {group.abilities.map((extra) => (
                    <li key={extra.id}>
                        <span className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-stone-950 dark:text-zinc-100">
                                {extra.name}
                            </span>
                            <span className="rounded-full border border-amber-400/80 bg-amber-100 px-1.5 py-px text-[0.65rem] font-semibold uppercase text-amber-950 dark:border-amber-600/70 dark:bg-amber-900/40 dark:text-amber-200">
                                {extra.type}
                            </span>
                            <span className="text-stone-600 dark:text-zinc-400">
                                {extra.ap > 0
                                    ? `${extra.ap} AP | Teaching item: ${extra.equipment}`
                                    : extra.equipment}
                            </span>
                        </span>
                        <span className="mt-0.5 block text-stone-700 dark:text-zinc-300">
                            {extra.effect}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function AbilityDescription({ ability }: { ability: AbilityMeta }) {
    const references = getAbilityJobReferences(ability.id);

    return (
        <li className="px-3 py-2.5 sm:px-4 sm:py-3">
            <div className="flex flex-wrap items-center gap-1.5 font-medium text-stone-950 dark:text-zinc-50">
                <span>{ability.name}</span>
                {ability.blueMagic ? (
                    <span className="inline-flex items-center rounded-sm border border-amber-500/40 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium uppercase text-[#784c10] dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200">
                        Blue Magic
                    </span>
                ) : null}
            </div>
            {ability.description?.length ? (
                <div className="mt-0.5 space-y-0.5 text-xs leading-relaxed text-stone-700 dark:text-zinc-400">
                    {ability.description.map((line, index) => (
                        <p key={`${ability.id}:${index}`}>{line}</p>
                    ))}
                </div>
            ) : null}
            {references.length > 0 ? (
                <div className="mt-2 space-y-1 border-l border-stone-300 pl-2.5 dark:border-zinc-700">
                    {references.map(({ job, reference }) => (
                        <div key={job} className="text-xs leading-relaxed">
                            <span className="font-semibold text-stone-800 dark:text-zinc-300">
                                {job}
                            </span>
                            <AbilityReferenceLine
                                ability={ability}
                                reference={reference}
                            />
                        </div>
                    ))}
                </div>
            ) : null}
            {ability.blueMagic ? (
                <BlueMagickLearning abilityId={ability.id} />
            ) : null}
        </li>
    );
}

function AbilityReferenceLine({
    ability,
    reference,
}: {
    ability: AbilityMeta;
    reference: JobAbilityReference;
}) {
    const details = [
        reference.type,
        reference.type === "Action"
            ? reference.mp == null
                ? "No MP cost"
                : `${reference.mp} MP`
            : null,
        reference.range ? `Range ${reference.range}` : null,
        reference.ap != null
            ? `${reference.ap} AP`
            : ability.blueMagic
              ? "Learned from monsters"
              : "Not AP-mastered",
        !ability.blueMagic && reference.item
            ? `Teaching item: ${reference.item}`
            : null,
    ].filter((value): value is string => Boolean(value));

    return (
        <span className="mt-0.5 block text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
            {details.join(" | ")}
        </span>
    );
}

function BlueMagickGuidance({ embedded = false }: { embedded?: boolean }) {
    return (
        <div
            className={
                embedded
                    ? "text-stone-700 dark:text-amber-200/90"
                    : "border-b border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)] px-3 py-2.5 text-xs leading-relaxed text-stone-800 sm:px-4 dark:bg-[#23181a] dark:text-stone-200"
            }
        >
            <p className="font-semibold">Learning setup</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4">
                {BLUE_MAGICK_GUIDANCE.map((line) => (
                    <li key={line}>{line}</li>
                ))}
            </ul>
        </div>
    );
}

function BlueMagickLearning({ abilityId }: { abilityId: string }) {
    const reference = getBlueMagickReference(abilityId);
    if (!reference) return null;

    return (
        <div className="mt-2 text-xs leading-relaxed">
            <p className="font-semibold text-sky-800 dark:text-sky-300">
                Known monster sources
            </p>
            <ul className="mt-0.5 grid list-disc gap-x-5 gap-y-0.5 pl-4 text-stone-700 sm:grid-cols-2 dark:text-zinc-300">
                {reference.sources.map((source) => (
                    <li key={source}>{source}</li>
                ))}
            </ul>
            {reference.note ? (
                <p className="mt-1.5 border-l-2 border-amber-600 pl-2 text-amber-950 dark:border-amber-600/70 dark:text-amber-100">
                    {reference.note}
                </p>
            ) : null}
        </div>
    );
}
