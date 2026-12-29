import React from "react";
import { AlertTriangle, ChevronDown } from "lucide-react";
import {
    BAZAAR_RECIPES,
    BAZAAR_RECIPE_NOTES,
    BAZAAR_SECTION_NOTES,
} from "../../data/bazaarRecipes";
import { isRepeatCraftResult } from "../../data/bazaarRepeatCraft";
import {
    EQUIPMENT,
    WEAPON_RULES,
    HELMET_RULES,
    ARMOR_RULES,
    SHIELD_RULE,
    type EquipRule,
    type EquipmentMeta,
} from "../../data/equipment/equipment";
import {
    bazaarScopeId,
    scopeSlug,
} from "../../data/checklistScopeIds";
import { useChecklistPreferences } from "../ChecklistPreferencesContext";
import { useCheckedProgress, useGuidePreference } from "../ProgressContext";
import { Panel } from "../ui/Panel";
import { PanelProgress } from "../ui/PanelProgress";
import { RepeatCraftBadge } from "../ui/RepeatCraftBadge";
import { RecoveryStatusBadge } from "../ui/RecoveryStatusBadge";
import { getBazaarRecoveryMeta } from "../../data/companionData";
import { getAbilityTeachingLabel } from "../../utils/abilityPresentation";
import { buildEquipmentStatEntries } from "../../utils/equipmentStats";
import { lookupLootSource } from "../../utils/missionDossierLookup";

const DEFAULT_OPEN_BAZAAR_SECTIONS: Record<string, boolean> = {};

const RecipeIngredientSources = React.memo(function RecipeIngredientSources({
    lootList,
}: {
    lootList: readonly string[];
}) {
    const [isOpen, setIsOpen] = React.useState(false);

    if (lootList.length === 0) return null;

    const resolved = isOpen
        ? lootList.map((rawName) => ({
              rawName,
              source: lookupLootSource(rawName),
          }))
        : [];

    const hasMissable = lootList.some(
        (rawName) => lookupLootSource(rawName)?.missable,
    );

    return (
        <details
            className="group mt-2 rounded-md border border-stone-200/90 bg-white/90 open:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:open:border-indigo-700/70"
            onToggle={(event) => setIsOpen(event.currentTarget.open)}
        >
            <summary className="flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-2.5 py-1.5 text-left text-xs font-semibold text-indigo-900 transition-colors hover:bg-stone-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-200 dark:hover:bg-zinc-800/70 [&::-webkit-details-marker]:hidden">
                <span className="flex flex-wrap items-center gap-1.5">
                    <span>Ingredient sources ({lootList.length})</span>
                    {hasMissable ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-rose-400 bg-rose-50 px-1.5 py-px text-[0.62rem] font-semibold uppercase text-rose-900 dark:border-rose-700/70 dark:bg-rose-950/60 dark:text-rose-200">
                            <AlertTriangle
                                aria-hidden="true"
                                className="h-3 w-3 shrink-0"
                            />
                            Missable loot
                        </span>
                    ) : null}
                </span>
                <ChevronDown
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-stone-500 transition-transform group-open:rotate-180 dark:text-zinc-400"
                />
            </summary>
            {isOpen ? (
                <ul className="divide-y divide-stone-200/80 border-t border-stone-200/80 px-2.5 py-1.5 text-[0.72rem] leading-relaxed dark:divide-zinc-800/80 dark:border-zinc-800/80">
                    {resolved.map(({ rawName, source }, index) => (
                        <li
                            key={`${rawName}:${index}`}
                            className="space-y-1 py-2 first:pt-1 last:pb-1"
                        >
                            <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-semibold text-stone-900 dark:text-zinc-50">
                                    {rawName}
                                </span>
                                {source ? (
                                    <span className="rounded-full border border-stone-300 bg-stone-50 px-1.5 py-px text-[0.62rem] font-semibold text-stone-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                                        {source.category}
                                    </span>
                                ) : null}
                                {source?.missable ? (
                                    <span className="inline-flex items-center gap-1 rounded-full border border-rose-400 bg-rose-50 px-1.5 py-px text-[0.62rem] font-semibold uppercase text-rose-900 dark:border-rose-700/70 dark:bg-rose-950/60 dark:text-rose-200">
                                        <AlertTriangle
                                            aria-hidden="true"
                                            className="h-3 w-3 shrink-0"
                                        />
                                        Missable
                                    </span>
                                ) : null}
                            </div>
                            {source ? (
                                <>
                                    <p className="text-[0.7rem] text-stone-700 dark:text-zinc-300">
                                        {source.sourceNotes}
                                    </p>
                                    {source.missionRewards.length > 0 ? (
                                        <div className="text-[0.68rem] text-stone-700 dark:text-zinc-300">
                                            <span className="font-semibold text-stone-800 dark:text-zinc-200">
                                                Mission rewards:{" "}
                                            </span>
                                            <span>
                                                {source.missionRewards
                                                    .slice(0, 6)
                                                    .map(
                                                        (r) =>
                                                            `${r.missionId} — ${r.missionName}`,
                                                    )
                                                    .join(", ")}
                                                {source.missionRewards.length > 6
                                                    ? ` +${source.missionRewards.length - 6} more`
                                                    : ""}
                                            </span>
                                        </div>
                                    ) : null}
                                </>
                            ) : (
                                <p className="text-[0.7rem] text-stone-600 dark:text-zinc-400">
                                    Monster battle drop, Loot Lv. 1–4 steal, tile
                                    pickup, or Law Bonus pool.
                                </p>
                            )}
                        </li>
                    ))}
                </ul>
            ) : null}
        </details>
    );
});


type RuleDetails = {
    jobs?: string;
    requiresPassives?: string;
    hands?: string;
    dualWield?: string;
    incompatible?: string;
    gender?: string;
};

function buildSubtypeLabel(item: EquipmentMeta): string | null {
    const cat = item.category;

    if (cat === "Weapon" && item.weaponType) {
        return `Weapon – ${item.weaponType}`;
    }

    if (cat === "Helmet" && item.helmetType) {
        return `Helmet – ${item.helmetType}`;
    }

    if (cat === "Armor" && item.armorType) {
        return `Armor – ${item.armorType}`;
    }

    if (cat === "Accessory" && item.accessoryType) {
        return `Accessory – ${item.accessoryType}`;
    }

    if (cat === "Shield") {
        return "Shield";
    }

    return null;
}

function buildRuleDetails(item: EquipmentMeta): RuleDetails | null {
    const cat = item.category;
    let rule: EquipRule | undefined;

    if (cat === "Weapon" && item.weaponType) {
        rule = WEAPON_RULES[item.weaponType];
    } else if (cat === "Helmet" && item.helmetType) {
        rule = HELMET_RULES[item.helmetType];
    } else if (cat === "Armor" && item.armorType) {
        rule = ARMOR_RULES[item.armorType];
    } else if (cat === "Shield") {
        rule = SHIELD_RULE;
    }

    if (!rule) {
        return null;
    }

    const details: RuleDetails = {};

    if (rule.allowedJobs && rule.allowedJobs.length > 0) {
        details.jobs = rule.allowedJobs.join(", ");
    } else if (rule.disallowedJobs && rule.disallowedJobs.length > 0) {
        details.jobs = `Everyone except ${rule.disallowedJobs.join(", ")}`;
    }

    if (rule.requiresPassives && rule.requiresPassives.length > 0) {
        details.requiresPassives = rule.requiresPassives.join(", ");
    }

    if (rule.handsRequired) {
        details.hands =
            rule.handsRequired === 1 ? "1 (one-handed)" : "2 (two-handed)";
    }

    if (typeof rule.canDualWield === "boolean") {
        details.dualWield = rule.canDualWield ? "Yes" : "No";
    }

    if (rule.incompatiblePassives && rule.incompatiblePassives.length > 0) {
        details.incompatible = rule.incompatiblePassives.join(", ");
    }

    if (rule.genderRestriction === "femaleOnly") {
        details.gender = "Female only (unless a passive allows)";
    }

    if (
        !details.jobs &&
        !details.requiresPassives &&
        !details.hands &&
        !details.dualWield &&
        !details.incompatible &&
        !details.gender
    ) {
        return null;
    }

    return details;
}

const EQUIPMENT_BY_NAME: Record<string, EquipmentMeta> = (() => {
    const map: Record<string, EquipmentMeta> = {};
    for (const item of Object.values(EQUIPMENT)) {
        if (item.name) {
            map[item.name.toLowerCase()] = item;
        }
    }
    return map;
})();

function getBazaarScopeId(result: string): string {
    return bazaarScopeId(EQUIPMENT_BY_NAME[result.toLowerCase()]);
}

interface BazaarRecipeWithSearch {
    id: string;
    section: string;
    rank: string;
    result: string;
    loot: string[];
    searchBlob: string;
    equipment: EquipmentMeta | null;
    repeatCraft: boolean;
}

interface BazaarSection {
    section: string;
    recipes: BazaarRecipeWithSearch[];
}

export function BazaarRecipesPanel() {
    const { checked } = useCheckedProgress();
    const { isChecklistEnabled, isScopeEnabled } = useChecklistPreferences();
    const trackingEnabled = isChecklistEnabled("bazaar");
    const trackedRecipes = React.useMemo(
        () =>
            BAZAAR_RECIPES.filter((recipe) =>
                isScopeEnabled("bazaar", getBazaarScopeId(recipe.result)),
            ),
        [isScopeEnabled],
    );
    const completedRecipes = React.useMemo(
        () =>
            trackedRecipes.filter((recipe) => checked[`bazaar:${recipe.id}`])
                .length,
        [checked, trackedRecipes],
    );

    return (
        <Panel
            title="Bazaar Recipes"
            subtitle="Use loot to unlock shop stock, then buy or re-craft extra copies."
            tone="lime"
            preferenceKey="collection.bazaar"
            headerAddon={
                trackingEnabled && trackedRecipes.length > 0 ? (
                    <PanelProgress
                        completed={completedRecipes}
                        label="Recipes"
                        tone="cyan"
                        total={trackedRecipes.length}
                    />
                ) : undefined
            }
        >
            <BazaarPanel />
        </Panel>
    );
}

export default function BazaarPanel() {
    const { checked, setCheck } = useCheckedProgress();
    const { isChecklistEnabled, isScopeEnabled } = useChecklistPreferences();
    const trackingEnabled = isChecklistEnabled("bazaar");
    const [query, setQuery] = useGuidePreference(
        "filters.bazaar.query",
        "",
    );
    const searchId = React.useId();

    const sections = React.useMemo<BazaarSection[]>(() => {
        const withSearch: BazaarRecipeWithSearch[] = BAZAAR_RECIPES.map(
            (r) => {
                const parts: string[] = [];
                parts.push(r.section);
                parts.push(r.rank);
                parts.push(r.result);
                parts.push(r.loot.join(" "));
                const repeatCraft = isRepeatCraftResult(r.result);
                if (repeatCraft) parts.push("repeat craft multi craft one stock");

                const searchBlob = parts.join(" ").toLowerCase();
                const equipment =
                    EQUIPMENT_BY_NAME[r.result.toLowerCase()] ?? null;

                return {
                    ...r,
                    searchBlob,
                    equipment,
                    repeatCraft,
                };
            },
        );

        const bySection = new Map<string, BazaarRecipeWithSearch[]>();
        for (const r of withSearch) {
            const list = bySection.get(r.section);
            if (list) {
                list.push(r);
            } else {
                bySection.set(r.section, [r]);
            }
        }

        const result: BazaarSection[] = Array.from(bySection.entries())
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([section, recipes]) => ({
                section,
                recipes: recipes.sort((a, b) => {
                    const rankCmp = a.rank.localeCompare(b.rank);
                    if (rankCmp !== 0) return rankCmp;
                    return a.result.localeCompare(b.result);
                }),
            }));

        return result;
    }, []);

    const filteredSections = React.useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return sections;

        return sections
            .map((section) => ({
                section: section.section,
                recipes: section.recipes.filter((r) =>
                    r.searchBlob.includes(q),
                ),
            }))
            .filter((section) => section.recipes.length > 0);
    }, [query, sections]);
    const searching = query.trim().length > 0;

    const [openSections, setOpenSections] = useGuidePreference<
        Record<string, boolean>
    >(
        "disclosure.bazaar.sections",
        DEFAULT_OPEN_BAZAAR_SECTIONS,
    );
    const [openRecipes, setOpenRecipes] = useGuidePreference<
        Record<string, boolean>
    >("disclosure.bazaar.recipes", {});

    const toggleSection = (sectionName: string) => {
        setOpenSections((prev) => {
            const current = prev[sectionName] ?? false; // default closed
            return {
                ...prev,
                [sectionName]: !current, // flip closed/open
            };
        });
    };

    const toggleRecipe = (recipeId: string) => {
        setOpenRecipes((current) => ({
            ...current,
            [recipeId]: !current[recipeId],
        }));
    };

    return (
        <div className="space-y-4 text-stone-900 dark:text-zinc-100">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-2xl text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
                    See which loot unlocks shop equipment. A Repeat craft label
                    means the recipe stocks one copy; submit it again after a
                    purchase to stock another.
                </p>

                <div className="flex items-center gap-2">
                    <label htmlFor={searchId} className="sr-only">
                        Search bazaar recipes
                    </label>
                    <input
                        id={searchId}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by result, loot, section, or rank…"
                        className="min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 placeholder:text-stone-500 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/70 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-100 dark:placeholder:text-zinc-400 sm:w-80 sm:text-sm"
                    />
                </div>
            </div>

            {filteredSections.length === 0 ? (
                <p className="text-[0.8rem] text-stone-600 dark:text-zinc-400">
                    No bazaar recipes match your search.
                </p>
            ) : (
                <div className="space-y-3 lg:max-h-[70vh] lg:overflow-y-auto lg:pr-2">
                    {filteredSections.map((section) => {
                        const isOpen =
                            searching || openSections[section.section] === true;
                        const sectionNote =
                            BAZAAR_SECTION_NOTES[section.section];
                        const sectionContentId = `bazaar-section-${scopeSlug(section.section)}`;
                        const trackedSectionRecipes = section.recipes.filter(
                            (recipe) =>
                                isScopeEnabled(
                                    "bazaar",
                                    getBazaarScopeId(recipe.result),
                                ),
                        );
                        const completedSectionRecipes =
                            trackedSectionRecipes.filter(
                                (recipe) => checked[`bazaar:${recipe.id}`],
                            ).length;

                        return (
                            <section
                                key={section.section}
                                className="overflow-hidden rounded-lg border border-stone-200 bg-[#fffdf8] dark:border-zinc-800/80 dark:bg-[#141824]/85"
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        toggleSection(section.section)
                                    }
                                    aria-controls={
                                        isOpen ? sectionContentId : undefined
                                    }
                                    aria-expanded={isOpen}
                                    className="flex min-h-11 w-full items-center justify-between bg-[#f6f1e7] px-3 py-2.5 text-left transition-colors hover:bg-stone-200/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600 dark:bg-[#161b28] dark:hover:bg-zinc-800/70 dark:focus-visible:ring-lime-300 sm:px-4 sm:py-3"
                                >
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                                                {section.section}
                                            </h3>
                                            {sectionNote ? (
                                                <span className="inline-flex items-center gap-1 rounded-full border border-rose-300 bg-rose-100 px-2 py-px text-[0.62rem] font-semibold uppercase text-rose-800 dark:border-rose-700/70 dark:bg-rose-950/60 dark:text-rose-200">
                                                    <AlertTriangle
                                                        aria-hidden="true"
                                                        className="h-3 w-3 shrink-0"
                                                    />
                                                    Note
                                                </span>
                                            ) : null}
                                        </div>
                                        <p className="text-[0.75rem] text-stone-600 dark:text-zinc-400">
                                            {section.recipes.length} recipe
                                            {section.recipes.length === 1
                                                ? ""
                                                : "s"}
                                            {trackingEnabled &&
                                            trackedSectionRecipes.length > 0
                                                ? ` | ${completedSectionRecipes}/${trackedSectionRecipes.length} complete`
                                                : ""}
                                        </p>
                                    </div>
                                    <span className="text-[0.7rem] font-semibold uppercase text-emerald-800 dark:text-emerald-300">
                                        {isOpen ? "Hide" : "Show"}
                                    </span>
                                </button>

                                {isOpen && (
                                    <div
                                        id={sectionContentId}
                                        className="border-t border-stone-200 bg-white px-3 py-2.5 text-sm dark:border-zinc-800/70 dark:bg-[#0e111a]/60 sm:px-4 sm:py-3"
                                    >
                                        {sectionNote ? (
                                            <p className="mb-3 rounded-md border border-amber-300 bg-amber-50/90 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-100">
                                                {sectionNote}
                                            </p>
                                        ) : null}
                                        <ul className="space-y-2.5">
                                            {section.recipes.map((recipe) => {
                                                const equip = recipe.equipment;
                                                const recipeNote =
                                                    BAZAAR_RECIPE_NOTES[
                                                        recipe.id
                                                    ];
                                                const recipeKey = `bazaar:${recipe.id}`;
                                                const recipeTrackingEnabled =
                                                    isScopeEnabled(
                                                        "bazaar",
                                                        getBazaarScopeId(
                                                            recipe.result,
                                                        ),
                                                    );
                                                const recipeComplete =
                                                    !!checked[recipeKey];
                                                const isRecipeOpen =
                                                    openRecipes[recipe.id] ===
                                                    true;
                                                const subtypeLabel =
                                                    equip &&
                                                    buildSubtypeLabel(equip);
                                                const ruleDetails =
                                                    equip &&
                                                    buildRuleDetails(equip);
                                                const statEntries =
                                                    equip &&
                                                    buildEquipmentStatEntries(
                                                        equip,
                                                    );
                                                const hasStats =
                                                    !!statEntries &&
                                                    statEntries.length > 0;
                                                const halfDamage =
                                                    equip?.["half-damage"];
                                                const hasEffects =
                                                    !!equip &&
                                                    ((equip.immunity &&
                                                        equip.immunity.length >
                                                            0) ||
                                                        (equip.absorb &&
                                                            equip.absorb
                                                                .length > 0) ||
                                                        (halfDamage &&
                                                            halfDamage.length >
                                                                0) ||
                                                        (equip.weak &&
                                                            equip.weak.length >
                                                                0) ||
                                                        (equip.element &&
                                                            equip.element
                                                                .length > 0) ||
                                                        (equip.status &&
                                                            equip.status
                                                                .length > 0) ||
                                                        !!equip.gender ||
                                                        !!equip.additionalEffect);
                                                const hasRules =
                                                    !!ruleDetails &&
                                                    (ruleDetails.jobs ||
                                                        ruleDetails.requiresPassives ||
                                                        ruleDetails.hands ||
                                                        ruleDetails.dualWield ||
                                                        ruleDetails.incompatible ||
                                                        ruleDetails.gender);
                                                const hasTeaches =
                                                    !!equip &&
                                                    !!equip.teaches &&
                                                    Object.keys(equip.teaches)
                                                        .length > 0;

                                                const ruleEntries: {
                                                    label: string;
                                                    value: string;
                                                }[] = [];

                                                if (ruleDetails?.jobs) {
                                                    ruleEntries.push({
                                                        label: "Jobs",
                                                        value: ruleDetails.jobs,
                                                    });
                                                }
                                                if (ruleDetails?.hands) {
                                                    ruleEntries.push({
                                                        label: "Hands",
                                                        value: ruleDetails.hands,
                                                    });
                                                }
                                                if (ruleDetails?.dualWield) {
                                                    ruleEntries.push({
                                                        label: "Dual-wield",
                                                        value: ruleDetails.dualWield,
                                                    });
                                                }
                                                if (
                                                    ruleDetails?.requiresPassives
                                                ) {
                                                    ruleEntries.push({
                                                        label: "Also via passive",
                                                        value: ruleDetails.requiresPassives,
                                                    });
                                                }
                                                if (ruleDetails?.incompatible) {
                                                    ruleEntries.push({
                                                        label: "Incompatible",
                                                        value: ruleDetails.incompatible,
                                                    });
                                                }
                                                if (ruleDetails?.gender) {
                                                    ruleEntries.push({
                                                        label: "Gender",
                                                        value: ruleDetails.gender,
                                                    });
                                                }

                                                const hasAnyModules =
                                                    equip &&
                                                    (subtypeLabel ||
                                                        equip.bazaar_category ||
                                                        typeof equip.price ===
                                                            "number" ||
                                                        hasStats ||
                                                        hasEffects ||
                                                        hasRules ||
                                                        hasTeaches);

                                                const modules: {
                                                    key: string;
                                                    content: JSX.Element;
                                                }[] = [];

                                                if (
                                                    equip &&
                                                    (subtypeLabel ||
                                                        equip.bazaar_category ||
                                                        typeof equip.price ===
                                                            "number")
                                                ) {
                                                    modules.push({
                                                        key: "basics",
                                                        content: (
                                                            <>
                                                                <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                                                                    BASICS
                                                                </h4>
                                                                <dl className="space-y-1 text-[0.7rem] text-stone-800 dark:text-zinc-200 sm:text-xs">
                                                                    {subtypeLabel && (
                                                                        <div className="flex justify-between gap-2">
                                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                                Category
                                                                            </dt>
                                                                            <dd className="text-right font-medium">
                                                                                {
                                                                                    subtypeLabel
                                                                                }
                                                                            </dd>
                                                                        </div>
                                                                    )}
                                                                    {equip.bazaar_category && (
                                                                        <div className="flex justify-between gap-2">
                                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                                Bazaar
                                                                            </dt>
                                                                            <dd className="text-right font-medium">
                                                                                {
                                                                                    equip.bazaar_category
                                                                                }
                                                                            </dd>
                                                                        </div>
                                                                    )}
                                                                    {typeof equip.price ===
                                                                        "number" && (
                                                                        <div className="flex justify-between gap-2">
                                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                                Purchase
                                                                            </dt>
                                                                            <dd className="text-right font-medium">
                                                                                {equip.price.toLocaleString()}{" "}
                                                                                gil
                                                                            </dd>
                                                                        </div>
                                                                    )}
                                                                </dl>
                                                            </>
                                                        ),
                                                    });
                                                }

                                                if (equip && hasStats) {
                                                    modules.push({
                                                        key: "stats",
                                                        content: (
                                                            <>
                                                                <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                                                                    STATS
                                                                </h4>
                                                                <dl className="space-y-1 text-[0.7rem] text-stone-800 dark:text-zinc-200 sm:text-xs">
                                                                    {statEntries!.map(
                                                                        (
                                                                            entry,
                                                                        ) => (
                                                                            <div
                                                                                key={
                                                                                    entry.label
                                                                                }
                                                                                className="flex justify-between gap-2"
                                                                            >
                                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                                    {
                                                                                        entry.label
                                                                                    }
                                                                                </dt>
                                                                                <dd
                                                                                    className={
                                                                                        entry.isNegative
                                                                                            ? "text-right font-semibold text-rose-700 dark:text-rose-300"
                                                                                            : "text-right font-medium text-stone-900 dark:text-zinc-100"
                                                                                    }
                                                                                >
                                                                                    {
                                                                                        entry.value
                                                                                    }
                                                                                </dd>
                                                                            </div>
                                                                        ),
                                                                    )}
                                                                </dl>
                                                            </>
                                                        ),
                                                    });
                                                }

                                                if (equip && hasEffects) {
                                                    modules.push({
                                                        key: "effects",
                                                        content: (
                                                            <>
                                                                <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                                                                    EFFECTS
                                                                </h4>
                                                                <dl className="space-y-1 text-[0.7rem] text-stone-800 dark:text-zinc-200 sm:text-xs">
                                                                    {equip.immunity &&
                                                                        equip
                                                                            .immunity
                                                                            .length >
                                                                            0 && (
                                                                            <div className="flex justify-between gap-2">
                                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                                    Immune
                                                                                </dt>
                                                                                <dd className="text-right font-medium">
                                                                                    {equip.immunity.join(
                                                                                        ", ",
                                                                                    )}
                                                                                </dd>
                                                                            </div>
                                                                        )}
                                                                    {equip.absorb &&
                                                                        equip
                                                                            .absorb
                                                                            .length >
                                                                            0 && (
                                                                            <div className="flex justify-between gap-2">
                                                                                <dt className="text-emerald-800 dark:text-emerald-300">
                                                                                    Absorb
                                                                                </dt>
                                                                                <dd className="text-right font-medium">
                                                                                    {equip.absorb.join(
                                                                                        ", ",
                                                                                    )}
                                                                                </dd>
                                                                            </div>
                                                                        )}
                                                                    {halfDamage &&
                                                                        halfDamage.length >
                                                                            0 && (
                                                                            <div className="flex justify-between gap-2">
                                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                                    Half
                                                                                </dt>
                                                                                <dd className="text-right font-medium">
                                                                                    {halfDamage.join(
                                                                                        ", ",
                                                                                    )}
                                                                                </dd>
                                                                            </div>
                                                                        )}
                                                                    {equip.weak &&
                                                                        equip
                                                                            .weak
                                                                            .length >
                                                                            0 && (
                                                                            <div className="flex justify-between gap-2">
                                                                                <dt className="text-rose-800 dark:text-rose-300">
                                                                                    Weak
                                                                                </dt>
                                                                                <dd className="text-right font-medium">
                                                                                    {equip.weak.join(
                                                                                        ", ",
                                                                                    )}
                                                                                </dd>
                                                                            </div>
                                                                        )}
                                                                    {equip.element &&
                                                                        equip
                                                                            .element
                                                                            .length >
                                                                            0 && (
                                                                            <div className="flex justify-between gap-2">
                                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                                    Element
                                                                                </dt>
                                                                                <dd className="text-right font-medium">
                                                                                    {equip.element.join(
                                                                                        ", ",
                                                                                    )}
                                                                                </dd>
                                                                            </div>
                                                                        )}
                                                                    {equip.status &&
                                                                        equip
                                                                            .status
                                                                            .length >
                                                                            0 && (
                                                                            <div className="flex justify-between gap-2">
                                                                                <dt className="text-indigo-800 dark:text-indigo-300">
                                                                                    Status
                                                                                </dt>
                                                                                <dd className="text-right font-medium">
                                                                                    {equip.status.join(
                                                                                        ", ",
                                                                                    )}
                                                                                </dd>
                                                                            </div>
                                                                        )}
                                                                    {equip.gender && (
                                                                        <div className="flex justify-between gap-2">
                                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                                Gender
                                                                            </dt>
                                                                            <dd className="text-right font-medium">
                                                                                {
                                                                                    equip.gender
                                                                                }
                                                                            </dd>
                                                                        </div>
                                                                    )}
                                                                    {equip.additionalEffect && (
                                                                        <div className="flex justify-between gap-2">
                                                                            <dt className="text-amber-800 dark:text-amber-300">
                                                                                Other
                                                                            </dt>
                                                                            <dd className="text-right font-medium">
                                                                                {
                                                                                    equip.additionalEffect
                                                                                }
                                                                            </dd>
                                                                        </div>
                                                                    )}
                                                                </dl>
                                                            </>
                                                        ),
                                                    });
                                                }

                                                if (
                                                    equip &&
                                                    hasRules &&
                                                    ruleEntries.length > 0
                                                ) {
                                                    const useTwoColsRules =
                                                        ruleEntries.length > 3;
                                                    const dlRulesClass =
                                                        useTwoColsRules
                                                            ? "grid grid-cols-2 gap-x-4 gap-y-1"
                                                            : "space-y-1";

                                                    modules.push({
                                                        key: "rules",
                                                        content: (
                                                            <>
                                                                <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                                                                    RULES
                                                                </h4>
                                                                <dl
                                                                    className={
                                                                        dlRulesClass
                                                                    }
                                                                >
                                                                    {ruleEntries.map(
                                                                        (
                                                                            entry,
                                                                        ) => (
                                                                            <div
                                                                                key={
                                                                                    entry.label
                                                                                }
                                                                                className="flex justify-between gap-2 text-[0.7rem] text-stone-800 dark:text-zinc-200 sm:text-xs"
                                                                            >
                                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                                    {
                                                                                        entry.label
                                                                                    }
                                                                                </dt>
                                                                                <dd className="text-right font-medium">
                                                                                    {
                                                                                        entry.value
                                                                                    }
                                                                                </dd>
                                                                            </div>
                                                                        ),
                                                                    )}
                                                                </dl>
                                                            </>
                                                        ),
                                                    });
                                                }

                                                if (equip && hasTeaches) {
                                                    modules.push({
                                                        key: "teaches",
                                                        content: (
                                                            <>
                                                                <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 dark:text-zinc-400 sm:text-xs">
                                                                    TEACHES
                                                                </h4>
                                                                <div className="mt-0.5 text-[0.7rem] text-stone-700 dark:text-zinc-300 sm:text-xs">
                                                                    <ul className="list-inside list-disc space-y-0.5">
                                                                        {Object.entries(
                                                                            equip.teaches ??
                                                                                {},
                                                                        ).map(
                                                                            ([
                                                                                job,
                                                                                ids,
                                                                            ]) => {
                                                                                const display =
                                                                                    ids
                                                                                        .map(
                                                                                            (
                                                                                                id,
                                                                                            ) =>
                                                                                                getAbilityTeachingLabel(
                                                                                                    job,
                                                                                                    id,
                                                                                                ),
                                                                                        )
                                                                                        .join(
                                                                                            ", ",
                                                                                        );

                                                                                return (
                                                                                    <li
                                                                                        key={
                                                                                            job
                                                                                        }
                                                                                    >
                                                                                        <span className="font-semibold text-stone-900 dark:text-zinc-100">
                                                                                            {
                                                                                                job
                                                                                            }
                                                                                            :
                                                                                        </span>{" "}
                                                                                        {
                                                                                            display
                                                                                        }
                                                                                    </li>
                                                                                );
                                                                            },
                                                                        )}
                                                                    </ul>
                                                                </div>
                                                            </>
                                                        ),
                                                    });
                                                }

                                                const gridClass =
                                                    modules.length <= 1
                                                        ? "mt-2 grid grid-cols-1 gap-2.5 sm:gap-3"
                                                        : "mt-2 grid grid-cols-1 gap-2.5 md:grid-cols-2 sm:gap-3";

                                                return (
                                                    <li
                                                        key={recipe.id}
                                                        className="border-b border-stone-200 last:border-b-0 dark:border-zinc-800/70"
                                                    >
                                                        <div
                                                            className={`grid items-stretch ${
                                                                recipeTrackingEnabled
                                                                    ? "grid-cols-[minmax(0,1fr)_auto]"
                                                                    : "grid-cols-1"
                                                            }`}
                                                        >
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    toggleRecipe(
                                                                        recipe.id,
                                                                    )
                                                                }
                                                                aria-controls={
                                                                    isRecipeOpen
                                                                        ? `bazaar-recipe-${recipe.id}`
                                                                        : undefined
                                                                }
                                                                aria-expanded={
                                                                    isRecipeOpen
                                                                }
                                                                className="flex min-h-14 min-w-0 items-center justify-between gap-3 px-2 py-2.5 text-left transition-colors hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600 dark:hover:bg-zinc-900/50 dark:focus-visible:ring-lime-300"
                                                            >
                                                                <span className="min-w-0">
                                                                    <span className="flex min-w-0 flex-wrap items-center gap-1.5">
                                                                        <span className="font-semibold text-stone-900 dark:text-zinc-50">
                                                                            {
                                                                                recipe.result
                                                                            }
                                                                        </span>
                                                                        <span className="inline-flex items-center rounded-full border border-emerald-400 bg-emerald-50 px-1.5 py-px text-[0.65rem] font-semibold uppercase text-emerald-800 dark:border-emerald-500/70 dark:bg-emerald-100/10 dark:text-emerald-300">
                                                                            {
                                                                                recipe.rank
                                                                            }
                                                                        </span>
                                                                        {recipe.repeatCraft ? (
                                                                            <RepeatCraftBadge />
                                                                        ) : null}
                                                                        {(() => {
                                                                            const recovery =
                                                                                getBazaarRecoveryMeta(
                                                                                    recipe.id,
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
                                                                    </span>
                                                                    {subtypeLabel ? (
                                                                        <span className="mt-1 block text-[0.7rem] text-stone-600 dark:text-zinc-400">
                                                                            {
                                                                                subtypeLabel
                                                                            }
                                                                        </span>
                                                                    ) : null}
                                                                </span>
                                                                <ChevronDown
                                                                    aria-hidden="true"
                                                                    className={`h-4 w-4 shrink-0 text-stone-500 transition-transform dark:text-zinc-400 ${
                                                                        isRecipeOpen
                                                                            ? "rotate-180"
                                                                            : ""
                                                                    }`}
                                                                />
                                                            </button>
                                                            {recipeTrackingEnabled ? (
                                                                <label className="flex min-h-14 shrink-0 cursor-pointer items-center gap-2 border-l border-stone-200 px-3 text-xs font-semibold text-stone-700 hover:bg-stone-100 focus-within:ring-2 focus-within:ring-inset focus-within:ring-emerald-600 dark:border-zinc-800/70 dark:text-zinc-300 dark:hover:bg-zinc-900/70 dark:focus-within:ring-lime-300">
                                                                    <input
                                                                        type="checkbox"
                                                                        aria-label={`Mark ${recipe.result} crafted`}
                                                                        checked={
                                                                            recipeComplete
                                                                        }
                                                                        onChange={(
                                                                            event,
                                                                        ) =>
                                                                            setCheck(
                                                                                recipeKey,
                                                                                event
                                                                                    .target
                                                                                    .checked,
                                                                            )
                                                                        }
                                                                        className="h-5 w-5 rounded border-stone-400 accent-emerald-600 focus:ring-emerald-500 dark:border-zinc-500 dark:accent-lime-400"
                                                                    />
                                                                    <span className="hidden sm:inline">
                                                                        Crafted
                                                                    </span>
                                                                </label>
                                                            ) : null}
                                                        </div>
                                                        {isRecipeOpen ? (
                                                            <div
                                                                id={`bazaar-recipe-${recipe.id}`}
                                                                className="border-t border-stone-200 bg-[#fcfaf5]/70 px-2.5 pb-3 pt-2.5 dark:border-zinc-800/70 dark:bg-[#0e111a]/75"
                                                            >
                                                                {recipeNote ? (
                                                                    <p className="mb-2 rounded border border-amber-300 bg-amber-50/90 px-2.5 py-1.5 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-100">
                                                                        {
                                                                            recipeNote
                                                                        }
                                                                    </p>
                                                                ) : null}

                                                                <div className="mt-1 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 text-[0.75rem]">
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Loot
                                                                        required
                                                                    </span>
                                                                    <ul className="space-y-0.5 font-medium text-stone-900 dark:text-zinc-200">
                                                                        {recipe.loot.map(
                                                                            (
                                                                                loot,
                                                                            ) => (
                                                                                <li
                                                                                    key={
                                                                                        loot
                                                                                    }
                                                                                >
                                                                                    {
                                                                                        loot
                                                                                    }
                                                                                </li>
                                                                            ),
                                                                        )}
                                                                    </ul>
                                                                </div>

                                                                <RecipeIngredientSources
                                                                    lootList={
                                                                        recipe.loot
                                                                    }
                                                                />

                                                                {equip && (
                                                                    <>
                                                                        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                                                            {equip.description && (
                                                                                <p className="text-[0.8rem] italic text-stone-700 dark:text-zinc-200">
                                                                                    {
                                                                                        equip.description
                                                                                    }
                                                                                </p>
                                                                            )}
                                                                            {subtypeLabel && (
                                                                                <div className="text-[0.75rem] text-stone-600 dark:text-zinc-400 sm:text-right">
                                                                                    {
                                                                                        subtypeLabel
                                                                                    }
                                                                                </div>
                                                                            )}
                                                                        </div>

                                                                        {equip.notes ? (
                                                                            <p className="mt-1.5 rounded border border-amber-200 bg-amber-50/70 px-2.5 py-1.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-100">
                                                                                {
                                                                                    equip.notes
                                                                                }
                                                                            </p>
                                                                        ) : null}

                                                                        {hasAnyModules &&
                                                                            modules.length >
                                                                                0 && (
                                                                                <div
                                                                                    className={
                                                                                        gridClass
                                                                                    }
                                                                                >
                                                                                    {modules.map(
                                                                                        (
                                                                                            module,
                                                                                            index,
                                                                                        ) => {
                                                                                            const isLast =
                                                                                                index ===
                                                                                                modules.length -
                                                                                                    1;
                                                                                            const shouldSpan =
                                                                                                modules.length >
                                                                                                    1 &&
                                                                                                modules.length %
                                                                                                    2 ===
                                                                                                    1 &&
                                                                                                isLast;

                                                                                            const sectionClass =
                                                                                                "border-t border-stone-200 px-1 py-2.5 dark:border-zinc-800/80 sm:py-3" +
                                                                                                (shouldSpan
                                                                                                    ? " md:col-span-2"
                                                                                                    : "");

                                                                                            return (
                                                                                                <section
                                                                                                    key={
                                                                                                        module.key
                                                                                                    }
                                                                                                    className={
                                                                                                        sectionClass
                                                                                                    }
                                                                                                >
                                                                                                    {
                                                                                                        module.content
                                                                                                    }
                                                                                                </section>
                                                                                            );
                                                                                        },
                                                                                    )}
                                                                                </div>
                                                                            )}
                                                                    </>
                                                                )}
                                                            </div>
                                                        ) : null}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                )}
                            </section>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
