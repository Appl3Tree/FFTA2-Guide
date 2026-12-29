import React from "react";
import type { Mission } from "../../types/ffta2";
import { AlertTriangle, ChevronDown, ChevronUp, EyeOff, Shield } from "lucide-react";
import {
    MISSION_TAGS,
    type MissionTag,
} from "../../data/missions/missionTags";
import { RETRO_ACHIEVEMENTS_BY_MISSION_ID } from "../../data/retroAchievements";
import { useCheckedProgress } from "../ProgressContext";
import { getEnemyMetaForJob } from "../../data/bestiary/bestiary";
import { getMissionPhaseSummary } from "../../utils/missionPhases";
import { useChecklistPreferences } from "../ChecklistPreferencesContext";
import { missionScopeId } from "../../data/checklistScopeIds";
import {
    getClanTalentChangeEntries,
    splitRewardEntries,
} from "../../utils/rewardPresentation";
import {
    InlineEnemyLoadoutDossier,
    InlineJobRequirementDossiers,
    InlineRewardItemDossiers,
} from "./InlineMissionDossiers";
import {
    BossQuickCardSection,
    InlineStoryShopSection,
} from "./CompanionMissionWidgets";
import {
    getMissionRecoveryMeta,
    getRetroRecoveryMeta,
} from "../../data/companionData";
import { RecoveryStatusBadge } from "../ui/RecoveryStatusBadge";

const NUMBER_FORMAT = new Intl.NumberFormat("en-US");

const FINALE_SPOILER_PREP: Readonly<Record<string, readonly string[]>> = {
    "EX-01": [
        "Missable challenge cutoff: open the single battlefield treasure chest and uphold Forbidden: Buffs before defeating the primary target.",
        "Equip high-mobility footwear such as Ninja Tabi so your frontline can chase a fast-moving target.",
        "Build around direct damage and direct HP healing; do not rely on stat or status buffs because the Law forbids them.",
        "Keep a ranged attacker and dedicated healer ready, and focus down the primary target instead of grinding reinforcements.",
    ],
    "EX-02": [
        "Missable challenge cutoff: destroy both auxiliary boss targets before defeating the central core.",
        "Unequip every Reaction ability before entering so automatic counters never violate the Law.",
        "Bring mobile units that can split across multiple zones to track a teleporting phase-one target.",
        "Pack steady healing for continuous chip damage and bursts capable of clearing summoned battlefield hazards before the next boss turn.",
    ],
};

function splitPrerequisites(value: string): string[] {
    return value
        .split(";")
        .map((part) => part.trim())
        .filter(Boolean);
}

function isGenericEnemyName(name?: string | null): boolean {
    if (!name) return true;
    return name.trim().toLowerCase() === "randomized name";
}

function getEnemyDisplayName(enemy: Mission["enemies"][number], fallback: string) {
    if (!isGenericEnemyName(enemy.name)) {
        return enemy.name!;
    }

    const parts = [enemy.race, enemy.job].filter(Boolean);
    return parts.length > 0 ? parts.join(" ") : fallback;
}

function getLawGuidance(law?: string): string | null {
    if (!law) return null;

    const normalized = law.toLowerCase();

    if (normalized.includes("targeting all units")) {
        return "Law reminder: avoid all-unit/full-field effects. Ordinary area attacks are only a law issue if the law also forbids targeting an area.";
    }

    if (normalized.includes("targeting an area") || normalized.includes("targeting area")) {
        return "Law reminder: avoid area or multi-tile targeting. Use single-target actions instead.";
    }

    if (normalized.includes("targeting distant units")) {
        return "Law reminder: target only adjacent or point-blank units; actions aimed two or more tiles away break the law.";
    }

    if (normalized.includes("targeting adjacent units")) {
        return "Law reminder: avoid point-blank or adjacent targeting. Use ranged, magick, or long-reach actions instead.";
    }

    if (normalized.includes("targeting self")) {
        return "Law reminder: avoid actions that target the user, including self-buffs and self-heals.";
    }

    if (normalized.includes("ranged weapons")) {
        return "Law reminder: bows, greatbows, guns, hand-cannons, and cards are forbidden; ranged spells and non-weapon skills are still separate from that weapon ban.";
    }

    if (normalized.includes("fire, ice, lightning")) {
        return "Law reminder: fire, ice, and lightning weapons or abilities are forbidden. Use neutral or other-element damage.";
    }

    if (normalized.includes("fire")) {
        return "Law reminder: avoid fire-element weapons and abilities.";
    }

    if (normalized.includes("ice")) {
        return "Law reminder: avoid ice-element weapons and abilities.";
    }

    if (normalized.includes("lightning")) {
        return "Law reminder: avoid lightning-element weapons and abilities.";
    }

    if (normalized.includes("restoring hp")) {
        return "Law reminder: HP restoration is forbidden, including Cure-style healing and healing items.";
    }

    if (normalized.includes("restoring mp")) {
        return "Law reminder: MP restoration is forbidden, including Ethers and MP-recovery actions.";
    }

    if (normalized.includes("using mp")) {
        return "Law reminder: avoid actions that consume MP. Favor basic attacks, weapon skills, and other MP-free options.";
    }

    if (normalized.includes("items")) {
        return "Law reminder: item use is forbidden. Bring ability-based recovery and utility instead.";
    }

    if (normalized.includes("buffs and debuffs")) {
        return "Law reminder: avoid both stat/status buffs and debuffs. Passive gear protection is safer than applying status effects.";
    }

    if (normalized.includes("receiving buffs and debuffs")) {
        return "Law reminder: do not let your units receive buffs or debuffs. Status immunity and prevention matter more than cleanup.";
    }

    if (normalized.includes("buffs")) {
        return "Law reminder: avoid buffing actions such as Haste, Protect, Shell, and similar positive statuses.";
    }

    if (normalized.includes("debuffs")) {
        return "Law reminder: avoid inflicting negative statuses or stat-down effects.";
    }

    if (normalized.includes("reaction abilities")) {
        return "Law reminder: unequip reaction abilities before entering so counters do not trigger a penalty.";
    }

    if (normalized.includes("opportunity commands")) {
        return "Law reminder: do not use Opportunity Commands, even when the prompt appears.";
    }

    if (normalized.includes("copycat")) {
        return "Law reminder: vary actions from turn to turn; repeating the previous unit's action breaks the law.";
    }

    if (normalized.includes("knockback")) {
        return "Law reminder: avoid abilities that push, rush, or knock targets back.";
    }

    if (normalized.includes("back attack")) {
        return "Law reminder: avoid striking from directly behind the target.";
    }

    if (normalized.includes("harming the weak")) {
        return "Law reminder: check levels before attacking; damaging lower-level units breaks the law.";
    }

    if (/\bharming (humes?|bangaa|nu mou|viera|moogles?|seeq|gria|males?|females?)\b/.test(normalized)) {
        return "Law reminder: avoid damaging the protected unit type, including splash damage, counters, and friendly fire.";
    }

    if (normalized.includes("< 20 damage") || normalized.includes("< 100 damage")) {
        return "Law reminder: weak hits break the law. Use reliable damage boosts or skip attacks that may fall under the threshold.";
    }

    if (normalized.includes("> 50 damage")) {
        return "Law reminder: heavy hits break the law. Use low-damage actions and avoid burst setups.";
    }

    if (normalized.includes("hp <= 20") || normalized.includes("< 200 hp")) {
        return "Law reminder: keep affected units above the HP threshold before ending turns or taking risks.";
    }

    if (normalized.includes("not moving")) {
        return "Law reminder: move the required number of tiles before acting or ending the unit's turn.";
    }

    if (normalized.includes("grouping")) {
        return "Law reminder: avoid ending turns clustered with too many adjacent units.";
    }

    if (normalized.includes("solitude")) {
        return "Law reminder: end turns next to an ally whenever possible.";
    }

    if (normalized.includes("swimming")) {
        return "Law reminder: avoid entering water tiles.";
    }

    if (normalized.includes("height")) {
        return "Law reminder: watch tile elevation before ending a turn.";
    }

    return "Law reminder: build your actions around the listed forbidden condition.";
}

export const MissionCard = React.memo(function MissionCard({
    mission,
    mode = "accordion",
    forceOpen = false,
}: {
    mission: Mission;
    mode?: "accordion" | "detail";
    forceOpen?: boolean;
}) {
    const [accordionOpen, setAccordionOpen] = React.useState(forceOpen);
    const open = mode === "detail" || accordionOpen;
    const cardId = React.useId();
    const contentId = `${cardId}-content`;

    React.useEffect(() => {
        if (forceOpen) {
            setAccordionOpen(true);
        }
    }, [forceOpen]);

    const { id, name, rank, region, questType } = mission;
    const { checked, setCheck } = useCheckedProgress();
    const { isScopeEnabled } = useChecklistPreferences();
    const missionTrackingEnabled = isScopeEnabled(
        "missions",
        missionScopeId(mission),
    );

    const missionKey = `mission:${id}`;
    const isMissionChecked = !!checked[missionKey];
    const isFinaleSpoilerGated =
        (id === "EX-01" || id === "EX-02") && !isMissionChecked;
    const missionRecovery = getMissionRecoveryMeta(id, mission.missable);

    const headerSummary = (
        <div className="min-w-0 flex-1">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                <span className="grimoire-arc-plate shrink-0 px-1.5 py-0.5 font-mono text-[0.72rem] font-medium tabular-nums text-[#6d1317] dark:text-amber-200">
                    {id}
                </span>
                <h3 className="min-w-0 font-display text-sm font-bold tracking-wide text-stone-950 dark:text-amber-50 sm:text-base">
                    {name}
                </h3>
                {mission.missable ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-300 bg-rose-100 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-rose-800 dark:border-rose-600/70 dark:bg-rose-900/60 dark:text-rose-100">
                        <AlertTriangle
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0"
                        />
                        Missable
                    </span>
                ) : null}
                {missionRecovery ? (
                    <RecoveryStatusBadge
                        status={missionRecovery.status}
                        title={missionRecovery.method}
                        compact
                    />
                ) : null}
                {isFinaleSpoilerGated ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-indigo-300 bg-indigo-50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-indigo-800 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200">
                        <EyeOff
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0"
                        />
                        Spoiler-Safe
                    </span>
                ) : null}
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs leading-snug text-stone-600 dark:text-zinc-400">
                {questType ? <span>{questType}</span> : null}
                {region ? <span>{region}</span> : null}
                {rank != null ? (
                    <span
                        className="font-medium text-amber-800 dark:text-amber-300"
                        aria-label={`Recommended level approximately ${rank}`}
                    >
                        Rec. Lv. ~{rank}
                    </span>
                ) : null}
            </p>
        </div>
    );

    return (
        <article
            className={
                mode === "detail"
                    ? "min-h-full bg-[#fcfaf5] dark:bg-[#0e111a]"
                    : `overflow-hidden rounded-md border bg-[#fffdf8] shadow-sm transition-colors dark:bg-[#141824]/95 ${
                          missionTrackingEnabled && isMissionChecked
                              ? "border-emerald-500/80 dark:border-emerald-700/80"
                              : "border-stone-200 dark:border-zinc-800/80"
                      }`
            }
        >
            <div
                className={`flex items-stretch border-b border-stone-200 bg-[#f6f1e7]/90 dark:border-zinc-800 dark:bg-[#161b28]/95 ${
                    mode === "detail" ? "sticky top-0 z-10" : ""
                }`}
            >
                {mode === "detail" ? (
                    <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3 sm:px-5">
                        {headerSummary}
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={() => setAccordionOpen((current) => !current)}
                        aria-controls={open ? contentId : undefined}
                        aria-expanded={open}
                        className="flex min-h-11 min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-stone-200/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 dark:hover:bg-zinc-800/40 dark:focus-visible:ring-violet-300 sm:px-5"
                    >
                        {headerSummary}
                        {open ? (
                            <ChevronUp className="h-4 w-4 shrink-0 text-stone-700 dark:text-zinc-200" />
                        ) : (
                            <ChevronDown className="h-4 w-4 shrink-0 text-stone-700 dark:text-zinc-200" />
                        )}
                    </button>
                )}

                {missionTrackingEnabled && mode === "accordion" ? (
                    <label className="flex min-w-11 cursor-pointer items-start justify-center border-l border-stone-200 px-3 py-3 transition-colors hover:bg-emerald-100/70 focus-within:bg-emerald-100/70 dark:border-zinc-800/80 dark:hover:bg-emerald-950/30 dark:focus-within:bg-emerald-950/30 sm:min-w-12 sm:px-4">
                        <input
                            type="checkbox"
                            className="mt-0.5 h-5 w-5 rounded accent-emerald-600 focus:ring-2 focus:ring-emerald-400 dark:accent-emerald-400"
                            checked={isMissionChecked}
                            onChange={() => {
                                setCheck(missionKey);
                            }}
                        />
                        <span className="sr-only">Mark {name} complete</span>
                    </label>
                ) : null}
            </div>

            {open ? (
                <MissionCardBody
                    key={id}
                    mission={mission}
                    mode={mode}
                    contentId={contentId}
                    isFinaleSpoilerGated={isFinaleSpoilerGated}
                />
            ) : null}
        </article>
    );
});

const MissionCardBody = React.memo(function MissionCardBody({
    mission,
    mode,
    contentId,
    isFinaleSpoilerGated,
}: {
    mission: Mission;
    mode: "accordion" | "detail";
    contentId: string;
    isFinaleSpoilerGated: boolean;
}) {
    const [spoilerOpenForId, setSpoilerOpenForId] = React.useState<
        string | null
    >(null);
    const spoilerOpen = spoilerOpenForId === mission.id;

    const {
        id,
        arc,
        series,
        description,
        objective,
        law,
        rank,
        fee,
        days,
        questType,
        canDispatch,
        canCancel,
        members,
        requiredItems,
        requiredTalents,
        dispatchRecommended,
        prerequisite,
        enemies,
        strategy,
        rewards,
        notes,
        tags,
        recruitmentGuide,
    } = mission;

    const { checked, setCheck } = useCheckedProgress();
    const { isScopeEnabled } = useChecklistPreferences();
    const retroTrackingEnabled = isScopeEnabled(
        "retroAchievements",
        "mission-linked",
    );

    const clanPoints = rewards?.cp ?? rewards?.clanPoints;
    const talentChanges = getClanTalentChangeEntries(rewards?.talentChanges);

    const explicitTags = (tags ?? []) as string[];
    const overlayTags = (MISSION_TAGS[id] ?? []) as MissionTag[];
    const visibleTags = Array.from(
        new Set<string>([...explicitTags, ...overlayTags]),
    ).filter((tag) => tag);

    const hasRequirements =
        (requiredItems && requiredItems.length > 0) ||
        (requiredTalents &&
            (requiredTalents.negotiation ||
                requiredTalents.aptitude ||
                requiredTalents.teamwork ||
                requiredTalents.adaptability)) ||
        (dispatchRecommended && dispatchRecommended.length > 0);

    const hasEnemies = enemies && enemies.length > 0;
    const hasStrategy = strategy && strategy.length > 0;
    const hasNotes = notes && notes.trim().length > 0;
    const lawGuidance = getLawGuidance(law);
    const phaseSummary = getMissionPhaseSummary(mission);
    const enemyRows = phaseSummary
        ? phaseSummary.phases.flatMap((phase) => [
              { type: "phase" as const, phase, key: phase.key },
              ...phase.enemies.map((enemy, phaseIndex) => ({
                  type: "enemy" as const,
                  enemy,
                  key: `${phase.key}:${phaseIndex}`,
              })),
          ])
        : (enemies ?? []).map((enemy, enemyIndex) => ({
              type: "enemy" as const,
              enemy,
              key: String(enemyIndex),
          }));

    const retroAchievements = RETRO_ACHIEVEMENTS_BY_MISSION_ID[id] ?? [];
    const hasRetroAchievements = retroAchievements.length > 0;
    const finalePrepTips = FINALE_SPOILER_PREP[id] ?? [];

    const lootEntries = splitRewardEntries(rewards?.loot);
    const itemEntries = splitRewardEntries(rewards?.items);
    const otherEntries = splitRewardEntries(rewards?.other);

    const midGridClass =
        "divide-y divide-stone-200 border-y border-stone-200 dark:divide-zinc-800 dark:border-zinc-800";

    const questBasicsSection = (
        <section className="py-4 md:pr-4">
            <h4 className="mb-1.5 text-[0.65rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                QUEST BASICS
            </h4>
            <dl className="space-y-1 text-xs text-stone-900 dark:text-zinc-100 sm:text-sm">
                <div className="flex justify-between gap-2">
                    <dt className="text-stone-600 dark:text-zinc-400">Arc</dt>
                    <dd className="font-medium">{arc}</dd>
                </div>
                {questType && (
                    <div className="flex justify-between gap-2">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Type
                        </dt>
                        <dd className="font-medium">{questType}</dd>
                    </div>
                )}
                {series && (
                    <div className="flex justify-between gap-2">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Series
                        </dt>
                        <dd className="text-right font-medium">{series}</dd>
                    </div>
                )}
                {typeof members === "number" && (
                    <div className="flex justify-between gap-2">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Members
                        </dt>
                        <dd className="font-medium">{members}</dd>
                    </div>
                )}
                {typeof rank === "number" && (
                    <div className="flex justify-between gap-2">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Recommended level
                        </dt>
                        <dd className="font-medium">~{rank}</dd>
                    </div>
                )}
                {prerequisite && (
                    <div className="flex flex-col gap-0.5 pt-1">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Prerequisites
                        </dt>
                        <dd className="font-medium leading-relaxed">
                            <ul className="space-y-0.5">
                                {splitPrerequisites(prerequisite).map(
                                    (entry, index) => (
                                        <li key={`${entry}:${index}`}>
                                            {entry}
                                        </li>
                                    ),
                                )}
                            </ul>
                        </dd>
                    </div>
                )}
            </dl>
        </section>
    );

    const contractSection = (
        <section className="py-4 md:px-4">
            <h4 className="mb-1.5 text-[0.65rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                CONTRACT
            </h4>
            <dl className="space-y-1 text-xs text-stone-900 dark:text-zinc-100 sm:text-sm">
                {typeof fee === "number" && (
                    <div className="flex justify-between gap-2">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Fee
                        </dt>
                        <dd className="font-mono font-medium tabular-nums">
                            {NUMBER_FORMAT.format(fee)} gil
                        </dd>
                    </div>
                )}
                {typeof days === "number" && (
                    <div className="flex justify-between gap-2">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Days
                        </dt>
                        <dd className="font-mono font-medium tabular-nums">{days}</dd>
                    </div>
                )}
                <div className="flex justify-between gap-2">
                    <dt className="text-stone-600 dark:text-zinc-400">
                        Dispatch
                    </dt>
                    <dd className="font-medium">
                        {canDispatch ? "Allowed" : "Not allowed"}
                    </dd>
                </div>
                <div className="flex justify-between gap-2">
                    <dt className="text-stone-600 dark:text-zinc-400">
                        Cancel
                    </dt>
                    <dd className="font-medium">
                        {canCancel ? "Allowed" : "Not allowed"}
                    </dd>
                </div>
            </dl>
        </section>
    );

    const rewardsSection = (
        <section className="py-4 md:pl-4">
            <h4 className="mb-1.5 text-[0.65rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                REWARDS
            </h4>
            <dl className="space-y-1.5 text-xs text-stone-900 dark:text-zinc-100 sm:text-sm">
                {rewards?.gil != null && (
                    <div className="flex justify-between gap-2">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Gil
                        </dt>
                        <dd className="font-mono font-medium tabular-nums">
                            {NUMBER_FORMAT.format(rewards.gil)}
                        </dd>
                    </div>
                )}
                {rewards?.abilityPoints != null && (
                    <div className="flex flex-col gap-0.5">
                        <div className="flex justify-between gap-2">
                            <dt className="text-stone-600 dark:text-zinc-400">
                                Ability Points
                            </dt>
                            <dd className="font-mono font-medium tabular-nums">
                                {rewards.abilityPoints}
                            </dd>
                        </div>
                        {rewards.abilityPointBreakdown?.length ? (
                            <dd className="pl-2 text-[0.7rem] text-stone-700 dark:text-zinc-300 sm:text-xs">
                                <ul className="space-y-0.5 border-l border-stone-300 pl-2 dark:border-zinc-700">
                                    {rewards.abilityPointBreakdown.map(
                                        (entry) => (
                                            <li
                                                key={entry.label}
                                                className="flex justify-between gap-2"
                                            >
                                                <span>{entry.label}</span>
                                                <span>{entry.amount}</span>
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </dd>
                        ) : null}
                    </div>
                )}
                {clanPoints != null && (
                    <div className="flex justify-between gap-2">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Clan Points
                        </dt>
                        <dd className="font-mono font-medium tabular-nums">{clanPoints}</dd>
                    </div>
                )}
                {talentChanges.length > 0 && (
                    <div className="flex flex-col gap-0.5 pt-1">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Clan talent gains
                        </dt>
                        <dd>
                            <ul className="space-y-0.5">
                                {talentChanges.map((entry) => (
                                    <li
                                        key={entry.key}
                                        className="flex justify-between gap-2"
                                    >
                                        <span>{entry.label}</span>
                                        <span className="font-medium text-emerald-800 dark:text-emerald-300">
                                            +{entry.amount}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                )}
                {lootEntries.length > 0 && (
                    <div className="flex flex-col gap-1 pt-0.5">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Loot
                        </dt>
                        <dd className="font-medium">
                            <InlineRewardItemDossiers entries={lootEntries} />
                        </dd>
                    </div>
                )}
                {itemEntries.length > 0 && (
                    <div className="flex flex-col gap-1 pt-0.5">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Items
                        </dt>
                        <dd className="font-medium">
                            <InlineRewardItemDossiers entries={itemEntries} />
                        </dd>
                    </div>
                )}
                {otherEntries.length > 0 && (
                    <div className="flex flex-col gap-1 pt-0.5">
                        <dt className="text-stone-600 dark:text-zinc-400">
                            Other
                        </dt>
                        <dd className="font-medium">
                            <InlineRewardItemDossiers entries={otherEntries} />
                        </dd>
                    </div>
                )}
            </dl>
        </section>
    );

    const strategySection = hasStrategy ? (
        <section className="py-4">
            <h4 className="mb-1.5 text-[0.65rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                STRATEGY
            </h4>
            {lawGuidance && (
                <p className="mb-2 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[0.7rem] text-amber-900 dark:border-amber-700/50 dark:bg-amber-950/30 dark:text-amber-100 sm:text-xs">
                    {lawGuidance}
                </p>
            )}
            {phaseSummary ? (
                <div className="space-y-2 text-xs text-stone-900 dark:text-zinc-100 sm:text-sm">
                    {phaseSummary.sharedStrategy.length > 0 && (
                        <ul className="list-inside list-disc space-y-1">
                            {phaseSummary.sharedStrategy.map((line, idx) => (
                                <li key={idx}>{line}</li>
                            ))}
                        </ul>
                    )}

                    <div className="space-y-2">
                        {phaseSummary.phases.map((phase) => (
                            <div
                                key={phase.key}
                                className="rounded-lg border border-stone-200 bg-[#fcfaf5] px-2.5 py-2 dark:border-zinc-800/70 dark:bg-zinc-950/40"
                            >
                                <div className="mb-1 text-[0.65rem] font-semibold uppercase text-stone-600 dark:text-zinc-400">
                                    {phase.title}
                                </div>
                                {phase.strategy.length > 0 ? (
                                    <ul className="list-inside list-disc space-y-1">
                                        {phase.strategy.map((line, idx) => (
                                            <li key={idx}>{line}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-[0.7rem] text-stone-600 dark:text-zinc-400">
                                        Follow the enemy priorities listed for
                                        this phase.
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <ul className="list-inside list-disc space-y-1 text-xs text-stone-900 dark:text-zinc-100 sm:text-sm">
                    {strategy.map((line, idx) => (
                        <li key={idx}>{line}</li>
                    ))}
                </ul>
            )}
        </section>
    ) : null;

    const retroSection = hasRetroAchievements ? (
        <section className="py-4">
            <h4 className="mb-1.5 text-[0.65rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                RETROACHIEVEMENTS
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-900 dark:text-zinc-100 sm:text-sm">
                {retroAchievements.map((ach) => (
                    <li key={ach.id}>
                        <label
                            className={`flex min-h-11 items-start gap-2 rounded-md px-1 py-1.5 ${
                                retroTrackingEnabled
                                    ? "cursor-pointer hover:bg-stone-100 focus-within:ring-2 focus-within:ring-indigo-500 dark:hover:bg-zinc-800/60 dark:focus-within:ring-indigo-300"
                                    : ""
                            }`}
                        >
                            {retroTrackingEnabled ? (
                                <input
                                    type="checkbox"
                                    className="mt-0.5 h-5 w-5 shrink-0 rounded border-stone-400 accent-indigo-600 focus:ring-indigo-500 dark:border-zinc-500 dark:accent-indigo-400"
                                    checked={!!checked[`retro:${ach.id}`]}
                                    onChange={(event) =>
                                        setCheck(
                                            `retro:${ach.id}`,
                                            event.target.checked,
                                        )
                                    }
                                />
                            ) : null}
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="font-semibold">
                                        {ach.name}
                                    </span>
                                    {ach.missable && (
                                        <span className="inline-flex items-center rounded-full bg-rose-700 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase text-rose-50">
                                            Missable
                                        </span>
                                    )}
                                    {(() => {
                                        const retroRecovery =
                                            getRetroRecoveryMeta(
                                                ach.id,
                                                ach.missable,
                                            );
                                        return retroRecovery ? (
                                            <RecoveryStatusBadge
                                                status={retroRecovery.status}
                                                title={retroRecovery.method}
                                                compact
                                            />
                                        ) : null;
                                    })()}
                                </div>
                                <div className="text-[0.7rem] text-stone-700 dark:text-zinc-300 sm:text-xs">
                                    {ach.description}
                                </div>
                                {ach.notes && (
                                    <div className="text-[0.68rem] text-indigo-800 dark:text-indigo-200 sm:text-[0.72rem]">
                                        {ach.notes}
                                    </div>
                                )}
                            </div>
                        </label>
                    </li>
                ))}
            </ul>
            <p className="mt-2 text-[0.65rem] text-stone-600 dark:text-zinc-400 sm:text-[0.7rem]">
                These are optional challenge conditions from{" "}
                <span className="font-semibold">RetroAchievements</span>.
            </p>
        </section>
    ) : null;

    const enemiesSection = hasEnemies ? (
        <section className="py-4">
            <h4 className="mb-1.5 text-[0.65rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                ENEMIES
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-900 dark:text-zinc-100 sm:text-sm">
                {enemyRows.map((row, idx) => {
                    if (row.type === "phase") {
                        return (
                            <li
                                key={`phase:${row.key}`}
                                className="rounded-lg border border-amber-300 bg-amber-50/90 px-2.5 py-2 dark:border-amber-700/50 dark:bg-amber-950/20 sm:px-3"
                            >
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <span className="text-[0.65rem] font-semibold uppercase text-amber-900 dark:text-amber-200">
                                        {row.phase.title}
                                    </span>
                                    <span className="text-[0.65rem] text-amber-800 dark:text-amber-100/75">
                                        {row.phase.enemies.length} enemy
                                        {row.phase.enemies.length === 1
                                            ? ""
                                            : " groups"}
                                    </span>
                                </div>
                                {row.phase.strategy.length > 0 && (
                                    <ul className="mt-1 list-inside list-disc space-y-0.5 text-[0.7rem] text-amber-900 dark:text-amber-50/85">
                                        {row.phase.strategy.map(
                                            (line, lineIndex) => (
                                                <li key={lineIndex}>{line}</li>
                                            ),
                                        )}
                                    </ul>
                                )}
                            </li>
                        );
                    }

                    const enemy = row.enemy;
                    const meta = getEnemyMetaForJob(enemy.job);

                    const hasAffinities =
                        (meta?.absorb?.length ?? 0) > 0 ||
                        (meta?.immune?.length ?? 0) > 0 ||
                        (meta?.half?.length ?? 0) > 0 ||
                        (meta?.weak?.length ?? 0) > 0;

                    const quantity = enemy.quantity ?? 1;
                    const enemyDisplayName = getEnemyDisplayName(
                        enemy,
                        `Enemy ${idx + 1}`,
                    );
                    const showRacePill =
                        !!enemy.race && !enemyDisplayName.includes(enemy.race);
                    const showJobPill =
                        !!enemy.job && !enemyDisplayName.includes(enemy.job);

                    return (
                        <li
                            key={row.key}
                            className="space-y-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-2.5 dark:border-zinc-800/80 dark:bg-[#141824]/90 sm:px-3 sm:py-3"
                        >
                            {/* header row */}
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex flex-wrap items-baseline gap-2">
                                    <span className="font-semibold text-stone-900 dark:text-zinc-50">
                                        {enemyDisplayName}
                                    </span>
                                    {showRacePill && (
                                        <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-0.5 text-[0.6rem] font-medium uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-300">
                                            {enemy.race}
                                        </span>
                                    )}
                                    {showJobPill && (
                                        <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-0.5 text-[0.6rem] font-medium uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-300">
                                            {enemy.job}
                                        </span>
                                    )}

                                    {quantity > 1 && (
                                        <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-0.5 text-[0.6rem] font-medium uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-300">
                                            ×{quantity}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {meta?.description && (
                                <div className="text-[0.7rem] text-stone-700 dark:text-zinc-300">
                                    {meta.description}
                                </div>
                            )}

                            {enemy.notes && (
                                <div className="text-[0.7rem] text-stone-700 dark:text-zinc-300">
                                    {enemy.notes}
                                </div>
                            )}

                            {hasAffinities && (
                                <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[0.68rem] text-stone-700 dark:text-zinc-300">
                                    {(meta?.absorb?.length ?? 0) > 0 && (
                                        <div>
                                            <span className="text-emerald-800 dark:text-emerald-300">
                                                Absorb:
                                            </span>{" "}
                                            <span className="font-medium">
                                                {meta!.absorb!.join(", ")}
                                            </span>
                                        </div>
                                    )}
                                    {(meta?.immune?.length ?? 0) > 0 && (
                                        <div>
                                            <span className="text-stone-600 dark:text-zinc-400">
                                                Immune:
                                            </span>{" "}
                                            <span className="font-medium">
                                                {meta!.immune!.join(", ")}
                                            </span>
                                        </div>
                                    )}
                                    {(meta?.half?.length ?? 0) > 0 && (
                                        <div>
                                            <span className="text-stone-600 dark:text-zinc-400">
                                                Resists:
                                            </span>{" "}
                                            <span className="font-medium">
                                                {meta!.half!.join(", ")}
                                            </span>
                                        </div>
                                    )}
                                    {(meta?.weak?.length ?? 0) > 0 && (
                                        <div>
                                            <span className="text-rose-800 dark:text-rose-300">
                                                Weak:
                                            </span>{" "}
                                            <span className="font-medium">
                                                {meta!.weak!.join(", ")}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            )}

                            <InlineEnemyLoadoutDossier enemy={enemy} />
                        </li>
                    );
                })}
            </ul>
        </section>
    ) : null;

    const notesSection = hasNotes ? (
        <section className="py-4">
            <h4 className="mb-1.5 text-[0.65rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                NOTES
            </h4>
            <p className="whitespace-pre-line text-xs text-stone-800 dark:text-zinc-100 sm:text-sm">
                {notes}
            </p>
        </section>
    ) : null;

    return (
        <div
            id={contentId}
            className={`space-y-4 bg-[#fcfaf5] px-4 pb-4 pt-3 dark:bg-[#0e111a]/95 sm:px-6 sm:pb-6 sm:pt-4 ${
                mode === "detail" ? "min-h-[calc(100%-4.5rem)]" : ""
            }`}
        >
            {isFinaleSpoilerGated ? (
                <>
                    {/* Spoiler-safe tactical prep upfront */}
                    <section className="rounded-lg border border-indigo-300 bg-indigo-50/80 p-3.5 dark:border-indigo-700/70 dark:bg-indigo-950/35">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-indigo-900 dark:text-indigo-200">
                            <Shield
                                aria-hidden="true"
                                className="h-4 w-4 shrink-0"
                            />
                            <span>Finale Tactical Prep (Spoiler-Safe)</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-indigo-900/90 dark:text-indigo-100/90 sm:text-sm">
                            Final-boss identities, story narrative, and detailed
                            phase spoilers are hidden until you expand the
                            spoiler section below or mark this mission complete.
                        </p>
                        {law ? (
                            <div className="mt-2.5 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100 sm:text-sm">
                                <span className="font-semibold">Law: </span>
                                {law}
                                {lawGuidance ? (
                                    <p className="mt-1 text-[0.72rem] text-amber-900 dark:text-amber-200 sm:text-xs">
                                        {lawGuidance}
                                    </p>
                                ) : null}
                            </div>
                        ) : null}
                        {finalePrepTips.length > 0 ? (
                            <ul className="mt-2.5 list-inside list-disc space-y-1 text-xs text-stone-800 dark:text-zinc-200 sm:text-sm">
                                {finalePrepTips.map((tip) => (
                                    <li
                                        key={tip}
                                        className={
                                            tip.startsWith(
                                                "Missable challenge cutoff:",
                                            )
                                                ? "font-semibold text-rose-900 dark:text-rose-200"
                                                : undefined
                                        }
                                    >
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                    </section>

                    <BossQuickCardSection missionId={id} spoilerMasked />
                    <InlineStoryShopSection missionId={id} />

                    <div className="grid grid-cols-1 divide-y divide-stone-200 border-y border-stone-200 dark:divide-zinc-800 dark:border-zinc-800 md:grid-cols-2 md:divide-x md:divide-y-0">
                        {questBasicsSection}
                        {contractSection}
                    </div>

                    <details
                        className="group rounded-lg border border-stone-300 bg-white dark:border-zinc-700 dark:bg-[#141824]"
                        onToggle={(event) =>
                            setSpoilerOpenForId(
                                event.currentTarget.open ? id : null,
                            )
                        }
                    >
                        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-stone-900 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-100 dark:hover:bg-zinc-800/70 sm:text-sm [&::-webkit-details-marker]:hidden">
                            <span className="flex items-center gap-2">
                                <EyeOff
                                    aria-hidden="true"
                                    className="h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-300"
                                />
                                <span>
                                    Reveal Finale Boss Identities, Narrative
                                    &amp; Full Strategy (Spoiler)
                                </span>
                            </span>
                            <ChevronDown
                                aria-hidden="true"
                                className="h-4 w-4 shrink-0 text-stone-600 transition-transform group-open:rotate-180 dark:text-zinc-300"
                            />
                        </summary>
                        {spoilerOpen ? (
                            <div className="space-y-4 border-t border-stone-200 px-3.5 pb-4 pt-3 dark:border-zinc-800">
                                <BossQuickCardSection missionId={id} />
                                {description && (
                                    <section className="border-l-2 border-stone-400 pl-3 dark:border-zinc-700">
                                        <h4 className="text-[0.65rem] font-semibold uppercase text-stone-600 dark:text-zinc-400 sm:text-xs">
                                            Request
                                        </h4>
                                        <p className="mt-1 font-serif text-xs italic leading-relaxed text-stone-800 dark:text-zinc-200/90 sm:text-sm">
                                            {description}
                                        </p>
                                    </section>
                                )}
                                {objective && (
                                    <div className="border-y border-stone-200 py-2.5 text-xs text-stone-900 dark:border-zinc-800 dark:text-zinc-100 sm:text-sm">
                                        <div className="text-[0.65rem] font-semibold uppercase text-stone-600 dark:text-zinc-400 sm:text-xs">
                                            Objective
                                        </div>
                                        <div className="mt-1 font-medium leading-relaxed">
                                            {objective}
                                        </div>
                                    </div>
                                )}
                                <div className={midGridClass}>
                                    {rewardsSection}
                                    {strategySection}
                                    {retroSection}
                                    {enemiesSection}
                                    {notesSection}
                                </div>
                            </div>
                        ) : null}
                    </details>
                </>
            ) : (
                <>
                    {/* Compact Mid-Combat Boss / Scion Quick-Card */}
                    <BossQuickCardSection missionId={id} />

                    {/* Inline Story-Arc Bazaar / Town Shop / Regional Auction Unlocks */}
                    <InlineStoryShopSection missionId={id} />

                    {/* Request text */}
                    {description && (
                        <section className="border-l-2 border-stone-400 pl-3 dark:border-zinc-700">
                            <h4 className="text-[0.65rem] font-semibold uppercase text-stone-600 dark:text-zinc-400 sm:text-xs">
                                Request
                            </h4>
                            <p className="mt-1 font-serif text-xs italic leading-relaxed text-stone-800 dark:text-zinc-200/90 sm:text-sm">
                                {description}
                            </p>
                        </section>
                    )}

                    {(objective || law) && (
                        <div className="grid divide-y divide-stone-200 border-y border-stone-200 text-xs text-stone-900 dark:divide-zinc-800 dark:border-zinc-800 dark:text-zinc-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:text-sm">
                            {objective && (
                                <div className="py-3 sm:pr-4">
                                    <div className="text-[0.65rem] font-semibold uppercase text-stone-600 dark:text-zinc-400 sm:text-xs">
                                        Objective
                                    </div>
                                    <div className="mt-1 font-medium leading-relaxed">
                                        {objective}
                                    </div>
                                </div>
                            )}

                            {law && (
                                <div className="py-3 sm:pl-4">
                                    <div className="text-[0.65rem] font-semibold uppercase text-stone-600 dark:text-zinc-400 sm:text-xs">
                                        Law
                                    </div>
                                    <div className="mt-1 font-medium leading-relaxed">
                                        {law}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Top meta grid */}
                    <div className="grid grid-cols-1 divide-y divide-stone-200 border-y border-stone-200 dark:divide-zinc-800 dark:border-zinc-800 md:grid-cols-3 md:divide-x md:divide-y-0">
                        {questBasicsSection}
                        {contractSection}
                        {rewardsSection}
                    </div>

                    {recruitmentGuide ? (
                        <RecruitmentGuideSection guide={recruitmentGuide} />
                    ) : null}

                    {/* Requirements + Strategy + RetroAchievements + Enemies / Notes */}
                    <div className={midGridClass}>
                        {hasRequirements && (
                            <section className="py-4">
                                <h4 className="mb-1.5 text-[0.65rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                                    REQUIREMENTS
                                </h4>
                                <div className="space-y-2 text-xs text-stone-900 dark:text-zinc-100 sm:text-sm">
                                    {requiredItems &&
                                        requiredItems.length > 0 && (
                                            <div>
                                                <div className="mb-1 text-stone-600 dark:text-zinc-400">
                                                    Items
                                                </div>
                                                <InlineRewardItemDossiers
                                                    entries={requiredItems}
                                                />
                                            </div>
                                        )}

                                    {requiredTalents &&
                                        (requiredTalents.negotiation ||
                                            requiredTalents.aptitude ||
                                            requiredTalents.teamwork ||
                                            requiredTalents.adaptability) && (
                                            <div>
                                                <div className="mb-0.5 text-stone-600 dark:text-zinc-400">
                                                    Talents
                                                </div>
                                                <dl className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                                                    {requiredTalents.negotiation ? (
                                                        <div className="flex gap-2">
                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                Negotiation:
                                                            </dt>
                                                            <dd className="font-medium">
                                                                {
                                                                    requiredTalents.negotiation
                                                                }
                                                            </dd>
                                                        </div>
                                                    ) : null}
                                                    {requiredTalents.aptitude ? (
                                                        <div className="flex gap-2">
                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                Aptitude:
                                                            </dt>
                                                            <dd className="font-medium">
                                                                {
                                                                    requiredTalents.aptitude
                                                                }
                                                            </dd>
                                                        </div>
                                                    ) : null}
                                                    {requiredTalents.teamwork ? (
                                                        <div className="flex gap-2">
                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                Teamwork:
                                                            </dt>
                                                            <dd className="font-medium">
                                                                {
                                                                    requiredTalents.teamwork
                                                                }
                                                            </dd>
                                                        </div>
                                                    ) : null}
                                                    {requiredTalents.adaptability ? (
                                                        <div className="flex gap-2">
                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                Adaptability:
                                                            </dt>
                                                            <dd className="font-medium">
                                                                {
                                                                    requiredTalents.adaptability
                                                                }
                                                            </dd>
                                                        </div>
                                                    ) : null}
                                                </dl>
                                            </div>
                                        )}

                                    {dispatchRecommended &&
                                        dispatchRecommended.length > 0 && (
                                            <div>
                                                <div className="text-stone-600 dark:text-zinc-400">
                                                    Recommended/Required Jobs
                                                </div>
                                                <InlineJobRequirementDossiers
                                                    jobs={dispatchRecommended}
                                                />
                                            </div>
                                        )}
                                </div>
                            </section>
                        )}

                        {strategySection}
                        {retroSection}
                        {enemiesSection}
                        {notesSection}
                    </div>
                </>
            )}

            {/* Tags (merged + filtered) */}
            {visibleTags.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1.5 border-t border-stone-200 pt-2 dark:border-zinc-800/80">
                    {visibleTags.map((tag) => (
                        <span
                            key={tag}
                            className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-2 py-0.5 text-[0.65rem] font-medium uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300 sm:text-[0.7rem]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
});

function RecruitmentGuideSection({
    guide,
}: {
    guide: NonNullable<Mission["recruitmentGuide"]>;
}) {
    return (
        <section
            className="border-y border-stone-200 py-4 dark:border-zinc-800"
            aria-labelledby="clan-mates-planner"
        >
            <header>
                <h4
                    id="clan-mates-planner"
                    className="text-sm font-semibold text-stone-900 dark:text-zinc-50"
                >
                    Recruitment planner
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                    Choose the completion month first, then use one answer
                    sequence for the job you want.
                </p>
            </header>

            <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-relaxed text-stone-800 dark:text-zinc-200 sm:text-sm">
                {guide.instructions.map((instruction) => (
                    <li key={instruction}>{instruction}</li>
                ))}
            </ul>

            <div className="mt-4 border-t border-stone-200 dark:border-zinc-800">
                {guide.groups.map((group) => {
                    const headingId = `clan-mates-${group.race
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")}`;

                    return (
                        <section
                            key={group.race}
                            className="border-b border-stone-200 py-3 dark:border-zinc-800"
                            aria-labelledby={headingId}
                        >
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <h5
                                    id={headingId}
                                    className="text-sm font-semibold text-stone-900 dark:text-zinc-100"
                                >
                                    {group.race}
                                </h5>
                                <p className="text-xs text-stone-600 dark:text-zinc-400">
                                    {group.months.join(" / ")}
                                </p>
                            </div>

                            <table className="mt-2 w-full table-fixed text-left text-xs sm:text-sm">
                                <caption className="sr-only">
                                    {group.race} Clan Mates answer sequences
                                </caption>
                                <thead className="text-xs text-stone-600 dark:text-zinc-400">
                                    <tr>
                                        <th
                                            scope="col"
                                            className="w-[44%] py-1 pr-3 font-semibold"
                                        >
                                            Job
                                        </th>
                                        <th
                                            scope="col"
                                            className="py-1 font-semibold"
                                        >
                                            Answer sequence
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 dark:divide-zinc-900">
                                    {group.results.map((result) => (
                                        <tr
                                            key={`${result.race ?? group.race}:${result.job}`}
                                        >
                                            <th
                                                scope="row"
                                                className="py-1.5 pr-3 font-medium text-stone-800 dark:text-zinc-200"
                                            >
                                                {result.job}
                                                {result.race ? (
                                                    <span className="ml-1 text-xs font-normal text-stone-600 dark:text-zinc-400">
                                                        ({result.race})
                                                    </span>
                                                ) : null}
                                            </th>
                                            <td className="break-words py-1.5 font-mono text-xs text-violet-800 dark:text-violet-200">
                                                {result.answers.join(" / ")}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>
                    );
                })}
            </div>
        </section>
    );
}
