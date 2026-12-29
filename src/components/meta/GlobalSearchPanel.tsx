// src/components/meta/GlobalSearchPanel.tsx
import React from "react";
import {
    AlertTriangle,
    ChevronDown,
    ChevronUp,
    Eye,
    EyeOff,
    Search,
    Shield,
    X,
} from "lucide-react";
import type { GlobalRetroAchievement, Mission } from "../../types/ffta2";
import { ALL_MISSIONS } from "../../data/missions/allMissions";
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
    ABILITIES,
    ABILITY_SETS,
    type AbilityMeta,
    type AbilitySetMeta,
} from "../../data/abilities/abilities";
import {
    GLOBAL_RETRO_ACHIEVEMENTS,
    RETRO_ACHIEVEMENTS_BY_MISSION_ID,
} from "../../data/retroAchievements";
import {
    BAZAAR_RECIPES,
    BAZAAR_RECIPE_NOTES,
    BAZAAR_SECTION_NOTES,
} from "../../data/bazaarRecipes";
import { isRepeatCraftResult } from "../../data/bazaarRepeatCraft";
import { CONSUMABLES, type ConsumableItem } from "../../data/consumables";
import { LOOT_CATALOG, type LootSourceEntry } from "../../data/lootCatalog";
import { resolveEnemyLoadout } from "../../utils/resolveAbilities";
import { resolveEnemyEquipment } from "../../utils/resolveEquipment";
import { useCheckedProgress, useGuidePreference } from "../ProgressContext";
import {
    ENEMIES,
    getEnemyMetaForJob,
    type EnemyMeta,
} from "../../data/bestiary/bestiary";
import { getMissionPhaseSummary } from "../../utils/missionPhases";
import {
    getMissionSearchScore,
    type MissionSearchResult,
} from "../../utils/missionSearch";
import { useChecklistPreferences } from "../ChecklistPreferencesContext";
import { RepeatCraftBadge } from "../ui/RepeatCraftBadge";
import {
    globalRetroScopeId,
    missionScopeId,
    scopeSlug,
} from "../../data/checklistScopeIds";
import { buildEquipmentStatEntries } from "../../utils/equipmentStats";
import {
    getClanTalentChangeEntries,
    splitRewardEntries,
} from "../../utils/rewardPresentation";
import { getAbilityTeachingLabel } from "../../utils/abilityPresentation";
import { getAbilityJobReferences } from "../../data/jobReferenceDetails";
import {
    BLUE_MAGICK_REFERENCE,
    getBlueMagickReference,
} from "../../data/blueMagickReference";
import { getBestiaryFamily } from "../../data/referenceEncyclopedia";
import {
    CLAN_TRIALS,
    getClanRankForTrialTitle,
} from "../../data/meta/clanTrials";

type TabKey =
    | "missions"
    | "clan"
    | "equipment"
    | "abilities"
    | "bestiary"
    | "bazaar"
    | "items"
    | "retros";

type AppViewTarget =
    | "guide"
    | "missions"
    | "codex"
    | "clan"
    | "collection"
    | "abilities"
    | "challenges";

const GLOBAL_SEARCH_TABS: readonly TabKey[] = [
    "missions",
    "clan",
    "equipment",
    "abilities",
    "bestiary",
    "bazaar",
    "items",
    "retros",
];

const GLOBAL_SEARCH_RESULT_LIMIT = 50;

const FINALE_SPOILER_ENEMY_IDS: Readonly<Record<string, true>> = {
    neukhia: true,
    "neukhia-pod": true,
    "neukhia-wisp": true,
};

const FINALE_SPOILER_RETRO_IDS: Readonly<Record<string, true>> = {
    "ra-my-judge": true,
    "ra-the-end": true,
    "ra-all-or-nothing": true,
};

const FINALE_SPOILER_PREP: Readonly<Record<string, readonly string[]>> = {
    "EX-01": [
        "Missable challenge cutoff: open the single battlefield treasure chest and uphold Forbidden: Buffs before defeating the primary target.",
        "Equip high-mobility footwear such as Ninja Tabi so your frontline can chase a fast-moving target.",
        "Build around direct damage and direct HP healing; do not rely on stat or status buffs because the Law forbids them.",
    ],
    "EX-02": [
        "Missable challenge cutoff: destroy both auxiliary boss targets before defeating the central core.",
        "Unequip every Reaction ability before entering so automatic counters never violate the Law.",
        "Bring mobile units that can split across zones and steady healing for continuous chip damage.",
    ],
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

interface EquipmentWithBlob {
    item: EquipmentMeta;
    blob: string;
}

interface AbilityWithBlob {
    set: AbilitySetMeta;
    ability: AbilityMeta;
    blob: string;
}

interface RetroEntry {
    id: string;
    key: string;
    ach: {
        id: string;
        name: string;
        description: string;
        missable?: boolean;
        category?: string;
    };
    blob: string;
}

type BazaarRecipe = (typeof BAZAAR_RECIPES)[number];

interface BazaarRecipeWithBlob {
    recipe: BazaarRecipe;
    blob: string;
}

interface BazaarSection {
    section: string;
    recipes: BazaarRecipeWithBlob[];
}

interface ClanTrialWithBlob {
    trial: (typeof CLAN_TRIALS)[number];
    blob: string;
}

interface BestiaryBlueMagickLink {
    abilityId: string;
    name: string;
    description: string[];
    note: string | null;
}

interface BestiaryWithBlob {
    enemy: EnemyMeta;
    family: string;
    blueMagickSpells: BestiaryBlueMagickLink[];
    blob: string;
}

interface ConsumableWithBlob {
    kind: "consumable";
    key: string;
    item: ConsumableItem;
    blob: string;
}

interface LootWithBlob {
    kind: "loot";
    key: string;
    entry: LootSourceEntry;
    blob: string;
}

type SearchableItemEntry = ConsumableWithBlob | LootWithBlob;

function formatAbilityDescription(
    description?: string | string[] | null,
): string | null {
    if (!description) return null;
    if (Array.isArray(description)) {
        const joined = description.filter(Boolean).join(" ").trim();
        return joined.length > 0 ? joined : null;
    }
    const trimmed = description.trim();
    return trimmed.length > 0 ? trimmed : null;
}

function buildBlueMagickByMonster(): Map<string, BestiaryBlueMagickLink[]> {
    const byMonster = new Map<string, BestiaryBlueMagickLink[]>();

    for (const [abilityId, ref] of Object.entries(BLUE_MAGICK_REFERENCE)) {
        const ability =
            ABILITIES[abilityId] ??
            (abilityId === "cornered" ? ABILITIES["limit-glove"] : undefined);
        const link: BestiaryBlueMagickLink = {
            abilityId: ability?.id ?? abilityId,
            name: ability?.name ?? abilityId,
            description: ability?.description ?? [],
            note: ref.note,
        };

        for (const source of ref.sources) {
            const key = source.trim().toLowerCase();
            if (!key) continue;
            const list = byMonster.get(key) ?? [];
            if (!list.some((item) => item.abilityId === link.abilityId)) {
                list.push(link);
            }
            byMonster.set(key, list);
        }
    }

    for (const list of byMonster.values()) {
        list.sort((left, right) => left.name.localeCompare(right.name));
    }

    return byMonster;
}

function bestiaryBlob(
    enemy: EnemyMeta,
    family: string,
    blueMagickSpells: BestiaryBlueMagickLink[],
): string {
    const parts: string[] = [enemy.id, enemy.job, family];

    if (enemy.description) parts.push(enemy.description);
    if (enemy.weak?.length) {
        parts.push("weak", "weakness", ...enemy.weak);
    }
    if (enemy.absorb?.length) {
        parts.push("absorb", "absorbs", ...enemy.absorb);
    }
    if (enemy.immune?.length) {
        parts.push("immune", "immunity", ...enemy.immune);
    }
    if (enemy.half?.length) {
        parts.push("half", "halves", "resist", "resists", ...enemy.half);
    }
    if (blueMagickSpells.length > 0) {
        parts.push("blue magic", "blue magick");
        for (const spell of blueMagickSpells) {
            parts.push(spell.name, spell.abilityId, ...spell.description);
            if (spell.note) parts.push(spell.note);
        }
    }

    return parts.join(" ").toLowerCase();
}

function matchesSearchTerms(blob: string, query: string): boolean {
    return query.split(/\s+/).every((term) => blob.includes(term));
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

function equipmentBlob(e: EquipmentMeta): string {
    const parts: string[] = [e.name];

    if (e.category) parts.push(e.category);
    if (e.weaponType) parts.push(e.weaponType);
    if (e.armorType) parts.push(e.armorType);
    if (e.helmetType) parts.push(e.helmetType);
    if (e.accessoryType) parts.push(e.accessoryType);
    if (e.bazaar_category) parts.push(e.bazaar_category);
    if (e.price != null) parts.push(`${e.price} gil`);
    if (e.description) parts.push(e.description);
    if (e.notes) parts.push(e.notes);

    for (const stat of buildEquipmentStatEntries(e)) {
        parts.push(`${stat.label} ${stat.value}`);
    }

    if (e.immunity) parts.push(...e.immunity);
    if (e.absorb) parts.push(...e.absorb);
    if (e["half-damage"]) parts.push(...e["half-damage"]);
    if (e.status) parts.push(...e.status);
    if (e.element) parts.push(...e.element);
    if (e.weak) parts.push(...e.weak);
    if (e.additionalEffect) parts.push(e.additionalEffect);
    if (e.gender) parts.push(e.gender);
    if (e.rangeMin != null) parts.push(`range min ${e.rangeMin}`);
    if (e.rangeMax != null) parts.push(`range max ${e.rangeMax}`);
    if (e.moveBonus != null) parts.push(`move bonus ${e.moveBonus}`);
    if (e.jumpBonus != null) parts.push(`jump bonus ${e.jumpBonus}`);

    if (e.teaches) {
        for (const [job, ids] of Object.entries(e.teaches)) {
            parts.push(job);
            for (const id of ids) {
                parts.push(getAbilityTeachingLabel(job, id));
            }
        }
    }

    return parts.join(" ").toLowerCase();
}

function abilityBlob(a: AbilityMeta, primarySet: AbilitySetMeta): string {
    const parts: string[] = [];

    // Basic identifiers
    parts.push(a.name, a.id);

    // Primary set
    parts.push(primarySet.name, primarySet.id);
    if (primarySet.description) {
        parts.push(primarySet.description);
    }

    // Additional sets (from otherSetIds)
    if (a.otherSetIds) {
        for (const setId of a.otherSetIds) {
            const extraSet = ABILITY_SETS[setId];
            if (!extraSet) continue;
            parts.push(extraSet.name, extraSet.id);
            if (extraSet.description) {
                parts.push(extraSet.description);
            }
        }
    }

    // Ability description text
    if (a.description) {
        parts.push(...a.description);
    }

    // Blue Magic tagging
    if (a.blueMagic) {
        parts.push("blue magic", "blue magick");
    }

    for (const { job, reference } of getAbilityJobReferences(a.id)) {
        parts.push(job, reference.type);
        if (!a.blueMagic && reference.item) parts.push(reference.item);
        if (reference.ap != null) parts.push(`${reference.ap} ap`);
        if (reference.mp != null) parts.push(`${reference.mp} mp`);
        if (reference.range) parts.push(`range ${reference.range}`);
    }

    const blueReference = getBlueMagickReference(a.id);
    if (blueReference) {
        parts.push(...blueReference.sources);
        if (blueReference.note) parts.push(blueReference.note);
    }

    return parts.join(" ").toLowerCase();
}

function retroBlob(ach: GlobalRetroAchievement, missable: boolean): string {
    const parts: string[] = [];
    parts.push(ach.id, ach.name, ach.description);
    if (ach.category) parts.push(ach.category);
    if (missable) parts.push("missable");
    return parts.join(" ").toLowerCase();
}

function bazaarBlob(r: BazaarRecipe): string {
    const parts: string[] = [r.id, r.section, r.result];
    if (r.rank) parts.push(r.rank);
    if (Array.isArray(r.loot)) {
        parts.push(...r.loot);
    }
    if (isRepeatCraftResult(r.result)) {
        parts.push("repeat craft", "multi craft", "one stock");
    }
    const sectionNote = BAZAAR_SECTION_NOTES[r.section];
    if (sectionNote) parts.push(sectionNote);
    const recipeNote = BAZAAR_RECIPE_NOTES[r.id];
    if (recipeNote) parts.push(recipeNote);
    return parts.join(" ").toLowerCase();
}

function clanTrialBlob(trial: (typeof CLAN_TRIALS)[number]): string {
    return [
        trial.name,
        trial.law,
        trial.lawRequirement,
        trial.location,
        trial.price,
        `${trial.days} days`,
        `${trial.members} members party limit`,
        `quest rank ${trial.rank}`,
        trial.requiredTalents,
        trial.unlock,
        trial.challenge,
        ...trial.notes,
        ...trial.completionTips,
        ...trial.titles.flatMap((title, index) => [
            title.title,
            title.talents,
            title.privilege,
            title.discount,
            title.objective,
            `clan rank ${getClanRankForTrialTitle(trial.id, index)}`,
        ]),
    ]
        .join(" ")
        .toLowerCase();
}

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

    if (
        cat !== "Shield" &&
        rule.requiresPassives &&
        rule.requiresPassives.length > 0
    ) {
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

function CollapsibleSection({
    title,
    children,
    defaultOpen = false,
}: {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
}) {
    const [open, setOpen] = React.useState(defaultOpen);
    const contentId = React.useId();

    if (!children) return null;

    return (
        <section className="rounded-md border border-stone-300 bg-[#faf5ea]/65 dark:border-zinc-800/80 dark:bg-zinc-950/40">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-controls={open ? contentId : undefined}
                aria-expanded={open}
                className="flex min-h-11 w-full items-center justify-between gap-2 px-2 py-1.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-300"
            >
                <span className="text-xs font-semibold text-stone-950 dark:text-zinc-100">
                    {title}
                </span>
                <span className="flex items-center gap-1 text-[0.65rem] text-stone-600 dark:text-zinc-400">
                    {open ? (
                        <ChevronUp className="h-3.5 w-3.5 text-stone-600 dark:text-zinc-400" />
                    ) : (
                        <ChevronDown className="h-3.5 w-3.5 text-stone-600 dark:text-zinc-400" />
                    )}
                </span>
            </button>
            {open && (
                <div
                    id={contentId}
                    className="space-y-1.5 px-2 pb-2 pt-0 text-[0.7rem] text-stone-900 dark:text-zinc-100"
                >
                    {children}
                </div>
            )}
        </section>
    );
}

function renderChevron(open: boolean) {
    return open ? (
        <ChevronUp className="h-3.5 w-3.5 text-stone-600 dark:text-zinc-400" />
    ) : (
        <ChevronDown className="h-3.5 w-3.5 text-stone-600 dark:text-zinc-400" />
    );
}

export function GlobalSearchPanel({
    open: controlledOpen,
    initialOpen = false,
    onOpenChange,
    returnFocusRef,
}: {
    initialOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    open?: boolean;
    returnFocusRef?: React.RefObject<HTMLButtonElement>;
}) {
    const { checked, setCheck } = useCheckedProgress();
    const { isScopeEnabled } = useChecklistPreferences();

    const [internalOpen, setInternalOpen] = React.useState(initialOpen);
    const open = controlledOpen ?? internalOpen;
    const setOpen = React.useCallback(
        (value: React.SetStateAction<boolean>) => {
            const nextOpen =
                typeof value === "function" ? value(open) : value;
            if (controlledOpen !== undefined) {
                onOpenChange?.(nextOpen);
            } else {
                setInternalOpen(nextOpen);
            }
        },
        [controlledOpen, onOpenChange, open],
    );
    const [activeTab, setActiveTab] = useGuidePreference<TabKey>(
        "selection.global-search.tab",
        "missions",
    );
    const [query, setQuery] = useGuidePreference(
        "filters.global-search.query",
        "",
    );
    const [finaleSpoilersPref, setFinaleSpoilersPref] = useGuidePreference(
        "display.finaleSpoilers",
        false,
    );
    const finaleCleared = Boolean(checked["mission:EX-02"]);
    const revealFinaleSpoilers = finaleSpoilersPref || finaleCleared;

    const [, setCodexTab] = useGuidePreference<string>(
        "selection.codex.tab",
        "bestiary",
    );
    const [, setCodexConsumableQuery] = useGuidePreference(
        "filters.codex.consumableQuery",
        "",
    );
    const [, setCodexConsumableCategory] = useGuidePreference<string>(
        "filters.codex.consumableCategory",
        "All",
    );
    const [, setCodexLootQuery] = useGuidePreference(
        "filters.codex.lootQuery",
        "",
    );
    const [, setCodexLootCategory] = useGuidePreference<string>(
        "filters.codex.lootCategory",
        "All",
    );
    const [, setCodexLootMissableOnly] = useGuidePreference(
        "filters.codex.lootMissableOnly",
        false,
    );
    const [, setBazaarPanelQuery] = useGuidePreference(
        "filters.bazaar.query",
        "",
    );
    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const dialogRef = React.useRef<HTMLDialogElement>(null);
    const searchInputRef = React.useRef<HTMLInputElement>(null);
    const skipReturnFocusRef = React.useRef(false);
    const tabRefs = React.useRef<Partial<Record<TabKey, HTMLButtonElement | null>>>(
        {},
    );

    const [openMissions, setOpenMissions] = React.useState<
        Record<string, boolean>
    >({});
    const [openEquipment, setOpenEquipment] = React.useState<
        Record<string, boolean>
    >({});
    const [openClanTrials, setOpenClanTrials] = React.useState<
        Record<string, boolean>
    >({});
    const [openAbilities, setOpenAbilities] = React.useState<
        Record<string, boolean>
    >({});
    const [openBestiary, setOpenBestiary] = React.useState<
        Record<string, boolean>
    >({});
    const [openBazaarSections, setOpenBazaarSections] = React.useState<
        Record<string, boolean>
    >({});
    const [openRetros, setOpenRetros] = React.useState<
        Record<string, boolean>
    >({});
    const [openEnemies, setOpenEnemies] = React.useState<
        Record<string, boolean>
    >({});

    React.useEffect(() => {
        if (!open) return;

        skipReturnFocusRef.current = false;
        const previouslyFocused = document.activeElement as HTMLElement | null;
        const dialog = dialogRef.current;
        document.body.classList.add("ffta2-modal-open");

        if (dialog && !dialog.open) {
            if (typeof dialog.showModal === "function") {
                dialog.showModal();
            } else {
                dialog.setAttribute("open", "");
            }
        }

        const focusFrame = window.requestAnimationFrame(() =>
            searchInputRef.current?.focus(),
        );
        const returnFocusEl = returnFocusRef?.current ?? null;
        const triggerEl = triggerRef.current ?? null;

        return () => {
            window.cancelAnimationFrame(focusFrame);
            document.body.classList.remove("ffta2-modal-open");
            if (dialog?.open) {
                if (typeof dialog.close === "function") {
                    dialog.close();
                } else {
                    dialog.removeAttribute("open");
                }
            }
            if (!skipReturnFocusRef.current) {
                (
                    returnFocusEl ??
                    triggerEl ??
                    previouslyFocused
                )?.focus();
            }
        };
    }, [open, returnFocusRef]);

    const handleDialogKeyDown = (
        event: React.KeyboardEvent<HTMLDialogElement>,
    ) => {
        if (event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
            return;
        }

        if (event.key !== "Tab" || !dialogRef.current) return;

        const focusable = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(
                'button:not([disabled]), input:not([disabled]), summary, [href], [tabindex]:not([tabindex="-1"])',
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

    const handleTabKeyDown = (
        event: React.KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) => {
        let nextIndex: number | null = null;
        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % GLOBAL_SEARCH_TABS.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex =
                (index - 1 + GLOBAL_SEARCH_TABS.length) %
                GLOBAL_SEARCH_TABS.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = GLOBAL_SEARCH_TABS.length - 1;
        }

        if (nextIndex !== null) {
            event.preventDefault();
            const nextTab = GLOBAL_SEARCH_TABS[nextIndex]!;
            setActiveTab(nextTab);
            tabRefs.current[nextTab]?.focus();
        }
    };

    // Missable Retro IDs (from any source)
    const missableRetroIds = React.useMemo(() => {
        const s = new Set<string>();
        Object.values(RETRO_ACHIEVEMENTS_BY_MISSION_ID).forEach((arr) => {
            arr.forEach((ach) => {
                if (ach.missable) s.add(ach.id);
            });
        });
        return s;
    }, []);

    // Missions
    const missionSearchEntries: MissionSearchResult[] = React.useMemo(
        () =>
            [...ALL_MISSIONS]
                .sort((a, b) => a.id.localeCompare(b.id))
                .map((mission) => ({
                    mission,
                    score: 0,
                })),
        [],
    );

    const clanTrialsWithBlob: ClanTrialWithBlob[] = React.useMemo(
        () =>
            [...CLAN_TRIALS]
                .sort(
                    (left, right) =>
                        left.rank - right.rank ||
                        left.name.localeCompare(right.name),
                )
                .map((trial) => ({
                    trial,
                    blob: clanTrialBlob(trial),
                })),
        [],
    );

    // Equipment
    const equipmentWithBlob: EquipmentWithBlob[] = React.useMemo(
        () =>
            Object.values(EQUIPMENT)
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((item) => ({
                    item,
                    blob: equipmentBlob(item),
                })),
        [],
    );

    // Abilities
    const abilitiesWithBlob: AbilityWithBlob[] = React.useMemo(() => {
        const all: AbilityWithBlob[] = [];

        for (const ability of Object.values(ABILITIES)) {
            const set = ABILITY_SETS[ability.setId];
            if (!set) continue;
            all.push({
                set,
                ability,
                blob: abilityBlob(ability, set),
            });
        }

        all.sort((a, b) => {
            const byName = a.ability.name.localeCompare(b.ability.name);
            if (byName !== 0) return byName;
            return a.set.name.localeCompare(b.set.name);
        });

        return all;
    }, []);

    // Bestiary (all 97 entries + Blue Magick spell links)
    const bestiaryWithBlob: BestiaryWithBlob[] = React.useMemo(() => {
        const blueMagickByMonster = buildBlueMagickByMonster();
        return Object.values(ENEMIES)
            .sort((left, right) =>
                left.job.localeCompare(right.job) ||
                left.id.localeCompare(right.id),
            )
            .map((enemy) => {
                const family = getBestiaryFamily(enemy.id);
                const blueMagickSpells =
                    blueMagickByMonster.get(enemy.job.trim().toLowerCase()) ??
                    [];
                return {
                    enemy,
                    family,
                    blueMagickSpells,
                    blob: bestiaryBlob(enemy, family, blueMagickSpells),
                };
            });
    }, []);

    // Global RetroAchievements
    const retroEntries: RetroEntry[] = React.useMemo(() => {
        const list: RetroEntry[] = [];

        for (const ach of GLOBAL_RETRO_ACHIEVEMENTS) {
            const missable =
                missableRetroIds.has(ach.id) || ach.missable === true;
            list.push({
                id: ach.id,
                key: `retro:${ach.id}`,
                ach: {
                    id: ach.id,
                    name: ach.name,
                    description: ach.description,
                    missable,
                    category: ach.category,
                },
                blob: retroBlob(ach, missable),
            });
        }

        list.sort((a, b) => a.ach.name.localeCompare(b.ach.name));
        return list;
    }, [missableRetroIds]);

    // Bazaar
    const bazaarSections: BazaarSection[] = React.useMemo(() => {
        const withBlob: BazaarRecipeWithBlob[] = BAZAAR_RECIPES.map(
            (recipe) => ({
                recipe,
                blob: bazaarBlob(recipe),
            }),
        );

        const map = new Map<string, BazaarRecipeWithBlob[]>();
        for (const r of withBlob) {
            const key = r.recipe.section || "Miscellaneous";
            const bucket = map.get(key);
            if (bucket) {
                bucket.push(r);
            } else {
                map.set(key, [r]);
            }
        }

        return Array.from(map.entries())
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([section, recipes]) => ({
                section,
                recipes: recipes.sort((a, b) => {
                    const rankA = a.recipe.rank ?? "";
                    const rankB = b.recipe.rank ?? "";
                    const rc = rankA.localeCompare(rankB);
                    if (rc !== 0) return rc;
                    return a.recipe.result.localeCompare(b.recipe.result);
                }),
            }));
    }, []);

    const q = query.trim().toLowerCase();

    const filteredMissions = React.useMemo(
        () => {
            if (!q) return missionSearchEntries;

            let matches = missionSearchEntries
                .map(({ mission }) => {
                    const score = getMissionSearchScore(mission, q);
                    return score == null ? null : { mission, score };
                })
                .filter(
                    (entry): entry is MissionSearchResult => entry !== null,
                );

            const bestScore = matches.reduce(
                (best, entry) => Math.max(best, entry.score),
                0,
            );

            if (bestScore >= 900) {
                matches = matches.filter((entry) => entry.score >= 820);
            }

            return matches.sort((a, b) => {
                if (b.score !== a.score) return b.score - a.score;
                return a.mission.id.localeCompare(b.mission.id);
            });
        },
        [missionSearchEntries, q],
    );

    const filteredEquipment = React.useMemo(
        () =>
            !q
                ? equipmentWithBlob
                : equipmentWithBlob.filter((e) =>
                      matchesSearchTerms(e.blob, q),
                  ),
        [equipmentWithBlob, q],
    );

    const filteredClanTrials = React.useMemo(
        () =>
            !q
                ? clanTrialsWithBlob
                : clanTrialsWithBlob.filter((entry) =>
                      matchesSearchTerms(entry.blob, q),
                  ),
        [clanTrialsWithBlob, q],
    );

    const filteredAbilities = React.useMemo(
        () =>
            !q
                ? abilitiesWithBlob
                : abilitiesWithBlob.filter((a) =>
                      matchesSearchTerms(a.blob, q),
                  ),
        [abilitiesWithBlob, q],
    );

    const filteredBestiary = React.useMemo(
        () =>
            bestiaryWithBlob.filter((entry) => {
                if (
                    !revealFinaleSpoilers &&
                    FINALE_SPOILER_ENEMY_IDS[entry.enemy.id]
                ) {
                    return false;
                }
                return !q || matchesSearchTerms(entry.blob, q);
            }),
        [bestiaryWithBlob, q, revealFinaleSpoilers],
    );

    const filteredRetros = React.useMemo(
        () =>
            !q
                ? retroEntries
                : retroEntries.filter((r) =>
                      matchesSearchTerms(r.blob, q),
                  ),
        [retroEntries, q],
    );

    const itemsWithBlob: SearchableItemEntry[] = React.useMemo(() => {
        const consumables: ConsumableWithBlob[] = CONSUMABLES.map((item) => ({
            kind: "consumable",
            key: `consumable:${item.id}`,
            item,
            blob: [
                "consumable",
                item.name,
                item.category,
                item.shopPurchasable && item.price != null
                    ? `${item.price} gil`
                    : "reward special only",
                item.effect,
                ...item.cures,
                item.description,
                item.acquisition,
            ]
                .join(" ")
                .toLowerCase(),
        }));

        const loot: LootWithBlob[] = LOOT_CATALOG.map((entry) => ({
            kind: "loot",
            key: `loot:${entry.name.toLowerCase()}`,
            entry,
            blob: [
                "loot",
                entry.name,
                entry.category,
                entry.rank ? `rank ${entry.rank}` : "",
                entry.missable ? "missable" : "",
                entry.sourceNotes,
                ...entry.missionRewards.map(
                    (r) => `${r.missionId} ${r.missionName} ${r.arc}`,
                ),
            ]
                .join(" ")
                .toLowerCase(),
        }));

        return [...consumables, ...loot];
    }, []);

    const filteredItems = React.useMemo(
        () =>
            !q
                ? itemsWithBlob
                : itemsWithBlob.filter((entry) =>
                      matchesSearchTerms(entry.blob, q),
                  ),
        [itemsWithBlob, q],
    );

    const filteredBazaarSections = React.useMemo(
        () =>
            !q
                ? bazaarSections
                : bazaarSections
                      .map((section) => {
                          const recipes = section.recipes.filter((r) =>
                              matchesSearchTerms(r.blob, q),
                          );
                          return { ...section, recipes };
                      })
                      .filter((section) => section.recipes.length > 0),
        [bazaarSections, q],
    );

    const missionsCount = filteredMissions.length;
    const clanTrialsCount = filteredClanTrials.length;
    const equipmentCount = filteredEquipment.length;
    const abilitiesCount = filteredAbilities.length;
    const bestiaryCount = filteredBestiary.length;
    const itemsCount = filteredItems.length;
    const retrosCount = filteredRetros.length;
    const bazaarCount = filteredBazaarSections.reduce(
        (acc, s) => acc + s.recipes.length,
        0,
    );
    const visibleMissions = filteredMissions.slice(0, GLOBAL_SEARCH_RESULT_LIMIT);
    const visibleClanTrials = filteredClanTrials.slice(
        0,
        GLOBAL_SEARCH_RESULT_LIMIT,
    );
    const visibleEquipment = filteredEquipment.slice(0, GLOBAL_SEARCH_RESULT_LIMIT);
    const visibleAbilities = filteredAbilities.slice(0, GLOBAL_SEARCH_RESULT_LIMIT);
    const visibleBestiary = filteredBestiary.slice(0, GLOBAL_SEARCH_RESULT_LIMIT);
    const visibleItems = filteredItems.slice(0, GLOBAL_SEARCH_RESULT_LIMIT);
    const visibleRetros = filteredRetros.slice(0, GLOBAL_SEARCH_RESULT_LIMIT);

    const tabCounts: Record<TabKey, number> = {
        missions: missionsCount,
        clan: clanTrialsCount,
        equipment: equipmentCount,
        abilities: abilitiesCount,
        bestiary: bestiaryCount,
        bazaar: bazaarCount,
        items: itemsCount,
        retros: retrosCount,
    };

    const tabLabels: Record<TabKey, string> = {
        missions: "Missions",
        clan: "Clan Trials",
        equipment: "Equipment",
        abilities: "Abilities",
        bestiary: "Bestiary",
        bazaar: "Bazaar",
        items: "Consumables & Loot",
        retros: "RetroAchievements",
    };
    const visibleTabCounts: Record<TabKey, number> = {
        missions: visibleMissions.length,
        clan: visibleClanTrials.length,
        equipment: visibleEquipment.length,
        abilities: visibleAbilities.length,
        bestiary: visibleBestiary.length,
        bazaar: bazaarCount,
        items: visibleItems.length,
        retros: visibleRetros.length,
    };

    const jumpToAppView = (view: AppViewTarget, focusElementId?: string) => {
        skipReturnFocusRef.current = true;
        setOpen(false);
        if (typeof window === "undefined") return;

        const targetHash = `#${view}`;
        if (window.location.hash !== targetHash) {
            window.location.hash = targetHash;
        } else {
            window.dispatchEvent(new HashChangeEvent("hashchange"));
        }

        const focusTarget = (attemptsLeft: number) => {
            const target =
                (focusElementId
                    ? document.getElementById(focusElementId)
                    : null) ??
                document.getElementById("active-view-title") ??
                document.getElementById("guide-main");
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                if (!target.hasAttribute("tabindex")) {
                    target.setAttribute("tabindex", "-1");
                }
                target.focus({ preventScroll: true });
                return;
            }
            if (attemptsLeft > 0) {
                window.setTimeout(() => focusTarget(attemptsLeft - 1), 60);
            }
        };

        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => focusTarget(6));
        });
    };

    const jumpToBlueMagickAbility = (spell: BestiaryBlueMagickLink) => {
        setQuery(spell.name);
        setActiveTab("abilities");
        setOpenAbilities((prev) => ({
            ...prev,
            [spell.abilityId]: true,
        }));
    };

    const jumpToBazaarForLoot = (lootName: string) => {
        setQuery(lootName);
        setActiveTab("bazaar");
    };

    const jumpToCodexItem = (kind: "consumable" | "loot", itemName: string) => {
        setCodexTab("consumables-loot");
        if (kind === "consumable") {
            setCodexConsumableCategory("All");
            setCodexConsumableQuery(itemName);
            setCodexLootQuery("");
            jumpToAppView("codex", "codex-consumables-heading");
        } else {
            setCodexLootCategory("All");
            setCodexLootMissableOnly(false);
            setCodexLootQuery(itemName);
            setCodexConsumableQuery("");
            jumpToAppView("codex", "codex-loot-heading");
        }
    };

    if (!open) {
        if (controlledOpen !== undefined) return null;

        return (
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={false}
                aria-haspopup="dialog"
                aria-label="Open global search"
                title="Global search"
                className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-emerald-300/60 bg-emerald-700 text-sm font-semibold text-white shadow-lg shadow-emerald-900/25 transition-colors hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:min-h-11 sm:w-auto sm:gap-2 sm:px-4 dark:border-emerald-300/50 dark:bg-emerald-600/95 dark:shadow-emerald-500/30 dark:hover:bg-emerald-500 dark:focus-visible:ring-emerald-200"
            >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Global search</span>
            </button>
        );
    }

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="global-search-title"
            onCancel={(event) => {
                event.preventDefault();
                setOpen(false);
            }}
            onClick={(event) => {
                if (event.target === dialogRef.current) {
                    setOpen(false);
                }
            }}
            onKeyDown={handleDialogKeyDown}
            className="fixed inset-0 z-50 m-0 hidden h-dvh max-h-none w-screen max-w-none overscroll-contain items-end justify-center bg-transparent p-0 text-inherit backdrop:bg-stone-950/60 backdrop:backdrop-blur-sm open:flex sm:items-center sm:p-4 dark:backdrop:bg-black/75"
        >
            <div className="relative flex max-h-[calc(100dvh-0.75rem)] w-full max-w-5xl flex-col overflow-hidden rounded-t-lg border border-stone-300 bg-[#fffdf8] text-stone-900 shadow-2xl shadow-stone-950/20 sm:max-h-[90dvh] sm:rounded-lg dark:border-zinc-800 dark:bg-[#141824] dark:text-zinc-100 dark:shadow-black/60">
                {/* Header */}
                <div className="flex items-start gap-3 border-b border-stone-200 bg-[#faf5ea] px-4 py-3 sm:items-center sm:px-5 dark:border-zinc-800/80 dark:bg-[#181e2e]">
                    <Search
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 sm:mt-0 dark:text-emerald-300"
                    />
                    <div className="flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                            <h2
                                id="global-search-title"
                                className="text-sm font-semibold text-stone-950 dark:text-zinc-100"
                            >
                                Global search
                            </h2>
                            <span className="text-xs text-emerald-800 dark:text-emerald-300">
                                Missions • Clan Trials • Equipment • Abilities • Bestiary • Bazaar • Consumables &amp; Loot • RetroAchievements
                            </span>
                        </div>
                        <div className="flex min-h-11 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-1 dark:border-zinc-700/80 dark:bg-zinc-900/80">
                            <Search
                                aria-hidden="true"
                                className="h-4 w-4 shrink-0 text-stone-500 dark:text-zinc-400"
                            />
                            <input
                                ref={searchInputRef}
                                type="search"
                                aria-label="Search all app content"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search missions, trials, equipment, consumables, loot, abilities, bestiary, recipes, and achievements..."
                                className="min-w-0 flex-1 border-none bg-transparent text-base text-stone-900 outline-none placeholder:text-stone-500 sm:text-sm dark:text-zinc-100 dark:placeholder:text-zinc-400"
                            />
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="ml-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-stone-600 transition-colors hover:bg-stone-200/80 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 sm:ml-2 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100 dark:focus-visible:ring-sky-300"
                        aria-label="Close global search"
                    >
                        <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="border-b border-stone-200 bg-[#f6f1e7]/90 px-4 sm:px-5 dark:border-zinc-800/80 dark:bg-[#141824]/95">
                    <div
                        className="flex gap-2 overflow-x-auto py-2 text-xs"
                        role="tablist"
                        aria-label="Global search categories"
                    >
                        {GLOBAL_SEARCH_TABS.map((key, index) => {
                            const active = activeTab === key;
                            const label = `${tabLabels[key]} (${tabCounts[key] ?? 0})`;
                            return (
                                <button
                                    key={key}
                                    ref={(el) => {
                                        tabRefs.current[key] = el;
                                    }}
                                    type="button"
                                    onClick={() => setActiveTab(key)}
                                    onKeyDown={(event) =>
                                        handleTabKeyDown(event, index)
                                    }
                                    id={`global-search-tab-${key}`}
                                    role="tab"
                                    tabIndex={active ? 0 : -1}
                                    aria-controls="global-search-results"
                                    aria-selected={active}
                                    className={[
                                        "min-h-11 shrink-0 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-300",
                                        active
                                            ? "border-emerald-600 bg-emerald-100 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-100"
                                            : "border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:bg-stone-50 dark:border-zinc-700/80 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-zinc-500",
                                    ].join(" ")}
                                >
                                    {label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Body */}
                <div
                    id="global-search-results"
                    role="tabpanel"
                    aria-labelledby={`global-search-tab-${activeTab}`}
                    className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-[0.8125rem] sm:px-5 sm:text-sm"
                >
                    {tabCounts[activeTab] > visibleTabCounts[activeTab] ? (
                        <p
                            role="status"
                            className="rounded-md border border-stone-300 bg-[#faf5ea] px-3 py-2 text-xs text-stone-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
                        >
                            Showing the first {visibleTabCounts[activeTab]} of{" "}
                            {tabCounts[activeTab]} results. Refine the search to narrow
                            the list.
                        </p>
                    ) : null}
                    {/* MISSIONS */}
                    {activeTab === "missions" && (
                        <>
                            {missionsCount === 0 ? (
                                <p className="text-stone-600 dark:text-zinc-400">
                                    No missions match your search.
                                </p>
                            ) : (
                                <ul className="space-y-1.5">
                                    {visibleMissions.map(({ mission }) => {
                                        const isOpen =
                                            openMissions[mission.id] ?? false;
                                        const missionKey = `mission:${mission.id}`;
                                        const isMissionChecked =
                                            !!checked[missionKey];
                                        const missionTrackingEnabled =
                                            isScopeEnabled(
                                                "missions",
                                                missionScopeId(mission),
                                            );
                                        const missionRetroTrackingEnabled =
                                            isScopeEnabled(
                                                "retroAchievements",
                                                "mission-linked",
                                            );

                                        const hasDispatch =
                                            !!mission.requiredItems ||
                                            !!(
                                                mission.requiredTalents &&
                                                (mission.requiredTalents
                                                    .negotiation ||
                                                    mission.requiredTalents
                                                        .aptitude ||
                                                    mission.requiredTalents
                                                        .teamwork ||
                                                    mission.requiredTalents
                                                        .adaptability)
                                            ) ||
                                            !!(
                                                mission.dispatchRecommended &&
                                                mission.dispatchRecommended
                                                    .length > 0
                                            );

                                        const hasRewards = !!mission.rewards;
                                        const clanPoints =
                                            mission.rewards?.cp ??
                                            mission.rewards?.clanPoints;
                                        const talentChanges =
                                            getClanTalentChangeEntries(
                                                mission.rewards?.talentChanges,
                                            );
                                        const hasEnemies =
                                            mission.enemies &&
                                            mission.enemies.length > 0;
                                        const phaseSummary =
                                            getMissionPhaseSummary(mission);
                                        const enemyRows = phaseSummary
                                            ? phaseSummary.phases.flatMap(
                                                  (phase) => [
                                                      {
                                                          type: "phase" as const,
                                                          phase,
                                                          key: phase.key,
                                                      },
                                                      ...phase.enemies.map(
                                                          (enemy, phaseIndex) => ({
                                                              type: "enemy" as const,
                                                              enemy,
                                                              key: `${phase.key}:${phaseIndex}`,
                                                          }),
                                                      ),
                                                  ],
                                              )
                                            : (mission.enemies ?? []).map(
                                                  (enemy, enemyIndex) => ({
                                                      type: "enemy" as const,
                                                      enemy,
                                                      key: String(enemyIndex),
                                                  }),
                                              );

                                        const retroList =
                                            RETRO_ACHIEVEMENTS_BY_MISSION_ID[
                                                mission.id
                                            ] ?? [];
                                        const hasRetro = retroList.length > 0;

                                        const displayRank =
                                            mission.rank != null
                                                ? String(mission.rank)
                                                : null;

                                        const fee = mission.fee;
                                        const days = mission.days;
                                        const members = mission.members;

                                        const canDispatch = Boolean(
                                            mission.canDispatch,
                                        );
                                        const canCancel = Boolean(
                                            mission.canCancel,
                                        );
                                        const isFinaleMissionSpoilerGated =
                                            (mission.id === "EX-01" ||
                                                mission.id === "EX-02") &&
                                            !revealFinaleSpoilers &&
                                            !isMissionChecked;
                                        const finalePrepTips =
                                            FINALE_SPOILER_PREP[mission.id] ??
                                            [];

                                        return (
                                            <li
                                                key={mission.id}
                                                className="rounded-md border border-stone-300 bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60"
                                            >
                                                <div className="flex items-stretch">
                                                    <button
                                                        type="button"
                                                        aria-expanded={isOpen}
                                                        onClick={() =>
                                                            setOpenMissions(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    [mission.id]:
                                                                        !isOpen,
                                                                }),
                                                            )
                                                        }
                                                        className="flex min-h-11 min-w-0 flex-1 items-center justify-between gap-2 px-2.5 py-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300"
                                                    >
                                                    <div className="flex flex-col gap-0.5">
                                                        <div className="flex flex-wrap items-center gap-1.5">
                                                            <span className="font-mono text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                                {mission.id}
                                                            </span>
                                                            <span className="font-semibold text-stone-950 dark:text-zinc-50">
                                                                {mission.name}
                                                            </span>
                                                        </div>
                                                        <div className="flex flex-wrap items-center gap-1.5">
                                                            {mission.questType && (
                                                                <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                                                    Type: {
                                                                        mission.questType
                                                                    }
                                                                </span>
                                                            )}
                                                            {mission.region && (
                                                                <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                                                    Region: {
                                                                        mission.region
                                                                    }
                                                                </span>
                                                            )}
                                                            {displayRank ? (
                                                                <span className="inline-flex items-center rounded-full border border-amber-600/70 bg-amber-50 px-1.5 py-px text-[0.6rem] font-semibold text-amber-950 dark:border-amber-500/80 dark:bg-amber-500/10 dark:text-amber-200">
                                                                    Rec. Lv. ~{displayRank}
                                                                </span>
                                                            ) : null}
                                                            {mission.missable && (
                                                                <span className="inline-flex items-center rounded-full border border-rose-400 bg-rose-50 px-1.5 py-px text-[0.6rem] font-semibold text-rose-800 dark:border-rose-400/70 dark:bg-rose-500/10 dark:text-rose-300">
                                                                    Missable
                                                                </span>
                                                            )}
                                                            {isFinaleMissionSpoilerGated ? (
                                                                <span className="inline-flex items-center gap-1 rounded-full border border-indigo-300 bg-indigo-50 px-1.5 py-px text-[0.6rem] font-semibold text-indigo-800 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200">
                                                                    <EyeOff
                                                                        aria-hidden="true"
                                                                        className="h-3 w-3 shrink-0"
                                                                    />
                                                                    Spoiler-Safe
                                                                </span>
                                                            ) : null}
                                                        </div>
                                                        {(fee != null ||
                                                            days != null ||
                                                            members != null ||
                                                            canDispatch ||
                                                            canCancel) && (
                                                            <div className="flex flex-wrap items-center gap-2 text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                                {fee != null && (
                                                                    <span>
                                                                        Fee:{" "}
                                                                        <span className="font-medium text-stone-950 dark:text-zinc-100">
                                                                            {fee.toLocaleString()} gil
                                                                        </span>
                                                                    </span>
                                                                )}
                                                                {days != null && (
                                                                    <span>
                                                                        Days:{" "}
                                                                        <span className="font-medium text-stone-950 dark:text-zinc-100">
                                                                            {days}
                                                                        </span>
                                                                    </span>
                                                                )}
                                                                {members != null && (
                                                                    <span>
                                                                        Members:{" "}
                                                                        <span className="font-medium text-stone-950 dark:text-zinc-100">
                                                                            {
                                                                                members
                                                                            }
                                                                        </span>
                                                                    </span>
                                                                )}
                                                                {canDispatch && (
                                                                    <span className="text-emerald-800 dark:text-emerald-300">
                                                                        Dispatch OK
                                                                    </span>
                                                                )}
                                                                {canCancel && (
                                                                    <span className="text-stone-700 dark:text-zinc-300">
                                                                        Cancelable
                                                                    </span>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                        <span className="shrink-0 text-stone-600 dark:text-zinc-400">
                                                            {renderChevron(isOpen)}
                                                        </span>
                                                    </button>
                                                    {missionTrackingEnabled ? (
                                                        <label className="flex min-w-11 cursor-pointer items-center justify-center border-l border-stone-200 px-3 focus-within:ring-2 focus-within:ring-inset focus-within:ring-emerald-700 dark:border-zinc-800 dark:focus-within:ring-emerald-300">
                                                            <input
                                                                type="checkbox"
                                                                aria-label={`Mark ${mission.name} complete`}
                                                                className="h-5 w-5 rounded border-stone-400 text-emerald-600 focus:ring-emerald-500/70 dark:border-zinc-500 dark:text-emerald-500"
                                                                checked={isMissionChecked}
                                                                onChange={(event) => {
                                                                    setCheck(
                                                                        missionKey,
                                                                        event.target
                                                                            .checked,
                                                                    );
                                                                    if (
                                                                        event.target
                                                                            .checked
                                                                    ) {
                                                                        setOpenMissions(
                                                                            (
                                                                                prev,
                                                                            ) => ({
                                                                                ...prev,
                                                                                [mission
                                                                                    .id]:
                                                                                    false,
                                                                            }),
                                                                        );
                                                                    }
                                                                }}
                                                            />
                                                        </label>
                                                    ) : null}
                                                </div>

                                                {isOpen && (() => {
                                                    const missionDetailSections = (
                                                        <div className="space-y-2">
                                                            {mission.description && (
                                                                <p className="text-[0.75rem] text-stone-700 dark:text-zinc-300">
                                                                    {mission.description}
                                                                </p>
                                                            )}

                                                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.7rem] text-stone-900 dark:text-zinc-100">
                                                                {mission.objective && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">Objective:</span>{" "}
                                                                        <span className="font-medium">{mission.objective}</span>
                                                                    </div>
                                                                )}

                                                                {mission.law && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">Law:</span>{" "}
                                                                        <span className="font-medium">{mission.law}</span>
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {mission.strategy?.length ||
                                                            mission.notes ? (
                                                                <CollapsibleSection title="Strategy & notes">
                                                                    {mission.strategy &&
                                                                        mission.strategy.length >
                                                                            0 && (
                                                                            <div className="space-y-0.5">
                                                                                <div className="text-[0.7rem] text-stone-600 dark:text-zinc-400">
                                                                                    Strategy
                                                                                </div>
                                                                                {phaseSummary ? (
                                                                                    <div className="space-y-1.5 text-[0.7rem] text-stone-900 dark:text-zinc-100">
                                                                                        {phaseSummary.sharedStrategy.length >
                                                                                            0 && (
                                                                                            <p>
                                                                                                {phaseSummary.sharedStrategy.join(
                                                                                                    " ",
                                                                                                )}
                                                                                            </p>
                                                                                        )}
                                                                                        {phaseSummary.phases.map(
                                                                                            (
                                                                                                phase,
                                                                                            ) => (
                                                                                                <div
                                                                                                    key={
                                                                                                        phase.key
                                                                                                    }
                                                                                                    className="rounded-md border border-stone-300 bg-white px-2 py-1.5 dark:border-zinc-800/80 dark:bg-zinc-950/50"
                                                                                                >
                                                                                                    <div className="mb-0.5 text-[0.6rem] font-semibold uppercase text-stone-600 dark:text-zinc-400">
                                                                                                        {
                                                                                                            phase.title
                                                                                                        }
                                                                                                    </div>
                                                                                                    {phase
                                                                                                        .strategy
                                                                                                        .length >
                                                                                                    0 ? (
                                                                                                        <p>
                                                                                                            {phase.strategy.join(
                                                                                                                " ",
                                                                                                            )}
                                                                                                        </p>
                                                                                                    ) : (
                                                                                                        <p className="text-stone-600 dark:text-zinc-400">
                                                                                                            Follow
                                                                                                            the
                                                                                                            enemy
                                                                                                            priorities
                                                                                                            listed
                                                                                                            for
                                                                                                            this
                                                                                                            phase.
                                                                                                        </p>
                                                                                                    )}
                                                                                                </div>
                                                                                            ),
                                                                                        )}
                                                                                    </div>
                                                                                ) : (
                                                                                    <p className="text-[0.7rem] text-stone-900 dark:text-zinc-100">
                                                                                        {mission.strategy.join(
                                                                                            " ",
                                                                                        )}
                                                                                    </p>
                                                                                )}
                                                                            </div>
                                                                        )}
                                                                    {mission.notes && (
                                                                        <div className="space-y-0.5">
                                                                            <div className="text-[0.7rem] text-stone-600 dark:text-zinc-400">
                                                                                Notes
                                                                            </div>
                                                                            <p className="text-[0.7rem] text-stone-900 dark:text-zinc-100">
                                                                                {
                                                                                    mission.notes
                                                                                }
                                                                            </p>
                                                                        </div>
                                                                    )}
                                                                </CollapsibleSection>
                                                            ) : null}

                                                        {hasDispatch && (
                                                            <CollapsibleSection title="Requirements">
                                                                {mission.requiredItems && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Required items:
                                                                        </span>{" "}
                                                                        <span className="font-medium">
                                                                            {mission.requiredItems.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                                {mission
                                                                    .requiredTalents && (
                                                                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-1">
                                                                        {(mission.requiredTalents.negotiation ?? 0) > 0 && (
                                                                            <div>
                                                                                <span className="text-stone-600 dark:text-zinc-400">
                                                                                    Negotiation:
                                                                                </span>{" "}
                                                                                <span className="font-medium">
                                                                                    {
                                                                                        mission
                                                                                            .requiredTalents
                                                                                            .negotiation
                                                                                    }
                                                                                </span>
                                                                            </div>
                                                                        )}
                                                                        {(mission.requiredTalents.aptitude ?? 0) > 0 && (
                                                                            <div>
                                                                                <span className="text-stone-600 dark:text-zinc-400">
                                                                                    Aptitude:
                                                                                </span>{" "}
                                                                                <span className="font-medium">
                                                                                    {
                                                                                        mission
                                                                                            .requiredTalents
                                                                                            .aptitude
                                                                                    }
                                                                                </span>
                                                                            </div>
                                                                        )}
                                                                        {(mission.requiredTalents.teamwork ?? 0) > 0 && (
                                                                            <div>
                                                                                <span className="text-stone-600 dark:text-zinc-400">
                                                                                    Teamwork:
                                                                                </span>{" "}
                                                                                <span className="font-medium">
                                                                                    {
                                                                                        mission
                                                                                            .requiredTalents
                                                                                            .teamwork
                                                                                    }
                                                                                </span>
                                                                            </div>
                                                                        )}
                                                                        {(mission.requiredTalents.adaptability ?? 0) > 0 && (
                                                                            <div>
                                                                                <span className="text-stone-600 dark:text-zinc-400">
                                                                                    Adaptability:
                                                                                </span>{" "}
                                                                                <span className="font-medium">
                                                                                    {
                                                                                        mission
                                                                                            .requiredTalents
                                                                                            .adaptability
                                                                                    }
                                                                                </span>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                )}
                                                                {mission
                                                                    .dispatchRecommended &&
                                                                    mission
                                                                        .dispatchRecommended
                                                                        .length >
                                                                        0 && (
                                                                        <div className="mt-1">
                                                                            <span className="text-stone-600 dark:text-zinc-400">
                                                                                Recommended jobs:
                                                                            </span>{" "}
                                                                            <span className="font-medium">
                                                                                {mission.dispatchRecommended.join(
                                                                                    ", ",
                                                                                )}
                                                                            </span>
                                                                        </div>
                                                                    )}
                                                            </CollapsibleSection>
                                                        )}

                                                        {hasRewards && (
                                                            <CollapsibleSection title="Rewards">
                                                                {mission
                                                                    .rewards
                                                                    ?.gil !=
                                                                    null && (
                                                                    <div className="flex justify-between gap-2">
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Gil
                                                                        </span>
                                                                        <span className="font-medium">
                                                                            {
                                                                                mission
                                                                                    .rewards
                                                                                    .gil.toLocaleString()
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                )}
                                                                {mission.rewards
                                                                    ?.abilityPoints != null && (
                                                                    <div className="flex justify-between gap-2">
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Ability points
                                                                        </span>
                                                                        <span className="font-medium">
                                                                            {
                                                                                mission
                                                                                    .rewards
                                                                                    .abilityPoints
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                )}
                                                                {mission.rewards
                                                                    ?.abilityPointBreakdown
                                                                    ?.length ? (
                                                                    <ul className="border-l border-stone-300 pl-2 text-stone-700 dark:border-zinc-700 dark:text-zinc-300">
                                                                        {mission.rewards.abilityPointBreakdown.map(
                                                                            (
                                                                                entry,
                                                                            ) => (
                                                                                <li
                                                                                    key={
                                                                                        entry.label
                                                                                    }
                                                                                    className="flex justify-between gap-2"
                                                                                >
                                                                                    <span>
                                                                                        {
                                                                                            entry.label
                                                                                        }
                                                                                    </span>
                                                                                    <span>
                                                                                        {
                                                                                            entry.amount
                                                                                        }
                                                                                    </span>
                                                                                </li>
                                                                            ),
                                                                        )}
                                                                    </ul>
                                                                ) : null}
                                                                {clanPoints != null && (
                                                                    <div className="flex justify-between gap-2">
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Clan points
                                                                        </span>
                                                                        <span className="font-medium">
                                                                            {clanPoints}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                                {talentChanges.length >
                                                                    0 && (
                                                                    <div className="pt-1">
                                                                        <div className="text-stone-600 dark:text-zinc-400">
                                                                            Clan talent gains
                                                                        </div>
                                                                        <ul className="mt-0.5 space-y-0.5">
                                                                            {talentChanges.map(
                                                                                (
                                                                                    entry,
                                                                                ) => (
                                                                                    <li
                                                                                        key={
                                                                                            entry.key
                                                                                        }
                                                                                        className="flex justify-between gap-2"
                                                                                    >
                                                                                        <span>
                                                                                            {
                                                                                                entry.label
                                                                                            }
                                                                                        </span>
                                                                                        <span className="font-medium text-emerald-800 dark:text-emerald-300">
                                                                                            +
                                                                                            {
                                                                                                entry.amount
                                                                                            }
                                                                                        </span>
                                                                                    </li>
                                                                                ),
                                                                            )}
                                                                        </ul>
                                                                    </div>
                                                                )}
                                                                {mission
                                                                    .rewards
                                                                    ?.loot && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Items
                                                                        </span>
                                                                        <ul className="mt-0.5 space-y-0.5 font-medium">
                                                                            {splitRewardEntries(
                                                                                mission
                                                                                    .rewards
                                                                                    .loot,
                                                                            ).map(
                                                                                (
                                                                                    entry,
                                                                                    index,
                                                                                ) => (
                                                                                    <li
                                                                                        key={`${entry}:${index}`}
                                                                                    >
                                                                                        {
                                                                                            entry
                                                                                        }
                                                                                    </li>
                                                                                ),
                                                                            )}
                                                                        </ul>
                                                                    </div>
                                                                )}
                                                                {mission
                                                                    .rewards
                                                                    ?.items && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Granted items
                                                                        </span>
                                                                        <ul className="mt-0.5 space-y-0.5 font-medium">
                                                                            {splitRewardEntries(
                                                                                mission
                                                                                    .rewards
                                                                                    .items,
                                                                            ).map(
                                                                                (
                                                                                    entry,
                                                                                    index,
                                                                                ) => (
                                                                                    <li
                                                                                        key={`${entry}:${index}`}
                                                                                    >
                                                                                        {
                                                                                            entry
                                                                                        }
                                                                                    </li>
                                                                                ),
                                                                            )}
                                                                        </ul>
                                                                    </div>
                                                                )}
                                                                {mission
                                                                    .rewards
                                                                    ?.abilities && (
                                                                    <div className="flex justify-between gap-2">
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Abilities
                                                                        </span>
                                                                        <span className="font-medium text-right">
                                                                            {mission.rewards.abilities.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                                {mission.rewards
                                                                    ?.other && (
                                                                    <div className="flex justify-between gap-2">
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Other
                                                                        </span>
                                                                        <span className="font-medium text-right">
                                                                            {
                                                                                mission
                                                                                    .rewards
                                                                                    .other
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            </CollapsibleSection>
                                                        )}

                                                        {hasRetro && (
                                                            <CollapsibleSection title="Retro Achievements">
                                                                <ul className="space-y-0.75 text-[0.7rem]">
                                                                    {retroList.map(
                                                                        (
                                                                            ach,
                                                                        ) => {
                                                                            const key = `retro:${ach.id}`;
                                                                            const isChecked =
                                                                                !!checked[
                                                                                    key
                                                                                ];
                                                                            const RetroWrapper =
                                                                                missionRetroTrackingEnabled
                                                                                    ? "label"
                                                                                    : "div";

                                                                            return (
                                                                                <li
                                                                                    key={
                                                                                        ach.id
                                                                                    }
                                                                                >
                                                                                    <RetroWrapper className={`flex min-h-11 items-start gap-2 rounded-md px-1 py-1.5 ${missionRetroTrackingEnabled ? "cursor-pointer focus-within:ring-2 focus-within:ring-indigo-700 dark:focus-within:ring-indigo-300" : ""}`}>
                                                                                        {missionRetroTrackingEnabled ? (
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="mt-0.5 h-5 w-5 shrink-0 rounded border-stone-400 text-emerald-600 focus:ring-emerald-500/70 dark:border-zinc-400 dark:text-emerald-500"
                                                                                            checked={
                                                                                                isChecked
                                                                                            }
                                                                                            onChange={(
                                                                                                e,
                                                                                            ) =>
                                                                                                setCheck(
                                                                                                    key,
                                                                                                    e
                                                                                                        .target
                                                                                                        .checked,
                                                                                                )
                                                                                            }
                                                                                        />
                                                                                        ) : null}
                                                                                        <div>
                                                                                            <div className="flex flex-wrap items-center gap-1">
                                                                                                <span className="font-medium">
                                                                                                    {
                                                                                                        ach.name
                                                                                                    }
                                                                                                </span>
                                                                                                {ach.missable && (
                                                                                                    <span className="inline-flex items-center rounded-full border border-rose-400 bg-rose-50 px-1.5 py-px text-[0.6rem] font-semibold uppercase text-rose-800 dark:border-rose-400/70 dark:bg-rose-500/10 dark:text-rose-300">
                                                                                                        Missable
                                                                                                    </span>
                                                                                                )}
                                                                                            </div>
                                                                                            <p className="text-[0.7rem] text-stone-700 dark:text-zinc-300">
                                                                                                {maskFinaleBossNames(
                                                                                                    ach.id,
                                                                                                    ach.description,
                                                                                                    revealFinaleSpoilers,
                                                                                                )}
                                                                                            </p>
                                                                                        </div>
                                                                                    </RetroWrapper>
                                                                                </li>
                                                                            );
                                                                        },
                                                                    )}
                                                                </ul>
                                                            </CollapsibleSection>
                                                        )}

                                                        {hasEnemies && (
                                                            <CollapsibleSection title="Enemies">
                                                                <ul className="space-y-1.5 text-[0.7rem] text-stone-900 dark:text-zinc-100">
                                                                    {enemyRows.map((row, idx) => {
                                                                        if (row.type === "phase") {
                                                                            return (
                                                                                <li
                                                                                    key={`phase:${row.key}`}
                                                                                    className="rounded-md border border-amber-400/80 bg-amber-50/90 px-2 py-1.5 dark:border-amber-700/50 dark:bg-amber-950/20"
                                                                                >
                                                                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                                                                        <span className="font-semibold uppercase text-amber-950 dark:text-amber-200">
                                                                                            {row.phase.title}
                                                                                        </span>
                                                                                        <span className="text-[0.6rem] text-amber-800 dark:text-amber-100/70">
                                                                                            {row.phase.enemies.length} enemy
                                                                                            {row.phase.enemies.length === 1 ? "" : " groups"}
                                                                                        </span>
                                                                                    </div>
                                                                                    {row.phase.strategy.length > 0 && (
                                                                                        <p className="mt-1 text-[0.65rem] text-stone-800 dark:text-amber-50/85">
                                                                                            {row.phase.strategy.join(" ")}
                                                                                        </p>
                                                                                    )}
                                                                                </li>
                                                                            );
                                                                        }

                                                                        const enemy = row.enemy;
                                                                        const loadout = resolveEnemyLoadout(enemy.abilities);
                                                                        const equip = resolveEnemyEquipment(enemy.equipment) ?? [];
                                                                        const meta = getEnemyMetaForJob(enemy.job);

                                                                        const hasAbilities = Boolean(
                                                                            loadout &&
                                                                                ((loadout.A1 &&
                                                                                    (loadout.A1.abilities.length > 0 ||
                                                                                        Boolean(loadout.A1.setName))) ||
                                                                                    (loadout.A2 &&
                                                                                        (loadout.A2.abilities.length > 0 ||
                                                                                            Boolean(loadout.A2.setName))) ||
                                                                                    loadout.R ||
                                                                                    loadout.P),
                                                                        );

                                                                        const hasEquipment = equip.length > 0;

                                                                        const hasAffinities =
                                                                            (meta?.absorb?.length ?? 0) > 0 ||
                                                                            (meta?.immune?.length ?? 0) > 0 ||
                                                                            (meta?.half?.length ?? 0) > 0 ||
                                                                            (meta?.weak?.length ?? 0) > 0;

                                                                        const hasEnemyDetails =
                                                                            hasAffinities ||
                                                                            hasAbilities ||
                                                                            hasEquipment;

                                                                        const quantity = enemy.quantity ?? 1;

                                                                        const enemyKey = `${mission.id}:${row.key}`;
                                                                        const isEnemyOpen = openEnemies[enemyKey] ?? false;
                                                                        const enemyDisplayName = getEnemyDisplayName(
                                                                            enemy,
                                                                            `Enemy ${idx + 1}`,
                                                                        );
                                                                        const showRacePill =
                                                                            !!enemy.race &&
                                                                            !enemyDisplayName.includes(enemy.race);
                                                                        const showJobPill =
                                                                            !!enemy.job &&
                                                                            !enemyDisplayName.includes(enemy.job);

                                                                        const showDetails =
                                                                            isEnemyOpen &&
                                                                            hasEnemyDetails;

                                                                        return (
                                                                            <li
                                                                                key={enemyKey}
                                                                                className="rounded-md border border-stone-300 bg-white px-2 py-1.5 dark:border-zinc-800/80 dark:bg-zinc-950/50"
                                                                            >
                                                                                {/* Header row: name, race, job, quantity, notes, toggle */}
                                                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                                                        <span className="font-semibold text-stone-950 dark:text-zinc-50">
                                                                                            {enemyDisplayName}
                                                                                        </span>

                                                                                        {showRacePill && (
                                                                                            <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                                                                                {enemy.race}
                                                                                            </span>
                                                                                        )}

                                                                                        {showJobPill && (
                                                                                            <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                                                                                {enemy.job}
                                                                                            </span>
                                                                                        )}

                                                                                        {quantity > 1 && (
                                                                                            <span className="inline-flex items-center rounded-full border border-stone-300 px-1.5 py-px text-[0.6rem] uppercase text-stone-700 dark:border-zinc-700/80 dark:text-zinc-300">
                                                                                                ×{quantity}
                                                                                            </span>
                                                                                        )}

                                                                                        {enemy.notes && (
                                                                                            <span className="text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                                                                {enemy.notes}
                                                                                            </span>
                                                                                        )}
                                                                                    </div>

                                                                                    {hasEnemyDetails && (
                                                                                        <button
                                                                                            type="button"
                                                                                            aria-expanded={isEnemyOpen}
                                                                                            onClick={(e) => {
                                                                                                e.stopPropagation();
                                                                                                setOpenEnemies((prev) => ({
                                                                                                    ...prev,
                                                                                                    [enemyKey]: !isEnemyOpen,
                                                                                                }));
                                                                                            }}
                                                                                            className="inline-flex min-h-11 sm:min-h-9 items-center gap-1 rounded px-1.5 py-0.5 text-[0.65rem] font-medium text-stone-600 transition-colors hover:bg-stone-200/70 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-emerald-300"
                                                                                        >
                                                                                            <span>
                                                                                                {hasAbilities || hasEquipment
                                                                                                    ? isEnemyOpen
                                                                                                        ? "Hide loadout"
                                                                                                        : "Show loadout"
                                                                                                    : isEnemyOpen
                                                                                                      ? "Hide affinities"
                                                                                                      : "Show affinities"}
                                                                                            </span>
                                                                                            {renderChevron(isEnemyOpen)}
                                                                                        </button>
                                                                                    )}
                                                                                </div>

                                                                                {/* Bestiary description (always visible) */}
                                                                                {meta?.description && (
                                                                                    <div className="mt-0.5 text-[0.65rem] text-stone-700 dark:text-zinc-300">
                                                                                        {meta.description}
                                                                                    </div>
                                                                                )}

                                                                                {/* Details: affinities + abilities + equipment (only when enemy is expanded) */}
                                                                                {showDetails && (
                                                                                    <div className="mt-1.5 space-y-1.25">
                                                                                        {/* Affinities – same styling as MissionCard, only when expanded */}
                                                                                        {hasAffinities && (
                                                                                            <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[0.65rem] text-stone-700 dark:text-zinc-300">
                                                                                                {(meta?.absorb?.length ?? 0) > 0 && (
                                                                                                    <div>
                                                                                                        <span className="text-stone-600 dark:text-zinc-400">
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
                                                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                                                            Weak:
                                                                                                        </span>{" "}
                                                                                                        <span className="font-medium">
                                                                                                            {meta!.weak!.join(", ")}
                                                                                                        </span>
                                                                                                    </div>
                                                                                                )}
                                                                                            </div>
                                                                                        )}

                                                                                        {(hasAbilities || hasEquipment) && (
                                                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                                                                {/* ───────── ABILITIES COLUMN ───────── */}
                                                                                                {hasAbilities && loadout && (
                                                                                                    <div className="space-y-1.5">
                                                                                                        <div className="font-semibold text-stone-800 dark:text-zinc-200">
                                                                                                            Abilities
                                                                                                        </div>

                                                                                                        {/* A1 */}
                                                                                                        {loadout.A1 && (
                                                                                                            <div
                                                                                                                className="space-y-0.5 rounded-md border border-stone-300 bg-[#faf5ea]/75 p-2 dark:border-zinc-800/80 dark:bg-zinc-950/50"
                                                                                                            >
                                                                                                                <div className="font-medium">
                                                                                                                    A1: {loadout.A1.setName}
                                                                                                                </div>
                                                                                                                {loadout.A1
                                                                                                                    .setDescription && (
                                                                                                                    <div className="text-stone-700 dark:text-zinc-300">
                                                                                                                        {
                                                                                                                            loadout.A1
                                                                                                                                .setDescription
                                                                                                                        }
                                                                                                                    </div>
                                                                                                                )}
                                                                                                                {loadout.A1.abilities.length > 0 && (
                                                                                                                    <ul className="list-disc list-inside space-y-0.5">
                                                                                                                        {loadout.A1.abilities.map(
                                                                                                                            (ab) => {
                                                                                                                                const abilityMeta = ABILITIES[ab.id];
                                                                                                                                const isBlueMagic = abilityMeta?.blueMagic === true;
                                                                                                                                const abDesc = formatAbilityDescription(ab.description);
                                                                                                                                return (
                                                                                                                                    <li key={ab.id}>
                                                                                                                                        <span className="font-medium">
                                                                                                                                            {ab.name}
                                                                                                                                        </span>
                                                                                                                                        {isBlueMagic && (
                                                                                                                                            <span className="ml-1.5 inline-flex items-center rounded-full border border-sky-500/80 bg-sky-100 px-1.5 py-px text-[0.55rem] font-semibold uppercase text-sky-900 dark:border-blue-500/70 dark:bg-blue-900/40 dark:text-blue-200">
                                                                                                                                                Blue Magic
                                                                                                                                            </span>
                                                                                                                                        )}
                                                                                                                                        {abDesc && (
                                                                                                                                            <span className="text-stone-700 dark:text-zinc-300">
                                                                                                                                                {": "}
                                                                                                                                                {abDesc}
                                                                                                                                            </span>
                                                                                                                                        )}
                                                                                                                                    </li>
                                                                                                                                );
                                                                                                                            },
                                                                                                                        )}
                                                                                                                    </ul>
                                                                                                                )}
                                                                                                            </div>
                                                                                                        )}

                                                                                                        {/* A2 */}
                                                                                                        {loadout.A2 && (
                                                                                                            <div className="space-y-0.5 rounded-md border border-stone-300 bg-[#faf5ea]/75 p-2 dark:border-zinc-800/80 dark:bg-zinc-950/50">
                                                                                                                <div className="font-medium">
                                                                                                                    A2: {loadout.A2.setName}
                                                                                                                </div>
                                                                                                                {loadout.A2.setDescription && (
                                                                                                                    <div className="text-stone-700 dark:text-zinc-300">
                                                                                                                        {loadout.A2.setDescription}
                                                                                                                    </div>
                                                                                                                )}
                                                                                                                {loadout.A2.abilities.length > 0 && (
                                                                                                                    <ul className="list-disc list-inside space-y-0.5">
                                                                                                                        {loadout.A2.abilities.map(
                                                                                                                            (ab) => {
                                                                                                                                const abilityMeta = ABILITIES[ab.id];
                                                                                                                                const isBlueMagic = abilityMeta?.blueMagic === true;
                                                                                                                                const abDesc = formatAbilityDescription(ab.description);
                                                                                                                                return (
                                                                                                                                    <li key={ab.id}>
                                                                                                                                        <span className="font-medium">
                                                                                                                                            {ab.name}
                                                                                                                                        </span>
                                                                                                                                        {isBlueMagic && (
                                                                                                                                            <span className="ml-1.5 inline-flex items-center rounded-full border border-sky-500/80 bg-sky-100 px-1.5 py-px text-[0.55rem] font-semibold uppercase text-sky-900 dark:border-blue-500/70 dark:bg-blue-900/40 dark:text-blue-200">
                                                                                                                                                Blue Magic
                                                                                                                                            </span>
                                                                                                                                        )}
                                                                                                                                        {abDesc && (
                                                                                                                                            <span className="text-stone-700 dark:text-zinc-300">
                                                                                                                                                {": "}
                                                                                                                                                {abDesc}
                                                                                                                                            </span>
                                                                                                                                        )}
                                                                                                                                    </li>
                                                                                                                                );
                                                                                                                            },
                                                                                                                        )}
                                                                                                                    </ul>
                                                                                                                )}
                                                                                                            </div>
                                                                                                        )}

                                                                                                        {/* R */}
                                                                                                        {loadout.R && (
                                                                                                            <div className="rounded-md border border-stone-300 bg-[#faf5ea]/75 p-2 dark:border-zinc-800/80 dark:bg-zinc-950/50">
                                                                                                                <span className="font-medium">
                                                                                                                    R: {loadout.R.name}
                                                                                                                </span>
                                                                                                                {formatAbilityDescription(loadout.R.description) && (
                                                                                                                    <span className="text-stone-700 dark:text-zinc-300">
                                                                                                                        {": "}
                                                                                                                        {formatAbilityDescription(loadout.R.description)}
                                                                                                                    </span>
                                                                                                                )}
                                                                                                            </div>
                                                                                                        )}

                                                                                                        {/* P */}
                                                                                                        {loadout.P && (
                                                                                                            <div className="rounded-md border border-stone-300 bg-[#faf5ea]/75 p-2 dark:border-zinc-800/80 dark:bg-zinc-950/50">
                                                                                                                <span className="font-medium">
                                                                                                                    P: {loadout.P.name}
                                                                                                                </span>
                                                                                                                {formatAbilityDescription(loadout.P.description) && (
                                                                                                                    <span className="text-stone-700 dark:text-zinc-300">
                                                                                                                        {": "}
                                                                                                                        {formatAbilityDescription(loadout.P.description)}
                                                                                                                    </span>
                                                                                                                )}
                                                                                                            </div>
                                                                                                        )}
                                                                                                    </div>
                                                                                                )}

                                                                                                {/* ───────── EQUIPMENT COLUMN ───────── */}
                                                                                                {hasEquipment && (
                                                                                                    <div className="space-y-1">
                                                                                                        <div className="font-semibold text-stone-800 dark:text-zinc-200">
                                                                                                            Equipment
                                                                                                        </div>

                                                                                                        <ul className="space-y-1">
                                                                                                            {equip.map((item) => (
                                                                                                                <li
                                                                                                                    key={`${item.slot}:${item.id}`}
                                                                                                                    className="space-y-0.5 rounded-md border border-stone-300 bg-[#faf5ea]/75 p-1.5 dark:border-zinc-800/80 dark:bg-zinc-950/50"
                                                                                                                >
                                                                                                                    <div>
                                                                                                                        <span className="font-medium">
                                                                                                                            Slot{" "}
                                                                                                                            {
                                                                                                                                item.slot
                                                                                                                            }
                                                                                                                            :
                                                                                                                        </span>{" "}
                                                                                                                        <span>
                                                                                                                            {
                                                                                                                                item.name
                                                                                                                            }
                                                                                                                        </span>
                                                                                                                        {item.category && (
                                                                                                                            <span className="ml-1 text-stone-600 dark:text-zinc-400">
                                                                                                                                (
                                                                                                                                {
                                                                                                                                    item.category
                                                                                                                                }
                                                                                                                                )
                                                                                                                            </span>
                                                                                                                        )}
                                                                                                                    </div>

                                                                                                                    {item.description && (
                                                                                                                        <div className="text-stone-600 dark:text-zinc-400">
                                                                                                                            {
                                                                                                                                item.description
                                                                                                                            }
                                                                                                                        </div>
                                                                                                                    )}

                                                                                                                    {item.teaches && (
                                                                                                                        <div className="ml-3 text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                                                                                            <div className="font-medium text-stone-700 dark:text-zinc-300">
                                                                                                                                Teaches:
                                                                                                                            </div>
                                                                                                                            <ul className="list-disc list-inside">
                                                                                                                                {Object.entries(
                                                                                                                                    item.teaches,
                                                                                                                                ).map(
                                                                                                                                    ([
                                                                                                                                        job,
                                                                                                                                        abilityIds,
                                                                                                                                    ]) => {
                                                                                                                                        const display =
                                                                                                                                            abilityIds
                                                                                                                                                .map(
                                                                                                                                                    (
                                                                                                                                                        id,
                                                                                                                                                    ) => {
                                                                                                                                                        return getAbilityTeachingLabel(
                                                                                                                                                            job,
                                                                                                                                                            id,
                                                                                                                                                        );
                                                                                                                                                    },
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
                                                                                                                                                <span className="font-medium text-stone-900 dark:text-zinc-200">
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
                                                                                                                    )}
                                                                                                                </li>
                                                                                                            ))}
                                                                                                        </ul>
                                                                                                    </div>
                                                                                                )}
                                                                                            </div>
                                                                                        )}
                                                                                    </div>
                                                                                )}
                                                                            </li>
                                                                        );
                                                                    })}
                                                                </ul>
                                                            </CollapsibleSection>
                                                        )}
                                                        </div>
                                                    );

                                                    return (
                                                        <div className="space-y-2 border-t border-stone-200 px-2.5 pb-2.5 pt-2 dark:border-zinc-800/80">
                                                            {isFinaleMissionSpoilerGated ? (
                                                                <>
                                                                    <section className="rounded-md border border-indigo-300 bg-indigo-50/80 p-2.5 text-xs dark:border-indigo-700/70 dark:bg-indigo-950/35">
                                                                        <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-indigo-900 dark:text-indigo-200">
                                                                            <Shield
                                                                                aria-hidden="true"
                                                                                className="h-3.5 w-3.5 shrink-0"
                                                                            />
                                                                            <span>
                                                                                Finale
                                                                                Tactical
                                                                                Prep
                                                                                (Spoiler-Safe)
                                                                            </span>
                                                                        </div>
                                                                        {mission.law ? (
                                                                            <p className="mt-1.5 rounded border border-amber-300 bg-amber-50 px-2 py-1 text-[0.72rem] text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100">
                                                                                <span className="font-semibold">
                                                                                    Law:{" "}
                                                                                </span>
                                                                                {
                                                                                    mission.law
                                                                                }
                                                                            </p>
                                                                        ) : null}
                                                                        {finalePrepTips.length >
                                                                        0 ? (
                                                                            <ul className="mt-1.5 list-inside list-disc space-y-1 text-[0.72rem] text-stone-800 dark:text-zinc-200">
                                                                                {finalePrepTips.map(
                                                                                    (
                                                                                        tip,
                                                                                    ) => (
                                                                                        <li
                                                                                            key={
                                                                                                tip
                                                                                            }
                                                                                            className={
                                                                                                tip.startsWith(
                                                                                                    "Missable challenge cutoff:",
                                                                                                )
                                                                                                    ? "font-semibold text-rose-900 dark:text-rose-200"
                                                                                                    : undefined
                                                                                            }
                                                                                        >
                                                                                            {
                                                                                                tip
                                                                                            }
                                                                                        </li>
                                                                                    ),
                                                                                )}
                                                                            </ul>
                                                                        ) : null}
                                                                    </section>
                                                                    <details className="group rounded-md border border-stone-300 bg-white dark:border-zinc-700 dark:bg-[#141824]">
                                                                        <summary className="flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 text-xs font-semibold text-stone-900 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-100 dark:hover:bg-zinc-800/70 [&::-webkit-details-marker]:hidden">
                                                                            <span className="flex items-center gap-1.5">
                                                                                <EyeOff
                                                                                    aria-hidden="true"
                                                                                    className="h-3.5 w-3.5 shrink-0 text-indigo-700 dark:text-indigo-300"
                                                                                />
                                                                                <span>
                                                                                    Reveal
                                                                                    Finale
                                                                                    Objectives,
                                                                                    Enemies
                                                                                    &amp;
                                                                                    Narrative
                                                                                    (Spoiler)
                                                                                </span>
                                                                            </span>
                                                                            <ChevronDown
                                                                                aria-hidden="true"
                                                                                className="h-3.5 w-3.5 shrink-0 text-stone-600 transition-transform group-open:rotate-180 dark:text-zinc-300"
                                                                            />
                                                                        </summary>
                                                                        <div className="border-t border-stone-200 px-2.5 py-2 dark:border-zinc-800">
                                                                            {
                                                                                missionDetailSections
                                                                            }
                                                                        </div>
                                                                    </details>
                                                                </>
                                                            ) : (
                                                                missionDetailSections
                                                            )}
                                                        </div>
                                                    );
                                                })()}
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </>
                    )}

                    {/* CLAN TRIALS */}
                    {activeTab === "clan" && (
                        <>
                            {clanTrialsCount === 0 ? (
                                <p className="text-stone-600 dark:text-zinc-400">
                                    No Clan Trials match your search.
                                </p>
                            ) : (
                                <ul className="space-y-1.5">
                                    {visibleClanTrials.map(({ trial }) => {
                                        const isOpen =
                                            openClanTrials[trial.id] ?? false;
                                        const trackingEnabled = isScopeEnabled(
                                            "clanTrials",
                                            trial.id,
                                        );
                                        const completedTitles = trial.titles.filter(
                                            (title) =>
                                                checked[
                                                    `trial:${trial.id}:${title.title}`
                                                ],
                                        ).length;

                                        return (
                                            <li
                                                key={trial.id}
                                                className="overflow-hidden rounded-md border border-stone-300 bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60"
                                            >
                                                <button
                                                    type="button"
                                                    aria-controls={
                                                        isOpen
                                                            ? `global-clan-trial-${trial.id}`
                                                            : undefined
                                                    }
                                                    aria-expanded={isOpen}
                                                    onClick={() =>
                                                        setOpenClanTrials(
                                                            (current) => ({
                                                                ...current,
                                                                [trial.id]: !isOpen,
                                                            }),
                                                        )
                                                    }
                                                    className="flex min-h-11 w-full items-center justify-between gap-3 px-3 py-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-300"
                                                >
                                                    <span className="min-w-0">
                                                        <span className="block font-semibold text-stone-950 dark:text-zinc-50">
                                                            {trial.name}
                                                        </span>
                                                        <span className="mt-0.5 block text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                                                            Quest rank {trial.rank} |{" "}
                                                            {trial.location} |{" "}
                                                            {trial.law}
                                                        </span>
                                                    </span>
                                                    <span className="flex shrink-0 items-center gap-2 text-xs text-stone-600 dark:text-zinc-400">
                                                        {trackingEnabled
                                                            ? `${completedTitles}/${trial.titles.length}`
                                                            : trial.titles.length}
                                                        {renderChevron(isOpen)}
                                                    </span>
                                                </button>

                                                {isOpen ? (
                                                    <div
                                                        id={`global-clan-trial-${trial.id}`}
                                                        className="space-y-3 border-t border-stone-200 px-3 py-3 text-xs leading-relaxed text-stone-800 dark:border-zinc-800 dark:text-zinc-200"
                                                    >
                                                        <dl className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
                                                            <div className="flex justify-between gap-3">
                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                    Entry fee
                                                                </dt>
                                                                <dd className="font-medium">
                                                                    {trial.price}
                                                                </dd>
                                                            </div>
                                                            <div className="flex justify-between gap-3">
                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                    Time limit
                                                                </dt>
                                                                <dd className="font-medium">
                                                                    {trial.days} days
                                                                </dd>
                                                            </div>
                                                            <div className="flex justify-between gap-3">
                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                    Party limit
                                                                </dt>
                                                                <dd className="font-medium">
                                                                    {trial.members}
                                                                </dd>
                                                            </div>
                                                            <div className="flex justify-between gap-3">
                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                    Law rule
                                                                </dt>
                                                                <dd className="font-medium">
                                                                    {
                                                                        trial.lawRequirement
                                                                    }
                                                                </dd>
                                                            </div>
                                                            <div className="sm:col-span-2">
                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                    Unlock
                                                                </dt>
                                                                <dd className="font-medium text-stone-900 dark:text-zinc-200">
                                                                    {trial.unlock}
                                                                </dd>
                                                            </div>
                                                            <div className="sm:col-span-2">
                                                                <dt className="text-stone-600 dark:text-zinc-400">
                                                                    Required talents
                                                                </dt>
                                                                <dd className="font-medium text-stone-900 dark:text-zinc-200">
                                                                    {
                                                                        trial.requiredTalents
                                                                    }
                                                                </dd>
                                                            </div>
                                                        </dl>

                                                        <section className="border-l-2 border-cyan-600 pl-2.5 dark:border-cyan-700">
                                                            <h4 className="font-semibold uppercase text-cyan-800 dark:text-cyan-300">
                                                                Challenge
                                                            </h4>
                                                            <p className="mt-0.5 text-stone-700 dark:text-zinc-300">
                                                                {trial.challenge}
                                                            </p>
                                                        </section>

                                                        <section>
                                                            <h4 className="font-semibold uppercase text-stone-600 dark:text-zinc-400">
                                                                Title rewards and Clan Rank
                                                            </h4>
                                                            <ul className="mt-1 divide-y divide-stone-200 border-y border-stone-200 dark:divide-zinc-800 dark:border-zinc-800">
                                                                {trial.titles.map(
                                                                    (
                                                                        title,
                                                                        titleIndex,
                                                                    ) => {
                                                                        const progressKey = `trial:${trial.id}:${title.title}`;
                                                                        const titleComplete =
                                                                            !!checked[
                                                                                progressKey
                                                                            ];
                                                                        const header = (
                                                                            <>
                                                                                <span className="min-w-0 font-semibold text-stone-950 dark:text-zinc-100">
                                                                                    {
                                                                                        title.title
                                                                                    }
                                                                                </span>
                                                                                <span className="ml-auto shrink-0 text-right text-[0.68rem] text-stone-600 dark:text-zinc-400">
                                                                                    <span className="block font-semibold text-cyan-800 dark:text-cyan-300">
                                                                                        Clan rank{" "}
                                                                                        {getClanRankForTrialTitle(
                                                                                            trial.id,
                                                                                            titleIndex,
                                                                                        )}
                                                                                    </span>
                                                                                    <span className="block">
                                                                                        Tier{" "}
                                                                                        {titleIndex +
                                                                                            1}
                                                                                        /{
                                                                                            trial
                                                                                                .titles
                                                                                                .length
                                                                                        }
                                                                                    </span>
                                                                                </span>
                                                                            </>
                                                                        );

                                                                        return (
                                                                            <li
                                                                                key={
                                                                                    title.title
                                                                                }
                                                                                className="py-2.5"
                                                                            >
                                                                                {trackingEnabled ? (
                                                                                    <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-sm focus-within:ring-2 focus-within:ring-emerald-700 dark:focus-within:ring-emerald-300">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            checked={
                                                                                                titleComplete
                                                                                            }
                                                                                            onChange={(
                                                                                                event,
                                                                                            ) =>
                                                                                                setCheck(
                                                                                                    progressKey,
                                                                                                    event
                                                                                                        .target
                                                                                                        .checked,
                                                                                                )
                                                                                            }
                                                                                            className="h-5 w-5 shrink-0 rounded border-stone-400 accent-cyan-600 dark:border-zinc-600 dark:accent-cyan-500"
                                                                                        />
                                                                                        {
                                                                                            header
                                                                                        }
                                                                                    </label>
                                                                                ) : (
                                                                                    <div className="flex min-h-11 items-center gap-2">
                                                                                        {
                                                                                            header
                                                                                        }
                                                                                    </div>
                                                                                )}

                                                                                <div className="mt-1.5">
                                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                                        Talent shift
                                                                                    </span>
                                                                                    <ul className="mt-1 flex flex-wrap gap-1">
                                                                                        {title.talents
                                                                                            .split(
                                                                                                ",",
                                                                                            )
                                                                                            .map(
                                                                                                (
                                                                                                    value,
                                                                                                ) =>
                                                                                                    value.trim(),
                                                                                            )
                                                                                            .filter(
                                                                                                Boolean,
                                                                                            )
                                                                                            .map(
                                                                                                (
                                                                                                    value,
                                                                                                ) => (
                                                                                                    <li
                                                                                                        key={
                                                                                                            value
                                                                                                        }
                                                                                                        className="rounded-sm border border-stone-300 bg-stone-100/70 px-1.5 py-0.5 text-[0.68rem] font-medium text-stone-800 dark:border-zinc-700 dark:bg-transparent dark:text-zinc-200"
                                                                                                    >
                                                                                                        {
                                                                                                            value
                                                                                                        }
                                                                                                    </li>
                                                                                                ),
                                                                                            )}
                                                                                    </ul>
                                                                                </div>
                                                                                <dl className="mt-2 grid gap-x-5 gap-y-1 sm:grid-cols-2">
                                                                                    <div>
                                                                                        <dt className="text-stone-600 dark:text-zinc-400">
                                                                                            Privilege
                                                                                        </dt>
                                                                                        <dd className="font-medium">
                                                                                            {
                                                                                                title.privilege
                                                                                            }
                                                                                        </dd>
                                                                                    </div>
                                                                                    <div>
                                                                                        <dt className="text-stone-600 dark:text-zinc-400">
                                                                                            Discount
                                                                                        </dt>
                                                                                        <dd className="font-medium">
                                                                                            {
                                                                                                title.discount
                                                                                            }
                                                                                        </dd>
                                                                                    </div>
                                                                                    <div className="sm:col-span-2">
                                                                                        <dt className="text-stone-600 dark:text-zinc-400">
                                                                                            Objective
                                                                                        </dt>
                                                                                        <dd className="font-medium">
                                                                                            {
                                                                                                title.objective
                                                                                            }
                                                                                        </dd>
                                                                                    </div>
                                                                                </dl>
                                                                            </li>
                                                                        );
                                                                    },
                                                                )}
                                                            </ul>
                                                        </section>

                                                        {(trial.notes.length > 0 ||
                                                            trial.completionTips
                                                                .length > 0) && (
                                                            <div className="grid gap-3 sm:grid-cols-2">
                                                                {trial.notes.length >
                                                                    0 && (
                                                                    <section>
                                                                        <h4 className="font-semibold uppercase text-stone-600 dark:text-zinc-400">
                                                                            Notes
                                                                        </h4>
                                                                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-stone-700 dark:text-zinc-300">
                                                                            {trial.notes.map(
                                                                                (
                                                                                    note,
                                                                                ) => (
                                                                                    <li
                                                                                        key={
                                                                                            note
                                                                                        }
                                                                                    >
                                                                                        {
                                                                                            note
                                                                                        }
                                                                                    </li>
                                                                                ),
                                                                            )}
                                                                        </ul>
                                                                    </section>
                                                                )}
                                                                {trial
                                                                    .completionTips
                                                                    .length > 0 && (
                                                                    <section>
                                                                        <h4 className="font-semibold uppercase text-stone-600 dark:text-zinc-400">
                                                                            How to beat it
                                                                        </h4>
                                                                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-stone-700 dark:text-zinc-300">
                                                                            {trial.completionTips.map(
                                                                                (
                                                                                    tip,
                                                                                ) => (
                                                                                    <li
                                                                                        key={
                                                                                            tip
                                                                                        }
                                                                                    >
                                                                                        {
                                                                                            tip
                                                                                        }
                                                                                    </li>
                                                                                ),
                                                                            )}
                                                                        </ul>
                                                                    </section>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : null}
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </>
                    )}

                    {/* EQUIPMENT */}
                    {activeTab === "equipment" && (
                        <>
                            {equipmentCount === 0 ? (
                                <p className="text-stone-600 dark:text-zinc-400">
                                    No equipment matches your search.
                                </p>
                            ) : (
                                <ul className="space-y-1.5">
                                    {visibleEquipment.map(({ item }) => {
                                        const isOpen =
                                            openEquipment[item.id] ?? false;

                                        const statEntries =
                                            buildEquipmentStatEntries(item);
                                        const hasAnyStats =
                                            statEntries.length > 0;
                                        const subtypeLabel =
                                            buildSubtypeLabel(item);
                                        const halfDamage = item["half-damage"];

                                        const hasBasics =
                                            !!subtypeLabel ||
                                            !!item.bazaar_category ||
                                            item.price != null;

                                        const hasEffects =
                                            Boolean(item.immunity?.length) ||
                                            Boolean(item.absorb?.length) ||
                                            Boolean(halfDamage?.length) ||
                                            Boolean(item.status?.length) ||
                                            Boolean(item.element?.length) ||
                                            Boolean(item.weak?.length);

                                        const teaches = item.teaches;
                                        const hasTeaches =
                                            Boolean(teaches) &&
                                            Object.keys(teaches!).length > 0;

                                        const ruleDetails =
                                            buildRuleDetails(item);
                                        const hasRules =
                                            !!ruleDetails &&
                                            Object.keys(ruleDetails).length > 0;

                                        const hasRangeMovement =
                                            item.rangeMin != null ||
                                            item.rangeMax != null ||
                                            item.moveBonus != null ||
                                            item.jumpBonus != null;

                                        const hasAdditionalEffect = Boolean(
                                            item.additionalEffect,
                                        );
                                        const hasGenderRestriction = Boolean(
                                            item.gender,
                                        );

                                        const modules: {
                                            key: string;
                                            content: JSX.Element;
                                        }[] = [];

                                        if (hasBasics) {
                                            modules.push({
                                                key: "basics",
                                                content: (
                                                    <>
                                                        <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            BASICS
                                                        </h4>
                                                        <div className="space-y-1 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                            {subtypeLabel && (
                                                                <div className="flex justify-between gap-2">
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Category
                                                                    </span>
                                                                    <span className="font-medium text-right">
                                                                        {
                                                                            subtypeLabel
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {item.bazaar_category && (
                                                                <div className="flex justify-between gap-2">
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Bazaar
                                                                    </span>
                                                                    <span className="font-medium text-right">
                                                                        {
                                                                            item.bazaar_category
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {item.price !=
                                                                null && (
                                                                <div className="flex justify-between gap-2">
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Purchase
                                                                    </span>
                                                                    <span className="font-medium text-right">
                                                                        {item.price.toLocaleString()}{" "}
                                                                        gil
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </>
                                                ),
                                            });
                                        }

                                        if (hasAnyStats) {
                                            modules.push({
                                                key: "stats",
                                                content: (
                                                    <>
                                                        <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            STATS
                                                        </h4>
                                                        <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[0.7rem] text-stone-800 sm:grid-cols-3 sm:text-xs dark:text-zinc-200">
                                                            {statEntries.map(
                                                                (stat) => (
                                                                    <div
                                                                        key={
                                                                            stat.label
                                                                        }
                                                                    >
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            {
                                                                                stat.label
                                                                            }
                                                                            :
                                                                        </span>{" "}
                                                                        <span
                                                                            className={
                                                                                stat.isNegative
                                                                                    ? "font-semibold text-rose-700 dark:text-rose-300"
                                                                                    : "font-medium"
                                                                            }
                                                                        >
                                                                            {
                                                                                stat.value
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                ),
                                                            )}
                                                        </div>
                                                    </>
                                                ),
                                            });
                                        }

                                        if (hasEffects) {
                                            modules.push({
                                                key: "effects",
                                                content: (
                                                    <>
                                                        <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            EFFECTS
                                                        </h4>
                                                        <div className="space-y-1 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                            {item.immunity &&
                                                                item.immunity
                                                                    .length >
                                                                    0 && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Immunity:
                                                                        </span>{" "}
                                                                        <span className="font-medium">
                                                                            {item.immunity.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            {item.absorb &&
                                                                item.absorb
                                                                    .length >
                                                                    0 && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Absorb:
                                                                        </span>{" "}
                                                                        <span className="font-medium">
                                                                            {item.absorb.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            {halfDamage &&
                                                                halfDamage.length >
                                                                    0 && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Half
                                                                            damage:
                                                                        </span>{" "}
                                                                        <span className="font-medium">
                                                                            {halfDamage.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            {item.status &&
                                                                item.status
                                                                    .length >
                                                                    0 && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Status:
                                                                        </span>{" "}
                                                                        <span className="font-medium">
                                                                            {item.status.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            {item.element &&
                                                                item.element
                                                                    .length >
                                                                    0 && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Element:
                                                                        </span>{" "}
                                                                        <span className="font-medium">
                                                                            {item.element.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            {item.weak &&
                                                                item.weak
                                                                    .length >
                                                                    0 && (
                                                                    <div>
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            Weak to:
                                                                        </span>{" "}
                                                                        <span className="font-medium">
                                                                            {item.weak.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                        </div>
                                                    </>
                                                ),
                                            });
                                        }

                                        if (hasRules && ruleDetails) {
                                            modules.push({
                                                key: "rules",
                                                content: (
                                                    <>
                                                        <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            EQUIP RULES
                                                        </h4>
                                                        <div className="space-y-1 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                            {ruleDetails.jobs && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Jobs:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        {
                                                                            ruleDetails.jobs
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {ruleDetails.requiresPassives && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Requires:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        {
                                                                            ruleDetails.requiresPassives
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {ruleDetails.hands && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Hands:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        {
                                                                            ruleDetails.hands
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {ruleDetails.dualWield && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Dual
                                                                        Wield:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        {
                                                                            ruleDetails.dualWield
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {ruleDetails.incompatible && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Incompatible
                                                                        with:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        {
                                                                            ruleDetails.incompatible
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {ruleDetails.gender && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Gender:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        {
                                                                            ruleDetails.gender
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </>
                                                ),
                                            });
                                        }

                                        if (hasRangeMovement) {
                                            modules.push({
                                                key: "range",
                                                content: (
                                                    <>
                                                        <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            RANGE &amp; MOVEMENT
                                                        </h4>
                                                        <div className="space-y-1 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                            {item.rangeMin !=
                                                                null && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Range
                                                                        Min:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        {
                                                                            item.rangeMin
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {item.rangeMax !=
                                                                null && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Range
                                                                        Max:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        {
                                                                            item.rangeMax
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {item.moveBonus !=
                                                                null && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Move
                                                                        Bonus:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        +
                                                                        {
                                                                            item.moveBonus
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {item.jumpBonus !=
                                                                null && (
                                                                <div>
                                                                    <span className="text-stone-600 dark:text-zinc-400">
                                                                        Jump
                                                                        Bonus:
                                                                    </span>{" "}
                                                                    <span className="font-medium">
                                                                        +
                                                                        {
                                                                            item.jumpBonus
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </>
                                                ),
                                            });
                                        }

                                        if (hasAdditionalEffect) {
                                            modules.push({
                                                key: "additionalEffect",
                                                content: (
                                                    <>
                                                        <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            ADDITIONAL EFFECT
                                                        </h4>
                                                        <div className="text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                            {
                                                                item.additionalEffect
                                                            }
                                                        </div>
                                                    </>
                                                ),
                                            });
                                        }

                                        if (hasGenderRestriction) {
                                            modules.push({
                                                key: "gender",
                                                content: (
                                                    <>
                                                        <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            GENDER RESTRICTION
                                                        </h4>
                                                        <div className="text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                            {item.gender}
                                                        </div>
                                                    </>
                                                ),
                                            });
                                        }

                                        if (hasTeaches && teaches) {
                                            modules.push({
                                                key: "teaches",
                                                content: (
                                                    <>
                                                        <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                            TEACHES
                                                        </h4>
                                                        <ul className="space-y-0.5 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                            {Object.entries(
                                                                teaches,
                                                            ).map(
                                                                ([
                                                                    job,
                                                                    ids,
                                                                ]) => {
                                                                    const abilityLabels =
                                                                        ids.map(
                                                                            (
                                                                                id,
                                                                            ) =>
                                                                                getAbilityTeachingLabel(
                                                                                    job,
                                                                                    id,
                                                                                ),
                                                                        );
                                                                    return (
                                                                        <li
                                                                            key={
                                                                                job
                                                                            }
                                                                        >
                                                                            <span className="text-stone-600 dark:text-zinc-400">
                                                                                {
                                                                                    job
                                                                                }
                                                                                :
                                                                            </span>{" "}
                                                                            <span className="font-medium">
                                                                                {abilityLabels.join(
                                                                                    ", ",
                                                                                )}
                                                                            </span>
                                                                        </li>
                                                                    );
                                                                },
                                                            )}
                                                        </ul>
                                                    </>
                                                ),
                                            });
                                        }

                                        const hasAnyModules =
                                            modules.length > 0;
                                        const equipmentPanelId = `global-equipment-${item.id}`;

                                        const gridClass =
                                            modules.length <= 1
                                                ? "mt-2 grid grid-cols-1 gap-2.5 sm:gap-3"
                                                : "mt-2 grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3";

                                        return (
                                            <li
                                                key={item.id}
                                                className="rounded-md border border-stone-300 bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60"
                                            >
                                                <button
                                                    type="button"
                                                    aria-controls={
                                                        isOpen
                                                            ? equipmentPanelId
                                                            : undefined
                                                    }
                                                    aria-expanded={isOpen}
                                                    onClick={() =>
                                                        setOpenEquipment(
                                                            (prev) => ({
                                                                ...prev,
                                                                [item.id]:
                                                                    !isOpen,
                                                            }),
                                                        )
                                                    }
                                                    className="flex min-h-11 w-full items-center justify-between gap-2 px-2.5 py-2 text-left transition-colors hover:bg-stone-100/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700 dark:hover:bg-zinc-900/50 dark:focus-visible:ring-emerald-300"
                                                >
                                                    <div className="flex flex-col gap-0.5">
                                                        <span className="font-semibold text-stone-950 dark:text-zinc-50">
                                                            {item.name}
                                                        </span>
                                                        {subtypeLabel && (
                                                            <span className="text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                                {
                                                                    subtypeLabel
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="flex items-center gap-1 text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                        <span>
                                                            {isOpen
                                                                ? "Hide details"
                                                                : "Show details"}
                                                        </span>
                                                        {renderChevron(isOpen)}
                                                    </span>
                                                </button>

                                                {isOpen && (
                                                    <div
                                                        id={equipmentPanelId}
                                                        className="border-t border-stone-200 px-2.5 py-2 text-[0.7rem] text-stone-900 dark:border-zinc-800/80 dark:text-zinc-100"
                                                    >
                                                        {item.description && (
                                                            <p className="text-stone-700 dark:text-zinc-300">
                                                                {
                                                                    item.description
                                                                }
                                                            </p>
                                                        )}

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
                                                                                "rounded-lg border border-stone-300 bg-[#faf5ea]/75 px-3 py-2.5 sm:px-4 sm:py-3 dark:border-zinc-800/80 dark:bg-zinc-900/40" +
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
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </>
                    )}

                    {/* ABILITIES */}
                    {activeTab === "abilities" && (
                        <>
                            {abilitiesCount === 0 ? (
                                <p className="text-stone-600 dark:text-zinc-400">
                                    No abilities match your search.
                                </p>
                            ) : (
                                <ul className="space-y-1.5">
    {visibleAbilities.map(({ ability }) => {
        // Open/close state keyed by ability so there is only one row per ability
        const key = ability.id;
        const isOpen = openAbilities[key] ?? false;
        const abilityPanelId = `global-ability-${scopeSlug(key)}`;

        // Collect all sets this ability belongs to: primary + additional
        const allSetIds = [
            ability.setId,
            ...(ability.otherSetIds ?? []),
        ];

        const allSets = allSetIds
            .map((setId) => ABILITY_SETS[setId])
            .filter((s): s is AbilitySetMeta => !!s);
        const learningReferences = getAbilityJobReferences(ability.id);
        const blueReference = getBlueMagickReference(ability.id);

        return (
            <li
                key={key}
                className="rounded-md border border-stone-300 bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60"
            >
                <button
                    type="button"
                    aria-controls={isOpen ? abilityPanelId : undefined}
                    aria-expanded={isOpen}
                    onClick={() =>
                        setOpenAbilities((prev) => ({
                            ...prev,
                            [key]: !isOpen,
                        }))
                    }
                    className="flex min-h-11 w-full items-center justify-between gap-2 px-2.5 py-2 text-left transition-colors hover:bg-stone-100/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700 dark:hover:bg-zinc-900/50 dark:focus-visible:ring-emerald-300"
                >
                    <div className="flex flex-col gap-0.5">
                        <span className="font-semibold text-stone-950 dark:text-zinc-50">
                            {ability.name}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                            {/* All ability sets (primary + otherSetIds) */}
                            {allSets.map((s) => (
                                <span
                                    key={s.id}
                                    className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300"
                                >
                                    {s.name}
                                </span>
                            ))}

                            {ability.blueMagic && (
                                <span className="inline-flex items-center rounded-full border border-sky-500/80 bg-sky-100 px-1.5 py-px text-[0.6rem] font-semibold uppercase text-sky-900 dark:border-blue-500/70 dark:bg-blue-900/40 dark:text-blue-200">
                                    Blue Magic
                                </span>
                            )}
                            {learningReferences.length > 0 && (
                                <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                    {learningReferences.length} player {learningReferences.length === 1 ? "job" : "jobs"}
                                </span>
                            )}
                        </div>
                    </div>
                    <span className="flex items-center gap-1 text-[0.65rem] text-stone-600 dark:text-zinc-400">
                        <span>
                            {isOpen ? "Hide details" : "Show details"}
                        </span>
                        {renderChevron(isOpen)}
                    </span>
                </button>

                {isOpen && (
                    <div
                        id={abilityPanelId}
                        className="space-y-1.5 border-t border-stone-200 px-2.5 pb-2 pt-1.5 text-[0.7rem] text-stone-900 dark:border-zinc-800/80 dark:text-zinc-100"
                    >
                        {ability.description && (
                            <div className="space-y-0.5 text-stone-700 dark:text-zinc-300">
                                {Array.isArray(ability.description)
                                    ? ability.description.map((line, idx) => (
                                          <p key={idx}>{line}</p>
                                      ))
                                    : (
                                        <p>{ability.description}</p>
                                      )}
                            </div>
                        )}

                        {(ability.element ||
                            ability.inflicts ||
                            ability.immune) && (
                            <div className="flex flex-wrap gap-1">
                                {ability.element && (
                                    <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                        Element:{" "}
                                        {ability.element.join(", ")}
                                    </span>
                                )}
                                {ability.inflicts && (
                                    <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                        Inflicts:{" "}
                                        {ability.inflicts.join(", ")}
                                    </span>
                                )}
                                {ability.immune && (
                                    <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                        Grants immunity to:{" "}
                                        {ability.immune.join(", ")}
                                    </span>
                                )}
                            </div>
                        )}

                        {(ability.requires ||
                            ability.equipmentRequired) && (
                            <div className="space-y-0.5">
                                {ability.requires && (
                                    <div>
                                        <span className="text-stone-600 dark:text-zinc-400">
                                            Requires:
                                        </span>{" "}
                                        <span className="font-medium">
                                            {ability.requires.join(", ")}
                                        </span>
                                    </div>
                                )}
                                {ability.equipmentRequired && (
                                    <div>
                                        <span className="text-stone-600 dark:text-zinc-400">
                                            Req. equipment:
                                        </span>{" "}
                                        <span className="font-medium">
                                            {ability.equipmentRequired.join(
                                                ", ",
                                            )}
                                        </span>
                                    </div>
                                )}
                            </div>
                        )}

                        {learningReferences.length > 0 && (
                            <section className="border-t border-stone-200 pt-2 dark:border-zinc-800">
                                <h4 className="font-semibold uppercase text-stone-600 dark:text-zinc-400">
                                    Player learning
                                </h4>
                                <ul className="mt-1 space-y-1 border-l border-stone-300 pl-2.5 dark:border-zinc-700">
                                    {learningReferences.map(
                                        ({ job, reference }) => {
                                            const details = [
                                                reference.type,
                                                reference.type === "Action"
                                                    ? reference.mp == null
                                                        ? "No MP cost"
                                                        : `${reference.mp} MP`
                                                    : null,
                                                reference.range
                                                    ? `Range ${reference.range}`
                                                    : null,
                                                reference.ap != null
                                                    ? `${reference.ap} AP`
                                                    : ability.blueMagic
                                                      ? "Learned from monsters"
                                                      : "Not AP-mastered",
                                                !ability.blueMagic &&
                                                reference.item
                                                    ? `Teaching item: ${reference.item}`
                                                    : null,
                                            ].filter(Boolean);

                                            return (
                                                <li key={job}>
                                                    <span className="font-semibold text-stone-800 dark:text-zinc-200">
                                                        {job}
                                                    </span>
                                                    <span className="block text-stone-600 dark:text-zinc-400">
                                                        {details.join(" | ")}
                                                    </span>
                                                </li>
                                            );
                                        },
                                    )}
                                </ul>
                            </section>
                        )}

                        {blueReference && (
                            <section className="border-t border-stone-200 pt-2 dark:border-zinc-800">
                                <h4 className="font-semibold uppercase text-sky-800 dark:text-sky-300">
                                    Known monster sources
                                </h4>
                                <ul className="mt-1 grid list-disc gap-x-4 gap-y-0.5 pl-4 text-stone-700 sm:grid-cols-2 dark:text-zinc-300">
                                    {blueReference.sources.map((source) => (
                                        <li key={source}>{source}</li>
                                    ))}
                                </ul>
                                {blueReference.note ? (
                                    <p className="mt-1.5 border-l-2 border-amber-600 pl-2 text-amber-950 dark:border-amber-600/70 dark:text-amber-100">
                                        {blueReference.note}
                                    </p>
                                ) : null}
                            </section>
                        )}
                    </div>
                )}
            </li>
        );
    })}
</ul>
                                )}
                        </>
                    )}

                    {/* BESTIARY */}
                    {activeTab === "bestiary" && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-stone-200 bg-[#faf5ea]/80 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900/60">
                                <span className="text-stone-700 dark:text-zinc-300">
                                    {revealFinaleSpoilers
                                        ? "All 97 bestiary entries (including Rift finale bosses) are visible."
                                        : "Rift finale bosses are hidden while spoiler-safe mode is active."}
                                </span>
                                <label className="inline-flex min-h-11 sm:min-h-9 cursor-pointer items-center gap-2 rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-900 hover:bg-rose-100 focus-within:ring-2 focus-within:ring-rose-500 dark:border-rose-800/80 dark:bg-rose-950/40 dark:text-rose-200 dark:hover:bg-rose-900/50">
                                    <input
                                        type="checkbox"
                                        checked={revealFinaleSpoilers}
                                        disabled={finaleCleared}
                                        onChange={(e) =>
                                            setFinaleSpoilersPref(
                                                e.target.checked,
                                            )
                                        }
                                        className="h-4 w-4 rounded border-rose-400 accent-rose-600 dark:accent-rose-400"
                                    />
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
                                            ? "Finale bosses shown (EX-02 complete)"
                                            : "Show finale bosses (Spoiler)"}
                                    </span>
                                </label>
                            </div>
                            {bestiaryCount === 0 ? (
                                <p className="text-stone-600 dark:text-zinc-400">
                                    No bestiary entries match your search.
                                </p>
                            ) : (
                                <ul className="space-y-1.5">
                                    {visibleBestiary.map(
                                        ({
                                            enemy,
                                            family,
                                            blueMagickSpells,
                                        }) => {
                                            const isOpen =
                                                openBestiary[enemy.id] ?? false;
                                            const hasAffinities =
                                                (enemy.weak?.length ?? 0) > 0 ||
                                                (enemy.absorb?.length ?? 0) >
                                                    0 ||
                                                (enemy.immune?.length ?? 0) >
                                                    0 ||
                                                (enemy.half?.length ?? 0) > 0;

                                            return (
                                                <li
                                                    key={enemy.id}
                                                    className="rounded-md border border-stone-300 bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60"
                                                >
                                                    <button
                                                        type="button"
                                                        aria-expanded={isOpen}
                                                        onClick={() =>
                                                            setOpenBestiary(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    [enemy.id]:
                                                                        !isOpen,
                                                                }),
                                                            )
                                                        }
                                                        className="flex min-h-11 w-full items-center justify-between gap-2 px-2.5 py-2 text-left transition-colors hover:bg-stone-100/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700 dark:hover:bg-zinc-900/50 dark:focus-visible:ring-emerald-300"
                                                    >
                                                        <div className="flex min-w-0 flex-col gap-1">
                                                            <div className="flex flex-wrap items-center gap-1.5">
                                                                <span className="font-semibold text-stone-950 dark:text-zinc-50">
                                                                    {enemy.job}
                                                                </span>
                                                                <span className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 px-1.5 py-px text-[0.6rem] font-semibold uppercase text-stone-700 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                                                                    {family}
                                                                </span>
                                                                {blueMagickSpells.length >
                                                                0 ? (
                                                                    <span className="inline-flex items-center rounded-full border border-sky-500/80 bg-sky-100 px-1.5 py-px text-[0.6rem] font-semibold uppercase text-sky-900 dark:border-blue-500/70 dark:bg-blue-900/40 dark:text-blue-200">
                                                                        Blue
                                                                        Magick (
                                                                        {
                                                                            blueMagickSpells.length
                                                                        }
                                                                        )
                                                                    </span>
                                                                ) : null}
                                                            </div>
                                                            {hasAffinities ? (
                                                                <div className="flex flex-wrap gap-1 text-[0.65rem]">
                                                                    {enemy.weak
                                                                        ?.length ? (
                                                                        <span className="inline-flex items-center rounded-full border border-rose-400/80 bg-rose-50 px-1.5 py-px font-medium text-rose-900 dark:border-rose-500/60 dark:bg-rose-950/40 dark:text-rose-200">
                                                                            Weak:{" "}
                                                                            {enemy.weak.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    ) : null}
                                                                    {enemy.absorb
                                                                        ?.length ? (
                                                                        <span className="inline-flex items-center rounded-full border border-emerald-500/70 bg-emerald-50 px-1.5 py-px font-medium text-emerald-900 dark:border-emerald-500/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                                                                            Absorb:{" "}
                                                                            {enemy.absorb.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    ) : null}
                                                                    {enemy.immune
                                                                        ?.length ? (
                                                                        <span className="inline-flex items-center rounded-full border border-indigo-400/80 bg-indigo-50 px-1.5 py-px font-medium text-indigo-900 dark:border-indigo-500/60 dark:bg-indigo-950/40 dark:text-indigo-200">
                                                                            Immune:{" "}
                                                                            {enemy.immune.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    ) : null}
                                                                    {enemy.half
                                                                        ?.length ? (
                                                                        <span className="inline-flex items-center rounded-full border border-amber-500/70 bg-amber-50 px-1.5 py-px font-medium text-amber-950 dark:border-amber-500/60 dark:bg-amber-950/40 dark:text-amber-200">
                                                                            Halves:{" "}
                                                                            {enemy.half.join(
                                                                                ", ",
                                                                            )}
                                                                        </span>
                                                                    ) : null}
                                                                </div>
                                                            ) : null}
                                                        </div>
                                                        <span className="flex shrink-0 items-center gap-1 text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                            <span className="hidden sm:inline">
                                                                {isOpen
                                                                    ? "Hide details"
                                                                    : "Show details"}
                                                            </span>
                                                            {renderChevron(
                                                                isOpen,
                                                            )}
                                                        </span>
                                                    </button>

                                                    {isOpen ? (
                                                        <div className="space-y-2.5 border-t border-stone-200 px-3 py-2.5 text-xs leading-relaxed text-stone-800 dark:border-zinc-800/80 dark:text-zinc-200">
                                                            {enemy.description ? (
                                                                <p className="text-stone-700 dark:text-zinc-300">
                                                                    {
                                                                        enemy.description
                                                                    }
                                                                </p>
                                                            ) : null}

                                                            {hasAffinities ? (
                                                                <dl className="grid gap-2 rounded-md border border-stone-200 bg-[#faf5ea]/75 p-2.5 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/50">
                                                                    {enemy.weak
                                                                        ?.length ? (
                                                                        <div>
                                                                            <dt className="text-[0.65rem] font-semibold uppercase text-rose-800 dark:text-rose-300">
                                                                                Weaknesses
                                                                            </dt>
                                                                            <dd className="mt-0.5 font-medium text-stone-950 dark:text-zinc-100">
                                                                                {enemy.weak.join(
                                                                                    ", ",
                                                                                )}
                                                                            </dd>
                                                                        </div>
                                                                    ) : null}
                                                                    {enemy.absorb
                                                                        ?.length ? (
                                                                        <div>
                                                                            <dt className="text-[0.65rem] font-semibold uppercase text-emerald-800 dark:text-emerald-300">
                                                                                Absorbs
                                                                            </dt>
                                                                            <dd className="mt-0.5 font-medium text-stone-950 dark:text-zinc-100">
                                                                                {enemy.absorb.join(
                                                                                    ", ",
                                                                                )}
                                                                            </dd>
                                                                        </div>
                                                                    ) : null}
                                                                    {enemy.immune
                                                                        ?.length ? (
                                                                        <div>
                                                                            <dt className="text-[0.65rem] font-semibold uppercase text-indigo-800 dark:text-indigo-300">
                                                                                Immunities
                                                                            </dt>
                                                                            <dd className="mt-0.5 font-medium text-stone-950 dark:text-zinc-100">
                                                                                {enemy.immune.join(
                                                                                    ", ",
                                                                                )}
                                                                            </dd>
                                                                        </div>
                                                                    ) : null}
                                                                    {enemy.half
                                                                        ?.length ? (
                                                                        <div>
                                                                            <dt className="text-[0.65rem] font-semibold uppercase text-amber-900 dark:text-amber-300">
                                                                                Halves
                                                                            </dt>
                                                                            <dd className="mt-0.5 font-medium text-stone-950 dark:text-zinc-100">
                                                                                {enemy.half.join(
                                                                                    ", ",
                                                                                )}
                                                                            </dd>
                                                                        </div>
                                                                    ) : null}
                                                                </dl>
                                                            ) : (
                                                                <p className="text-stone-600 dark:text-zinc-400">
                                                                    No special
                                                                    elemental
                                                                    affinities.
                                                                </p>
                                                            )}

                                                            {blueMagickSpells.length >
                                                            0 ? (
                                                                <section className="rounded-md border border-sky-300 bg-sky-50/75 p-2.5 dark:border-sky-800/70 dark:bg-sky-950/25">
                                                                    <h4 className="text-[0.68rem] font-semibold uppercase text-sky-900 dark:text-sky-300">
                                                                        Learnable
                                                                        Blue
                                                                        Magick
                                                                    </h4>
                                                                    <ul className="mt-1.5 space-y-2">
                                                                        {blueMagickSpells.map(
                                                                            (
                                                                                spell,
                                                                            ) => (
                                                                                <li
                                                                                    key={
                                                                                        spell.abilityId
                                                                                    }
                                                                                    className="flex flex-col gap-1 border-t border-sky-200/80 pt-1.5 first:border-t-0 first:pt-0 sm:flex-row sm:items-start sm:justify-between dark:border-sky-900/60"
                                                                                >
                                                                                    <div className="min-w-0">
                                                                                        <p className="font-semibold text-stone-950 dark:text-zinc-100">
                                                                                            {
                                                                                                spell.name
                                                                                            }
                                                                                        </p>
                                                                                        {spell
                                                                                            .description
                                                                                            .length >
                                                                                        0 ? (
                                                                                            <p className="text-stone-700 dark:text-zinc-300">
                                                                                                {spell.description.join(
                                                                                                    " ",
                                                                                                )}
                                                                                            </p>
                                                                                        ) : null}
                                                                                        {spell.note ? (
                                                                                            <p className="mt-1 border-l-2 border-amber-600 pl-2 text-amber-950 dark:border-amber-500/70 dark:text-amber-100">
                                                                                                {
                                                                                                    spell.note
                                                                                                }
                                                                                            </p>
                                                                                        ) : null}
                                                                                    </div>
                                                                                    <button
                                                                                        type="button"
                                                                                        onClick={() =>
                                                                                            jumpToBlueMagickAbility(
                                                                                                spell,
                                                                                            )
                                                                                        }
                                                                                        className="inline-flex min-h-11 sm:min-h-9 shrink-0 items-center justify-center rounded-md border border-sky-600/70 bg-white px-2.5 py-1 text-[0.7rem] font-semibold text-sky-900 transition-colors hover:bg-sky-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:border-sky-500/70 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/60 dark:focus-visible:ring-sky-300"
                                                                                    >
                                                                                        View
                                                                                        in
                                                                                        Abilities
                                                                                    </button>
                                                                                </li>
                                                                            ),
                                                                        )}
                                                                    </ul>
                                                                </section>
                                                            ) : null}
                                                        </div>
                                                    ) : null}
                                                </li>
                                            );
                                        },
                                    )}
                                </ul>
                            )}
                        </>
                    )}

                    {/* BAZAAR */}
                    {activeTab === "bazaar" && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-stone-200 bg-[#faf5ea]/80 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900/60">
                                <span className="text-stone-700 dark:text-zinc-300">
                                    Matching Bazaar sets expand automatically
                                    when you search.
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setBazaarPanelQuery(query);
                                        jumpToAppView("collection");
                                    }}
                                    className="inline-flex min-h-11 sm:min-h-9 items-center rounded border border-emerald-500 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-950 transition-colors hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:border-emerald-600/80 dark:bg-emerald-950/50 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
                                >
                                    Open Gear &amp; Bazaar
                                </button>
                            </div>
                            {bazaarCount === 0 ? (
                                <p className="text-stone-600 dark:text-zinc-400">
                                    No bazaar recipes match your search.
                                </p>
                            ) : (
                                <div className="space-y-1.5">
                                    {filteredBazaarSections.map((section) => {
                                        const isOpenSection =
                                            Boolean(q) ||
                                            (openBazaarSections[
                                                section.section
                                            ] ??
                                                false);
                                        const sectionNote =
                                            BAZAAR_SECTION_NOTES[
                                                section.section
                                            ];
                                        const sectionPanelId = `global-bazaar-${scopeSlug(section.section)}`;

                                        return (
                                            <section
                                                key={section.section}
                                                className="rounded-md border border-stone-300 bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60"
                                            >
                                                <button
                                                    type="button"
                                                    aria-controls={
                                                        isOpenSection
                                                            ? sectionPanelId
                                                            : undefined
                                                    }
                                                    aria-expanded={
                                                        isOpenSection
                                                    }
                                                    onClick={() =>
                                                        setOpenBazaarSections(
                                                            (prev) => ({
                                                                ...prev,
                                                                [section.section]:
                                                                    !(
                                                                        prev[
                                                                            section
                                                                                .section
                                                                        ] ??
                                                                        Boolean(
                                                                            q,
                                                                        )
                                                                    ),
                                                            }),
                                                        )
                                                    }
                                                    className="flex min-h-11 w-full items-center justify-between gap-2 px-2.5 py-2 text-left transition-colors hover:bg-stone-100/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700 dark:hover:bg-zinc-900/50 dark:focus-visible:ring-emerald-300"
                                                >
                                                    <div className="flex flex-col gap-0.5">
                                                        <div className="flex flex-wrap items-center gap-1.5">
                                                            <span className="text-sm font-semibold text-stone-950 dark:text-zinc-50">
                                                                {
                                                                    section.section
                                                                }
                                                            </span>
                                                            {sectionNote ? (
                                                                <span className="inline-flex items-center gap-1 rounded-full border border-rose-300 bg-rose-100 px-1.5 py-px text-[0.6rem] font-semibold uppercase text-rose-800 dark:border-rose-700/70 dark:bg-rose-950/60 dark:text-rose-200">
                                                                    <AlertTriangle
                                                                        aria-hidden="true"
                                                                        className="h-3 w-3 shrink-0"
                                                                    />
                                                                    Note
                                                                </span>
                                                            ) : null}
                                                        </div>
                                                        <span className="text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                            {
                                                                section.recipes
                                                                    .length
                                                            }{" "}
                                                            recipe
                                                            {section.recipes
                                                                .length === 1
                                                                ? ""
                                                                : "s"}
                                                        </span>
                                                    </div>
                                                    <span className="flex items-center gap-1 text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                        <span>
                                                            {isOpenSection
                                                                ? "Hide"
                                                                : "Show"}
                                                        </span>
                                                        {renderChevron(
                                                            isOpenSection,
                                                        )}
                                                    </span>
                                                </button>

                                                {isOpenSection && (
                                                    <div
                                                        id={sectionPanelId}
                                                        className="border-t border-stone-200 px-2.5 py-2 text-[0.7rem] text-stone-900 dark:border-zinc-800/80 dark:text-zinc-100"
                                                    >
                                                        {sectionNote ? (
                                                            <p className="mb-2.5 rounded-md border border-amber-300 bg-amber-50/90 px-2.5 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-100">
                                                                {sectionNote}
                                                            </p>
                                                        ) : null}
                                                        <ul className="space-y-2.5">
                                                            {section.recipes.map(
                                                                ({ recipe }) => {
                                                                    const recipeNote =
                                                                        BAZAAR_RECIPE_NOTES[
                                                                            recipe
                                                                                .id
                                                                        ];
                                                                    const equipName =
                                                                        recipe.result.toLowerCase();
                                                                    const equip =
                                                                        EQUIPMENT_BY_NAME[
                                                                            equipName
                                                                        ] ??
                                                                        null;

                                                                    const subtypeLabel =
                                                                        equip &&
                                                                        buildSubtypeLabel(
                                                                            equip,
                                                                        );
                                                                    const ruleDetails =
                                                                        equip &&
                                                                        buildRuleDetails(
                                                                            equip,
                                                                        );
                                                                    const statEntries =
                                                                        equip &&
                                                                        buildEquipmentStatEntries(
                                                                            equip,
                                                                        );
                                                                    const hasStats =
                                                                        !!statEntries &&
                                                                        statEntries.length >
                                                                            0;
                                                                    const halfDamage =
                                                                        equip?.[
                                                                            "half-damage"
                                                                        ];
                                                                    const hasEffects =
                                                                        !!equip &&
                                                                        (Boolean(
                                                                            equip
                                                                                .immunity
                                                                                ?.length,
                                                                        ) ||
                                                                            Boolean(
                                                                                equip
                                                                                    .absorb
                                                                                    ?.length,
                                                                            ) ||
                                                                            Boolean(
                                                                                halfDamage?.length,
                                                                            ) ||
                                                                            Boolean(
                                                                                equip
                                                                                    .weak
                                                                                    ?.length,
                                                                            ) ||
                                                                            Boolean(
                                                                                equip
                                                                                    .element
                                                                                    ?.length,
                                                                            ) ||
                                                                            Boolean(
                                                                                equip
                                                                                    .status
                                                                                    ?.length,
                                                                            ) ||
                                                                            Boolean(
                                                                                equip.gender,
                                                                            ) ||
                                                                            Boolean(
                                                                                equip.additionalEffect,
                                                                            ));
                                                                    const hasRules =
                                                                        !!ruleDetails &&
                                                                        (ruleDetails.jobs ||
                                                                            ruleDetails.requiresPassives ||
                                                                            ruleDetails.hands ||
                                                                            ruleDetails.dualWield ||
                                                                            ruleDetails.incompatible ||
                                                                            ruleDetails.gender);
                                                                    const hasTeaches =
                                                                        !!equip?.teaches &&
                                                                        Object.keys(
                                                                            equip.teaches,
                                                                        )
                                                                            .length >
                                                                            0;

                                                                    const ruleEntries: {
                                                                        label: string;
                                                                        value: string;
                                                                    }[] = [];

                                                                    if (
                                                                        ruleDetails?.jobs
                                                                    ) {
                                                                        ruleEntries.push(
                                                                            {
                                                                                label: "Jobs",
                                                                                value: ruleDetails.jobs,
                                                                            },
                                                                        );
                                                                    }
                                                                    if (
                                                                        ruleDetails?.hands
                                                                    ) {
                                                                        ruleEntries.push(
                                                                            {
                                                                                label: "Hands",
                                                                                value: ruleDetails.hands,
                                                                            },
                                                                        );
                                                                    }
                                                                    if (
                                                                        ruleDetails?.dualWield
                                                                    ) {
                                                                        ruleEntries.push(
                                                                            {
                                                                                label: "Dual-wield",
                                                                                value: ruleDetails.dualWield,
                                                                            },
                                                                        );
                                                                    }
                                                                    if (
                                                                        ruleDetails?.requiresPassives
                                                                    ) {
                                                                        ruleEntries.push(
                                                                            {
                                                                                label: "Requires passive",
                                                                                value: ruleDetails.requiresPassives,
                                                                            },
                                                                        );
                                                                    }
                                                                    if (
                                                                        ruleDetails?.incompatible
                                                                    ) {
                                                                        ruleEntries.push(
                                                                            {
                                                                                label: "Incompatible",
                                                                                value: ruleDetails.incompatible,
                                                                            },
                                                                        );
                                                                    }
                                                                    if (
                                                                        ruleDetails?.gender
                                                                    ) {
                                                                        ruleEntries.push(
                                                                            {
                                                                                label: "Gender",
                                                                                value: ruleDetails.gender,
                                                                            },
                                                                        );
                                                                    }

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
                                                                        modules.push(
                                                                            {
                                                                                key: "basics",
                                                                                content:
                                                                                    (
                                                                                        <>
                                                                                            <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                                                                BASICS
                                                                                            </h4>
                                                                                            <dl className="space-y-1 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                                                                {subtypeLabel && (
                                                                                                    <div className="flex justify-between gap-2">
                                                                                                        <dt className="text-stone-600 dark:text-zinc-400">
                                                                                                            Category
                                                                                                        </dt>
                                                                                                        <dd className="font-medium text-right">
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
                                                                                                        <dd className="font-medium text-right">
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
                                                                                                        <dd className="font-medium text-right">
                                                                                                            {equip.price.toLocaleString()}{" "}
                                                                                                            gil
                                                                                                        </dd>
                                                                                                    </div>
                                                                                                )}
                                                                                            </dl>
                                                                                        </>
                                                                                    ),
                                                                            },
                                                                        );
                                                                    }

                                                                    if (
                                                                        equip &&
                                                                        hasStats &&
                                                                        statEntries
                                                                    ) {
                                                                        modules.push(
                                                                            {
                                                                                key: "stats",
                                                                                content:
                                                                                    (
                                                                                        <>
                                                                                            <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                                                                STATS
                                                                                            </h4>
                                                                                            <dl className="space-y-1 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                                                                {statEntries.map(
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
                                                                                                                        ? "font-semibold text-right text-rose-700 dark:text-rose-300"
                                                                                                                        : "font-medium text-right"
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
                                                                            },
                                                                        );
                                                                    }

                                                                    if (
                                                                        equip &&
                                                                        hasEffects
                                                                    ) {
                                                                        modules.push(
                                                                            {
                                                                                key: "effects",
                                                                                content:
                                                                                    (
                                                                                        <>
                                                                                            <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                                                                EFFECTS
                                                                                            </h4>
                                                                                            <dl className="space-y-1 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200">
                                                                                                {equip
                                                                                                    .immunity
                                                                                                    ?.length ? (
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
                                                                                                ) : null}
                                                                                                {equip
                                                                                                    .absorb
                                                                                                    ?.length ? (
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
                                                                                                ) : null}
                                                                                                {halfDamage?.length ? (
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
                                                                                                ) : null}
                                                                                                {equip
                                                                                                    .weak
                                                                                                    ?.length ? (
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
                                                                                                ) : null}
                                                                                                {equip
                                                                                                    .element
                                                                                                    ?.length ? (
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
                                                                                                ) : null}
                                                                                                {equip
                                                                                                    .status
                                                                                                    ?.length ? (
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
                                                                                                ) : null}
                                                                                                {equip.gender ? (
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
                                                                                                ) : null}
                                                                                                {equip.additionalEffect ? (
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
                                                                                                ) : null}
                                                                                            </dl>
                                                                                        </>
                                                                                    ),
                                                                            },
                                                                        );
                                                                    }

                                                                    if (
                                                                        equip &&
                                                                        hasRules &&
                                                                        ruleEntries.length >
                                                                            0
                                                                    ) {
                                                                        const useTwoColsRules =
                                                                            ruleEntries.length >
                                                                            3;
                                                                        const dlRulesClass =
                                                                            useTwoColsRules
                                                                                ? "grid grid-cols-2 gap-x-4 gap-y-1"
                                                                                : "space-y-1";

                                                                        modules.push(
                                                                            {
                                                                                key: "rules",
                                                                                content:
                                                                                    (
                                                                                        <>
                                                                                            <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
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
                                                                                                            className="flex justify-between gap-2 text-[0.7rem] text-stone-800 sm:text-xs dark:text-zinc-200"
                                                                                                        >
                                                                                                            <dt className="text-stone-600 dark:text-zinc-400">
                                                                                                                {
                                                                                                                    entry.label
                                                                                                                }
                                                                                                            </dt>
                                                                                                            <dd className="font-medium text-right">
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
                                                                            },
                                                                        );
                                                                    }

                                                                    if (
                                                                        equip &&
                                                                        hasTeaches &&
                                                                        equip.teaches
                                                                    ) {
                                                                        modules.push(
                                                                            {
                                                                                key: "teaches",
                                                                                content:
                                                                                    (
                                                                                        <>
                                                                                            <h4 className="mb-1.5 text-[0.7rem] font-semibold text-stone-600 sm:text-xs dark:text-zinc-400">
                                                                                                TEACHES
                                                                                            </h4>
                                                                                            <div className="mt-0.5 text-[0.7rem] text-stone-700 sm:text-xs dark:text-zinc-300">
                                                                                                <ul className="list-disc list-inside space-y-0.5">
                                                                                                    {Object.entries(
                                                                                                        equip.teaches,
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
                                                                                                                    <span className="font-semibold">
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
                                                                            },
                                                                        );
                                                                    }

                                                                    const hasAnyModules =
                                                                        modules.length >
                                                                        0;

                                                                    const gridClass =
                                                                        modules.length <=
                                                                        1
                                                                            ? "mt-2 grid grid-cols-1 gap-2.5 sm:gap-3"
                                                                            : "mt-2 grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3";

                                                                    return (
                                                                        <li
                                                                            key={
                                                                                recipe.id
                                                                            }
                                                                            className="flex flex-col gap-1.5 rounded-md border border-stone-300 bg-[#faf5ea]/60 px-2.5 py-2 dark:border-zinc-800/80 dark:bg-zinc-950/50"
                                                                        >
                                                                            <div>
                                                                                <div className="flex flex-wrap items-center gap-1.5">
                                                                                    <span className="font-semibold text-stone-950 dark:text-zinc-50">
                                                                                        {
                                                                                            recipe.result
                                                                                        }
                                                                                    </span>
                                                                                    {recipe.rank && (
                                                                                        <span className="inline-flex items-center rounded-full border border-emerald-600/70 bg-emerald-50 px-1.5 py-px text-[0.65rem] font-semibold uppercase text-emerald-900 dark:border-emerald-500/70 dark:bg-emerald-100/10 dark:text-emerald-300">
                                                                                            {
                                                                                                recipe.rank
                                                                                            }
                                                                                        </span>
                                                                                    )}
                                                                                    {isRepeatCraftResult(
                                                                                        recipe.result,
                                                                                    ) ? (
                                                                                        <RepeatCraftBadge />
                                                                                    ) : null}
                                                                                </div>
                                                                                {recipeNote ? (
                                                                                    <p className="mt-1.5 rounded border border-amber-300 bg-amber-50/90 px-2 py-1.5 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-100">
                                                                                        {
                                                                                            recipeNote
                                                                                        }
                                                                                    </p>
                                                                                ) : null}
                                                                                <div className="mt-1 text-[0.75rem] text-stone-600 dark:text-zinc-400">
                                                                                    Loot
                                                                                    Required:{" "}
                                                                                    <span className="font-medium text-stone-900 dark:text-zinc-200">
                                                                                        {Array.isArray(
                                                                                            recipe.loot,
                                                                                        )
                                                                                            ? recipe.loot.join(
                                                                                                  ", ",
                                                                                              )
                                                                                            : ""}
                                                                                    </span>
                                                                                </div>

                                                                                {equip && (
                                                                                    <>
                                                                                        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                                                                            {equip.description && (
                                                                                                <p className="text-[0.8rem] italic text-stone-800 dark:text-zinc-200">
                                                                                                    {
                                                                                                        equip.description
                                                                                                    }
                                                                                                </p>
                                                                                            )}
                                                                                            {subtypeLabel && (
                                                                                                <div className="text-[0.75rem] text-stone-600 sm:text-right dark:text-zinc-400">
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
                                                                                                                "rounded-lg border border-stone-300 bg-[#faf5ea]/75 px-3 py-2.5 sm:px-4 sm:py-3 dark:border-zinc-800/80 dark:bg-zinc-900/40" +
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
                                                                        </li>
                                                                    );
                                                                },
                                                            )}
                                                        </ul>
                                                    </div>
                                                )}
                                            </section>
                                        );
                                    })}
                                </div>
                            )}
                        </>
                    )}

                    {/* CONSUMABLES & LOOT */}
                    {activeTab === "items" && (
                        <>
                            {itemsCount === 0 ? (
                                <p className="text-stone-600 dark:text-zinc-400">
                                    No consumables or loot items match your search.
                                </p>
                            ) : (
                                <ul className="space-y-2">
                                    {visibleItems.map((record) => {
                                        if (record.kind === "consumable") {
                                            const { item } = record;
                                            return (
                                                <li
                                                    key={record.key}
                                                    className="rounded-md border border-stone-300 bg-white p-3 dark:border-zinc-800/80 dark:bg-zinc-950/60"
                                                >
                                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                                        <div className="flex flex-wrap items-center gap-1.5">
                                                            <span className="text-sm font-semibold text-stone-950 dark:text-zinc-50">
                                                                {item.name}
                                                            </span>
                                                            <span className="rounded-full border border-sky-300 bg-sky-50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase text-sky-900 dark:border-sky-700/70 dark:bg-sky-950/60 dark:text-sky-200">
                                                                Consumable • {item.category}
                                                            </span>
                                                        </div>
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            {item.shopPurchasable &&
                                                            item.price != null ? (
                                                                <span className="font-mono text-xs font-semibold text-stone-700 dark:text-zinc-300">
                                                                    {item.price.toLocaleString()} gil
                                                                </span>
                                                            ) : (
                                                                <span className="rounded-full border border-indigo-300 bg-indigo-50 px-2 py-0.5 text-[0.65rem] font-semibold text-indigo-900 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200">
                                                                    Reward / Special Only
                                                                </span>
                                                            )}
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    jumpToCodexItem(
                                                                        "consumable",
                                                                        item.name,
                                                                    )
                                                                }
                                                                className="inline-flex min-h-11 sm:min-h-9 items-center rounded border border-indigo-300 bg-indigo-50 px-2.5 py-1 text-[0.7rem] font-semibold text-indigo-900 transition-colors hover:bg-indigo-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200 dark:hover:bg-indigo-900/70"
                                                            >
                                                                Open Codex
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <p className="mt-1 text-xs font-medium text-stone-900 dark:text-zinc-100">
                                                        {item.effect}
                                                    </p>
                                                    {item.cures.length > 0 ? (
                                                        <p className="mt-1 text-[0.72rem] text-emerald-800 dark:text-emerald-300">
                                                            <span className="font-semibold">
                                                                Cures:{" "}
                                                            </span>
                                                            {item.cures.join(", ")}
                                                        </p>
                                                    ) : null}
                                                    <p className="mt-1 text-xs italic text-stone-600 dark:text-zinc-400">
                                                        {item.description}
                                                    </p>
                                                    <p className="mt-1 text-[0.72rem] text-stone-700 dark:text-zinc-300">
                                                        <span className="font-semibold text-stone-900 dark:text-zinc-100">
                                                            Acquisition:{" "}
                                                        </span>
                                                        {item.acquisition}
                                                    </p>
                                                </li>
                                            );
                                        }

                                        const { entry } = record;
                                        return (
                                            <li
                                                key={record.key}
                                                className="rounded-md border border-stone-300 bg-white p-3 dark:border-zinc-800/80 dark:bg-zinc-950/60"
                                            >
                                                <div className="flex flex-wrap items-start justify-between gap-2">
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        <span className="text-sm font-semibold text-stone-950 dark:text-zinc-50">
                                                            {entry.name}
                                                        </span>
                                                        <span className="rounded-full border border-stone-300 bg-stone-50 px-2 py-0.5 text-[0.65rem] font-semibold text-stone-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                                                            Loot • {entry.category}
                                                        </span>
                                                        {entry.rank ? (
                                                            <span className="rounded-full border border-indigo-300 bg-indigo-50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase text-indigo-900 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200">
                                                                Rank {entry.rank}
                                                            </span>
                                                        ) : null}
                                                        {entry.missable ? (
                                                            <span className="rounded-full border border-rose-400 bg-rose-50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase text-rose-900 dark:border-rose-700/70 dark:bg-rose-950/60 dark:text-rose-200">
                                                                Missable
                                                            </span>
                                                        ) : null}
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        {entry.bazaarRecipeIds
                                                            .length > 0 ? (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    jumpToBazaarForLoot(
                                                                        entry.name,
                                                                    )
                                                                }
                                                                className="inline-flex min-h-11 sm:min-h-9 items-center rounded border border-amber-300 bg-amber-50 px-2.5 py-1 text-[0.7rem] font-semibold text-amber-900 transition-colors hover:bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-200 dark:hover:bg-amber-900/70"
                                                            >
                                                                {
                                                                    entry
                                                                        .bazaarRecipeIds
                                                                        .length
                                                                }{" "}
                                                                Bazaar
                                                            </button>
                                                        ) : null}
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                jumpToCodexItem(
                                                                    "loot",
                                                                    entry.name,
                                                                )
                                                            }
                                                            className="inline-flex min-h-11 sm:min-h-9 items-center rounded border border-indigo-300 bg-indigo-50 px-2.5 py-1 text-[0.7rem] font-semibold text-indigo-900 transition-colors hover:bg-indigo-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200 dark:hover:bg-indigo-900/70"
                                                        >
                                                            Open Codex
                                                        </button>
                                                    </div>
                                                </div>
                                                <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
                                                    {entry.sourceNotes}
                                                </p>
                                                {entry.missionRewards.length >
                                                0 ? (
                                                    <p className="mt-1 text-[0.72rem] text-stone-700 dark:text-zinc-300">
                                                        <span className="font-semibold text-stone-900 dark:text-zinc-100">
                                                            Mission rewards:{" "}
                                                        </span>
                                                        {entry.missionRewards
                                                            .slice(0, 6)
                                                            .map(
                                                                (r) =>
                                                                    `${r.missionId} — ${r.missionName}`,
                                                            )
                                                            .join(", ")}
                                                        {entry.missionRewards
                                                            .length > 6
                                                            ? ` +${entry.missionRewards.length - 6} more`
                                                            : ""}
                                                    </p>
                                                ) : null}
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </>
                    )}

                    {/* RETRO ACHIEVEMENTS */}
                    {activeTab === "retros" && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-stone-200 bg-[#faf5ea]/80 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900/60">
                                <span className="text-stone-700 dark:text-zinc-300">
                                    {revealFinaleSpoilers
                                        ? "Finale boss names in challenge descriptions are visible."
                                        : "Finale boss names are masked while keeping Missable badges and mechanics visible."}
                                </span>
                                <button
                                    type="button"
                                    aria-pressed={revealFinaleSpoilers}
                                    disabled={finaleCleared}
                                    onClick={() =>
                                        setFinaleSpoilersPref(
                                            (current) => !current,
                                        )
                                    }
                                    className="inline-flex min-h-11 sm:min-h-9 items-center gap-1.5 rounded-md border border-indigo-300 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-900 transition-colors hover:bg-indigo-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-default disabled:opacity-80 dark:border-indigo-700/80 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-900/60"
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
                            {retrosCount === 0 ? (
                                <p className="text-stone-600 dark:text-zinc-400">
                                    No RetroAchievements match your search.
                                </p>
                            ) : (
                                <ul className="space-y-1.5">
                                    {visibleRetros.map((entry) => {
                                        const { key, ach } = entry;
                                        const isOpen =
                                            openRetros[key] ?? false;
                                        const isChecked =
                                            !!checked[`retro:${ach.id}`];
                                        const retroTrackingEnabled =
                                            isScopeEnabled(
                                                "retroAchievements",
                                                globalRetroScopeId(
                                                    ach as GlobalRetroAchievement,
                                                ),
                                            );
                                        const retroPanelId = `global-retro-${ach.id}`;

                                        return (
                                            <li
                                                key={key}
                                                className="rounded-md border border-stone-300 bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60"
                                            >
                                                <div className="flex items-stretch">
                                                    <button
                                                        type="button"
                                                        aria-controls={
                                                            isOpen
                                                                ? retroPanelId
                                                                : undefined
                                                        }
                                                        aria-expanded={isOpen}
                                                        onClick={() =>
                                                            setOpenRetros(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    [key]:
                                                                        !isOpen,
                                                                }),
                                                            )
                                                        }
                                                        className="flex min-h-11 min-w-0 flex-1 items-center justify-between gap-2 px-2.5 py-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700 dark:focus-visible:ring-amber-300"
                                                    >
                                                    <div className="flex flex-col gap-0.5 items-start">
                                                        <span className="font-semibold text-stone-950 dark:text-zinc-50">
                                                            {ach.name}
                                                        {ach.category && (
                                                            <span className="text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                                {" ("}{ach.category}{")"}
                                                            </span>
                                                        )}
                                                        </span>
                                                        <div className="flex flex-wrap items-center gap-1.5">
                                                            {ach.missable && (
                                                                <span className="inline-flex items-center rounded-full border border-rose-400 bg-rose-50 px-1.5 py-px text-[0.6rem] font-semibold uppercase text-rose-800 dark:border-rose-400/70 dark:bg-rose-500/10 dark:text-rose-300">
                                                                    Missable
                                                                </span>
                                                            )}
                                                            <span className="text-[0.72rem] text-stone-700 dark:text-zinc-300">
                                                                {maskFinaleBossNames(
                                                                    ach.id,
                                                                    ach.description,
                                                                    revealFinaleSpoilers,
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>
                                                        <span className="flex shrink-0 items-center gap-1 text-xs text-stone-600 dark:text-zinc-400">
                                                            <span className="hidden sm:inline">
                                                                {isOpen
                                                                    ? "Hide details"
                                                                    : "Show details"}
                                                            </span>
                                                            {renderChevron(isOpen)}
                                                        </span>
                                                    </button>
                                                    {retroTrackingEnabled ? (
                                                        <label className="flex min-w-11 cursor-pointer items-center justify-center border-l border-stone-200 px-3 focus-within:ring-2 focus-within:ring-inset focus-within:ring-emerald-700 dark:border-zinc-800 dark:focus-within:ring-emerald-300">
                                                            <input
                                                                type="checkbox"
                                                                aria-label={`Mark RetroAchievement ${ach.name} complete`}
                                                                className="h-5 w-5 rounded border-stone-400 text-emerald-600 focus:ring-emerald-500/70 dark:border-zinc-500 dark:text-emerald-500"
                                                                checked={isChecked}
                                                                onChange={(event) =>
                                                                    setCheck(
                                                                        `retro:${ach.id}`,
                                                                        event.target
                                                                            .checked,
                                                                    )
                                                                }
                                                            />
                                                        </label>
                                                    ) : null}
                                                </div>

                                                {isOpen && (
                                                    <div
                                                        id={retroPanelId}
                                                        className="space-y-1.5 border-t border-stone-200 px-2.5 pb-2 pt-1.5 dark:border-zinc-800/80"
                                                    >
                                                        <p className="text-[0.75rem] text-stone-700 dark:text-zinc-300">
                                                            {maskFinaleBossNames(
                                                                ach.id,
                                                                ach.description,
                                                                revealFinaleSpoilers,
                                                            )}
                                                        </p>
                                                        {ach.missable && (
                                                            <div className="text-[0.7rem] text-rose-800 dark:text-rose-300">
                                                                This RetroAchievement
                                                                is missable.
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </>
                    )}
                </div>
            </div>
        </dialog>
    );
}
