import React from "react";
import { ChevronDown, ChevronUp, Eye, EyeOff } from "lucide-react";
import { Panel } from "../ui/Panel";
import {
    GLOBAL_RETRO_ACHIEVEMENTS,
    RETRO_ACHIEVEMENTS_BY_MISSION_ID,
} from "../../data/retroAchievements";
import type { GlobalRetroAchievement } from "../../types/ffta2";
import { useCheckedProgress, useGuidePreference } from "../ProgressContext";
import { PanelProgress } from "../ui/PanelProgress";
import { useChecklistPreferences } from "../ChecklistPreferencesContext";
import { globalRetroScopeId, scopeSlug } from "../../data/checklistScopeIds";
import { getRetroRecoveryMeta } from "../../data/companionData";
import { RecoveryStatusBadge } from "../ui/RecoveryStatusBadge";

const DEFAULT_OPEN_CATEGORIES: Record<string, boolean> = {};

const FINALE_SPOILER_RETRO_IDS: Readonly<Record<string, true>> = {
    "ra-my-judge": true,
    "ra-the-end": true,
    "ra-all-or-nothing": true,
};

function maskFinaleBossNames(
    id: string,
    description: string,
    revealFinaleSpoilers: boolean,
): string {
    if (revealFinaleSpoilers || !FINALE_SPOILER_RETRO_IDS[id]) {
        return description;
    }
    return description.replace(
        /"Illua"|Illua|"Neukhia"|Neukhia/g,
        "the finale boss",
    );
}

export function RetroAchievementsPanels() {
    const { checked, setCheck } = useCheckedProgress();
    const { isChecklistEnabled, isScopeEnabled } = useChecklistPreferences();
    const trackingEnabled = isChecklistEnabled("retroAchievements");
    const [missableOnly, setMissableOnly] = useGuidePreference(
        "filters.achievements.missable-only",
        false,
    );
    const [finaleSpoilersPref, setFinaleSpoilersPref] = useGuidePreference(
        "display.finaleSpoilers",
        false,
    );
    const finaleCleared = Boolean(checked["mission:EX-02"]);
    const revealFinaleSpoilers = finaleSpoilersPref || finaleCleared;

    // Build a set of missable IDs from BOTH sources
    const MISSABLE_RETRO_IDS = React.useMemo(() => {
        const s = new Set<string>();

        // Global achievements that are missable
        for (const ach of GLOBAL_RETRO_ACHIEVEMENTS) {
            if (ach.missable) {
                s.add(ach.id);
            }
        }

        // Mission-tied achievements that are missable
        for (const list of Object.values(RETRO_ACHIEVEMENTS_BY_MISSION_ID)) {
            for (const ach of list) {
                if (ach.missable) {
                    s.add(ach.id);
                }
            }
        }

        return s;
    }, []);

    // Compute grouped global achievements by category
    const byCategory = React.useMemo(() => {
        return GLOBAL_RETRO_ACHIEVEMENTS.reduce<Record<string, GlobalRetroAchievement[]>>(
            (acc, ach) => {
                const cat = ach.category ?? "Miscellaneous";
                if (!acc[cat]) acc[cat] = [];
                acc[cat].push(ach);
                return acc;
            },
            {},
        );
    }, []);

    const orderedCategories = Object.keys(byCategory).sort((a, b) =>
        a.localeCompare(b),
    );

    // Track collapsed/expanded categories
    const [openCategories, setOpenCategories] = useGuidePreference<
        Record<string, boolean>
    >("disclosure.achievements.categories", DEFAULT_OPEN_CATEGORIES);

    const missionLinkedAchievementIds = React.useMemo(
        () =>
            new Set(
                Object.values(RETRO_ACHIEVEMENTS_BY_MISSION_ID)
                    .flat()
                    .map((achievement) => achievement.id),
            ),
        [],
    );
    const missionLinkedTrackingEnabled = isScopeEnabled(
        "retroAchievements",
        "mission-linked",
    );
    const trackedAchievements = React.useMemo(
        () =>
            GLOBAL_RETRO_ACHIEVEMENTS.filter(
                (achievement) =>
                    isScopeEnabled(
                        "retroAchievements",
                        globalRetroScopeId(achievement),
                    ) ||
                    (missionLinkedTrackingEnabled &&
                        missionLinkedAchievementIds.has(achievement.id)),
            ),
        [
            isScopeEnabled,
            missionLinkedAchievementIds,
            missionLinkedTrackingEnabled,
        ],
    );
    const totalAchievements = trackedAchievements.length;
    const totalMissableAchievements = React.useMemo(
        () =>
            GLOBAL_RETRO_ACHIEVEMENTS.filter(
                (ach) => ach.missable || MISSABLE_RETRO_IDS.has(ach.id),
            ).length,
        [MISSABLE_RETRO_IDS],
    );
    const completedAchievements = React.useMemo(
        () =>
            trackedAchievements.filter((ach) => checked[`retro:${ach.id}`])
                .length,
        [checked, trackedAchievements],
    );
    const headerProgress = (
        <PanelProgress
            completed={completedAchievements}
            label="Achievements"
            tone="amber"
            total={totalAchievements}
        />
    );

    return (
        <Panel
            title="RetroAchievements"
            subtitle="Optional challenge goals from RetroAchievements."
            tone="amber"
            defaultOpen
            collapsible={false}
            headerAddon={
                trackingEnabled && totalAchievements > 0
                    ? headerProgress
                    : undefined
            }
        >
            <div className="space-y-4 mt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <label
                            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-semibold uppercase transition-colors focus-within:ring-2 focus-within:ring-amber-600 dark:focus-within:ring-amber-300 ${
                                missableOnly
                                    ? "border-amber-500 bg-amber-100 text-amber-950 dark:border-amber-400/80 dark:bg-amber-900/60 dark:text-amber-100"
                                    : "border-stone-300 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-50 dark:border-zinc-700/80 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:border-zinc-500"
                            }`}
                        >
                            <input
                                type="checkbox"
                                checked={missableOnly}
                                onChange={(event) =>
                                    setMissableOnly(event.target.checked)
                                }
                                className="h-4 w-4 rounded border-stone-400 accent-amber-600 dark:border-zinc-500 dark:accent-amber-400"
                            />
                            Missable only
                            {missableOnly && (
                                <span className="ml-1 text-[0.65rem] opacity-85">
                                    ({totalMissableAchievements})
                                </span>
                            )}
                        </label>

                        <button
                            type="button"
                            aria-pressed={revealFinaleSpoilers}
                            disabled={finaleCleared}
                            onClick={() =>
                                setFinaleSpoilersPref((current) => !current)
                            }
                            className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-default disabled:opacity-80 dark:focus-visible:ring-amber-300 ${
                                revealFinaleSpoilers
                                    ? "border-rose-300 bg-rose-50 text-rose-950 hover:bg-rose-100 dark:border-rose-700/80 dark:bg-rose-950/50 dark:text-rose-100 dark:hover:bg-rose-900/50"
                                    : "border-indigo-300 bg-indigo-50 text-indigo-950 hover:bg-indigo-100 dark:border-indigo-700/80 dark:bg-indigo-950/50 dark:text-indigo-100 dark:hover:bg-indigo-900/50"
                            }`}
                        >
                            {revealFinaleSpoilers ? (
                                <Eye
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0"
                                />
                            ) : (
                                <EyeOff
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0"
                                />
                            )}
                            <span>
                                {finaleCleared
                                    ? "Finale boss names shown (EX-02 complete)"
                                    : revealFinaleSpoilers
                                      ? "Hide finale boss names"
                                      : "Reveal finale boss names (Spoiler)"}
                            </span>
                        </button>
                    </div>

                    {missableOnly && (
                        <span className="text-[0.7rem] text-stone-600 dark:text-zinc-400">
                            Showing missable RetroAchievements only
                        </span>
                    )}
                </div>

                <div className="divide-y divide-stone-200 border-y border-stone-200 dark:divide-zinc-800 dark:border-zinc-800">
                {orderedCategories.map((category) => {
                    const list = missableOnly
                        ? byCategory[category]!.filter(
                              (ach) =>
                                  ach.missable || MISSABLE_RETRO_IDS.has(ach.id),
                          )
                        : byCategory[category]!;

                    if (list.length === 0) return null;

                    const isOpen = !!openCategories[category];
                    const categoryListId = `retro-category-${scopeSlug(category)}`;

                    return (
                        <section
                            key={category}
                            className="bg-white/70 dark:bg-zinc-950/20"
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    setOpenCategories((prev) => ({
                                        ...prev,
                                        [category]: !isOpen,
                                    }))
                                }
                                className="flex min-h-14 w-full items-center justify-between gap-3 px-3 py-2 text-left transition-colors hover:bg-stone-100/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-600 dark:hover:bg-zinc-900/50 dark:focus-visible:ring-amber-300"
                                aria-controls={
                                    isOpen ? categoryListId : undefined
                                }
                                aria-expanded={isOpen}
                            >
                                <div className="flex w-full items-center justify-between gap-3">
                                    <div>
                                        <h4 className="text-sm font-semibold text-stone-950 dark:text-zinc-50">
                                            {category}
                                        </h4>
                                        <p className="text-[0.7rem] text-stone-600 sm:text-xs dark:text-zinc-400">
                                            {list.length} achievements
                                        </p>
                                    </div>
                                    <span className="inline-flex shrink-0 items-center gap-1 text-[0.7rem] text-stone-600 dark:text-zinc-400">
                                        <span className="hidden sm:inline">
                                            {isOpen
                                                ? "Hide"
                                                : "Show"}
                                        </span>
                                        {isOpen ? (
                                            <ChevronUp className="h-3.5 w-3.5" />
                                        ) : (
                                            <ChevronDown className="h-3.5 w-3.5" />
                                        )}
                                    </span>
                                </div>
                            </button>

                            {isOpen && (
                                <ul
                                    id={categoryListId}
                                    className="divide-y divide-stone-200/90 border-t border-stone-200/90 px-2 dark:divide-zinc-800 dark:border-zinc-800"
                                >
                                    {list.map((ach) => {
                                        const key = `retro:${ach.id}`;
                                        const isChecked = !!checked[key];
                                        const achievementTrackingEnabled =
                                            isScopeEnabled(
                                                "retroAchievements",
                                                globalRetroScopeId(ach),
                                            );
                                        const isMissable =
                                            ach.missable ||
                                            MISSABLE_RETRO_IDS.has(ach.id);
                                        const ItemWrapper = achievementTrackingEnabled
                                            ? "label"
                                            : "div";

                                        return (
                                            <li
                                                key={ach.id}
                                                className="text-xs text-stone-900 sm:text-sm dark:text-zinc-100"
                                            >
                                                <ItemWrapper
                                                    className={`flex min-h-11 w-full items-start gap-2 rounded-md px-1.5 py-1.5 transition-colors ${
                                                        achievementTrackingEnabled
                                                            ? "cursor-pointer hover:bg-stone-100/90 focus-within:ring-2 focus-within:ring-amber-600 dark:hover:bg-zinc-800/60 dark:focus-within:ring-amber-300"
                                                            : ""
                                                    }`}
                                                >
                                                    {achievementTrackingEnabled ? (
                                                    <input
                                                        type="checkbox"
                                                        className="mt-0.5 h-5 w-5 shrink-0 rounded border-stone-400 text-emerald-600 focus:ring-emerald-500/70 dark:border-zinc-400 dark:text-emerald-500"
                                                        checked={isChecked}
                                                        onChange={(e) =>
                                                            setCheck(
                                                                key,
                                                                e.target
                                                                    .checked,
                                                            )
                                                        }
                                                    />
                                                    ) : null}
                                                    <div>
                                                        <div className="flex flex-wrap items-center gap-1.5">
                                                            <span className="font-medium">
                                                                {ach.name}
                                                            </span>
                                                            {isMissable && (
                                                                <span className="inline-flex items-center rounded-full border border-rose-400 bg-rose-50 px-1.5 py-px text-[0.65rem] font-semibold uppercase text-rose-800 dark:border-rose-400/80 dark:bg-rose-950/40 dark:text-rose-200">
                                                                    Missable
                                                                </span>
                                                            )}
                                                            {(() => {
                                                                const recovery =
                                                                    getRetroRecoveryMeta(
                                                                        ach.id,
                                                                        isMissable,
                                                                    );
                                                                return recovery ? (
                                                                    <RecoveryStatusBadge
                                                                        status={
                                                                            recovery.status
                                                                        }
                                                                        title={
                                                                            recovery.method
                                                                        }
                                                                        compact
                                                                    />
                                                                ) : null;
                                                            })()}
                                                        </div>
                                                        <p className="text-[0.7rem] text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            {maskFinaleBossNames(
                                                                ach.id,
                                                                ach.description,
                                                                revealFinaleSpoilers,
                                                            )}
                                                        </p>
                                                        {ach.notes && (
                                                            <p className="text-[0.68rem] text-amber-800 sm:text-[0.72rem] dark:text-amber-300">
                                                                {ach.notes}
                                                            </p>
                                                        )}
                                                    </div>
                                                </ItemWrapper>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </section>
                    );
                })}
                </div>
            </div>
        </Panel>
    );
}
