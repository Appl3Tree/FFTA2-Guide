import React from "react";
import {
    AlertTriangle,
    ChevronDown,
    FlaskConical,
    Hammer,
    MapPin,
    ShieldAlert,
    Sparkles,
    Sword,
} from "lucide-react";
import type { Enemy, BazaarRecipe } from "../../types/ffta2";
import type { EquipmentMeta } from "../../data/equipment/equipment";
import {
    getRepeatCraftCaveat,
    isRepeatCraftRecipe,
} from "../../data/bazaarRepeatCraft";
import { getAbilityTeachingLabel } from "../../utils/abilityPresentation";
import { resolveEnemyLoadout } from "../../utils/resolveAbilities";
import { resolveEnemyEquipment } from "../../utils/resolveEquipment";
import {
    buildEquipmentStatEntries,
    lookupBazaarRecipesByLoot,
    lookupBlueMagickForEnemy,
    lookupConsumable,
    lookupEquipment,
    lookupJobDetail,
    lookupLootSource,
    normalizeLookupKey,
    stripQuantityAnnotations,
    type BlueMagickMonsterSpell,
    type ConsumableItem,
    type JobDossierDetail,
    type LootSourceEntry,
} from "../../utils/missionDossierLookup";

function formatSubtype(item: EquipmentMeta): string {
    if (item.category === "Weapon" && item.weaponType) {
        return `Weapon — ${item.weaponType}`;
    }
    if (item.category === "Helmet" && item.helmetType) {
        return `Helmet — ${item.helmetType}`;
    }
    if (item.category === "Armor" && item.armorType) {
        return `Armor — ${item.armorType}`;
    }
    if (item.category === "Accessory" && item.accessoryType) {
        return `Accessory — ${item.accessoryType}`;
    }
    return item.category ?? "Equipment";
}

function EquipmentDossierBody({ item }: { item: EquipmentMeta }) {
    const statEntries = buildEquipmentStatEntries(item);
    const halfDamage = item["half-damage"];
    const hasAffinities =
        (item.immunity?.length ?? 0) > 0 ||
        (item.absorb?.length ?? 0) > 0 ||
        (halfDamage?.length ?? 0) > 0 ||
        (item.weak?.length ?? 0) > 0 ||
        (item.element?.length ?? 0) > 0 ||
        (item.status?.length ?? 0) > 0 ||
        !!item.gender ||
        !!item.additionalEffect;
    const teachesEntries = item.teaches ? Object.entries(item.teaches) : [];

    return (
        <div className="space-y-2 text-[0.72rem] leading-relaxed text-stone-800 dark:text-zinc-200">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-stone-900 dark:text-zinc-50">
                    {formatSubtype(item)}
                </span>
                {item.price != null ? (
                    <span className="font-mono text-[0.68rem] text-stone-600 dark:text-zinc-400">
                        {item.price.toLocaleString()} gil
                    </span>
                ) : null}
            </div>

            {item.description ? (
                <p className="italic text-stone-700 dark:text-zinc-300">
                    {item.description}
                </p>
            ) : null}

            {item.notes ? (
                <p className="text-stone-700 dark:text-zinc-300">{item.notes}</p>
            ) : null}

            {statEntries.length > 0 ? (
                <dl className="flex flex-wrap gap-x-3 gap-y-1 rounded border border-stone-200 bg-stone-50/90 px-2 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/70">
                    {statEntries.map((stat) => (
                        <div key={stat.label} className="inline-flex gap-1">
                            <dt className="text-stone-600 dark:text-zinc-400">
                                {stat.label}:
                            </dt>
                            <dd
                                className={
                                    stat.isNegative
                                        ? "font-semibold text-rose-700 dark:text-rose-300"
                                        : "font-semibold text-stone-900 dark:text-zinc-100"
                                }
                            >
                                {stat.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            ) : null}

            {hasAffinities ? (
                <dl className="space-y-0.5">
                    {item.immunity && item.immunity.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                            <dt className="font-semibold text-stone-600 dark:text-zinc-400">
                                Immune:
                            </dt>
                            <dd>{item.immunity.join(", ")}</dd>
                        </div>
                    ) : null}
                    {item.absorb && item.absorb.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                            <dt className="font-semibold text-emerald-800 dark:text-emerald-300">
                                Absorb:
                            </dt>
                            <dd>{item.absorb.join(", ")}</dd>
                        </div>
                    ) : null}
                    {halfDamage && halfDamage.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                            <dt className="font-semibold text-stone-600 dark:text-zinc-400">
                                Half:
                            </dt>
                            <dd>{halfDamage.join(", ")}</dd>
                        </div>
                    ) : null}
                    {item.weak && item.weak.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                            <dt className="font-semibold text-rose-800 dark:text-rose-300">
                                Weak:
                            </dt>
                            <dd>{item.weak.join(", ")}</dd>
                        </div>
                    ) : null}
                    {item.element && item.element.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                            <dt className="font-semibold text-stone-600 dark:text-zinc-400">
                                Element:
                            </dt>
                            <dd>{item.element.join(", ")}</dd>
                        </div>
                    ) : null}
                    {item.status && item.status.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                            <dt className="font-semibold text-stone-700 dark:text-stone-300">
                                Status:
                            </dt>
                            <dd>{item.status.join(", ")}</dd>
                        </div>
                    ) : null}
                    {item.gender ? (
                        <div className="flex flex-wrap gap-1">
                            <dt className="font-semibold text-stone-600 dark:text-zinc-400">
                                Gender:
                            </dt>
                            <dd>{item.gender}</dd>
                        </div>
                    ) : null}
                    {item.additionalEffect ? (
                        <div className="flex flex-wrap gap-1">
                            <dt className="font-semibold text-amber-800 dark:text-amber-300">
                                Effect:
                            </dt>
                            <dd>{item.additionalEffect}</dd>
                        </div>
                    ) : null}
                </dl>
            ) : null}

            {teachesEntries.length > 0 ? (
                <div>
                    <div className="font-semibold text-stone-700 dark:text-zinc-300">
                        Teaches
                    </div>
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-4">
                        {teachesEntries.map(([job, ids]) => (
                            <li key={job}>
                                <span className="font-semibold text-stone-900 dark:text-zinc-100">
                                    {job}:
                                </span>{" "}
                                {ids
                                    .map((abilityId) =>
                                        getAbilityTeachingLabel(job, abilityId),
                                    )
                                    .join(", ")}
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}
        </div>
    );
}

function BazaarLootBody({
    lootLabel,
    recipes,
}: {
    lootLabel: string;
    recipes: readonly BazaarRecipe[];
}) {
    const normalizedLoot = normalizeLookupKey(
        stripQuantityAnnotations(lootLabel),
    );

    return (
        <div className="space-y-1.5 text-[0.72rem] leading-relaxed text-stone-800 dark:text-zinc-200">
            <div className="flex items-center gap-1.5 font-semibold text-amber-900 dark:text-amber-200">
                <Hammer aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>
                    Used in {recipes.length} Bazaar recipe
                    {recipes.length === 1 ? "" : "s"}
                </span>
            </div>
            <ul className="space-y-1.5">
                {recipes.map((recipe) => {
                    const repeatCraft = isRepeatCraftRecipe(recipe);
                    const caveat = getRepeatCraftCaveat(recipe.id);
                    return (
                        <li
                            key={recipe.id}
                            className="rounded border border-stone-200 bg-stone-50/90 px-2 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/70"
                        >
                            <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-semibold text-stone-900 dark:text-zinc-50">
                                    {recipe.result}
                                </span>
                                <span className="rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium uppercase text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300">
                                    {recipe.rank}
                                </span>
                                {repeatCraft ? (
                                    <span
                                        title={caveat ?? "One copy stocked per submission; buy it, then submit again to restock."}
                                        className="rounded-sm border border-amber-500/40 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-[#784c10] dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200"
                                    >
                                        {caveat ? "1 stock · Unique Strawood" : "Repeat craft"}
                                    </span>
                                ) : null}
                                <span className="text-[0.66rem] text-stone-600 dark:text-zinc-400">
                                    {recipe.section}
                                </span>
                            </div>
                            <div className="mt-0.5 text-[0.68rem] text-stone-700 dark:text-zinc-300">
                                <span className="text-stone-600 dark:text-zinc-400">
                                    Loot:{" "}
                                </span>
                                {recipe.loot.map((ingredient, idx) => {
                                    const isCurrent =
                                        normalizeLookupKey(
                                            stripQuantityAnnotations(
                                                ingredient,
                                            ),
                                        ) === normalizedLoot;
                                    return (
                                        <React.Fragment
                                            key={`${recipe.id}:${ingredient}:${idx}`}
                                        >
                                            {idx > 0 ? ", " : null}
                                            <span
                                                className={
                                                    isCurrent
                                                        ? "font-semibold text-amber-900 underline decoration-amber-500/70 underline-offset-2 dark:text-amber-200"
                                                        : undefined
                                                }
                                            >
                                                {ingredient}
                                            </span>
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

function ConsumableDossierBody({ item }: { item: ConsumableItem }) {
    return (
        <div className="space-y-2 text-[0.72rem] leading-relaxed text-stone-800 dark:text-zinc-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                    <FlaskConical
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#9a6418] dark:text-[#d9a443]"
                    />
                    <span className="font-semibold text-stone-900 dark:text-stone-50">
                        Consumable — {item.category}
                    </span>
                </div>
                {item.shopPurchasable && item.price != null ? (
                    <span className="font-mono text-xs font-semibold text-stone-700 dark:text-stone-300">
                        {item.price.toLocaleString()} gil
                    </span>
                ) : (
                    <span className="inline-flex items-center rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300">
                        Reward / Special Only
                    </span>
                )}
            </div>

            <div className="rounded border border-stone-200 bg-stone-50/90 px-2 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/70">
                <span className="font-semibold text-stone-700 dark:text-zinc-300">
                    Effect:{" "}
                </span>
                <span>{item.effect}</span>
            </div>

            {item.cures.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1">
                    <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                        Cures:
                    </span>
                    {item.cures.map((status) => (
                        <span
                            key={status}
                            className="rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300"
                        >
                            {status}
                        </span>
                    ))}
                </div>
            ) : null}

            <p className="italic text-stone-700 dark:text-zinc-300">
                {item.description}
            </p>

            <p className="text-[0.68rem] text-stone-700 dark:text-zinc-300">
                <span className="font-semibold text-stone-800 dark:text-zinc-200">
                    Acquisition:{" "}
                </span>
                {item.acquisition}
            </p>
        </div>
    );
}

function LootSourceBody({ source }: { source: LootSourceEntry }) {
    const displayedRewards = source.missionRewards.slice(0, 6);
    const extraRewards = Math.max(
        0,
        source.missionRewards.length - displayedRewards.length,
    );

    return (
        <div className="space-y-1.5 rounded border border-stone-200/90 bg-stone-50/80 px-2.5 py-2 text-[0.72rem] leading-relaxed text-stone-800 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200">
            <div className="flex flex-wrap items-center gap-1.5">
                <MapPin
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[#9a6418] dark:text-[#d9a443]"
                />
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                    Where else to get it
                </span>
                <span className="rounded-sm border border-stone-300/90 bg-white px-1.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-zinc-700 dark:bg-[#1b1315] dark:text-stone-300">
                    {source.category}
                </span>
                {source.missable ? (
                    <span className="inline-flex items-center gap-1 rounded-sm border border-rose-300 bg-rose-50 px-1.5 py-0.5 text-[11px] font-medium uppercase text-rose-900 dark:border-rose-700/70 dark:bg-rose-950/55 dark:text-rose-200">
                        <AlertTriangle
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0"
                        />
                        Missable
                    </span>
                ) : null}
            </div>

            <p className="text-[0.7rem] text-stone-700 dark:text-zinc-300">
                {source.sourceNotes}
            </p>

            {displayedRewards.length > 0 ? (
                <div className="text-[0.68rem] text-stone-700 dark:text-zinc-300">
                    <span className="font-semibold text-stone-800 dark:text-zinc-200">
                        Mission rewards:{" "}
                    </span>
                    <span>
                        {displayedRewards
                            .map((r) => `${r.missionId} (${r.missionName})`)
                            .join(", ")}
                        {extraRewards > 0 ? ` +${extraRewards} more` : ""}
                    </span>
                </div>
            ) : null}
        </div>
    );
}

const RewardItemRow = React.memo(function RewardItemRow({
    entry,
    showBazaar = true,
}: {
    entry: string;
    showBazaar?: boolean;
}) {
    const [isOpen, setIsOpen] = React.useState(false);
    const equipment = lookupEquipment(entry);
    const consumable = equipment ? undefined : lookupConsumable(entry);
    const bazaarRecipes = showBazaar ? lookupBazaarRecipesByLoot(entry) : undefined;
    const recipeCount = bazaarRecipes?.length ?? 0;
    const lootSource =
        equipment || consumable || !showBazaar
            ? undefined
            : lookupLootSource(entry);
    const hasDossier =
        !!equipment ||
        !!consumable ||
        recipeCount > 0 ||
        !!lootSource;

    if (!hasDossier) {
        return (
            <li className="text-stone-800 dark:text-zinc-100">{entry}</li>
        );
    }

    return (
        <li>
            <details
                className="group rounded-md border border-stone-200/90 bg-[#fcfaf5] transition-colors open:border-amber-300/90 dark:border-zinc-800 dark:bg-zinc-900/60 dark:open:border-amber-700/60"
                onToggle={(event) => setIsOpen(event.currentTarget.open)}
            >
                <summary className="flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-2 py-1.5 text-left text-xs font-medium text-stone-900 hover:bg-stone-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-zinc-100 dark:hover:bg-zinc-800/70 sm:text-sm [&::-webkit-details-marker]:hidden">
                    <span className="flex min-w-0 flex-wrap items-center gap-1.5">
                        <span className="break-words">{entry}</span>
                        {equipment ? (
                            <span className="inline-flex items-center rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium uppercase text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300">
                                Gear
                            </span>
                        ) : null}
                        {consumable ? (
                            <span className="inline-flex items-center rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium uppercase text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300">
                                {consumable.category}
                            </span>
                        ) : null}
                        {lootSource && recipeCount === 0 ? (
                            <span className="inline-flex items-center rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium uppercase text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300">
                                {lootSource.category}
                            </span>
                        ) : null}
                        {lootSource?.missable ? (
                            <span className="inline-flex items-center rounded-sm border border-rose-300 bg-rose-50 px-1.5 py-0.5 text-[11px] font-medium uppercase text-rose-900 dark:border-rose-700/70 dark:bg-rose-950/55 dark:text-rose-200">
                                Missable
                            </span>
                        ) : null}
                        {recipeCount > 0 ? (
                            <span className="inline-flex items-center rounded-sm border border-amber-500/40 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-[#784c10] dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200">
                                {recipeCount} Bazaar {recipeCount === 1 ? "recipe" : "recipes"}
                            </span>
                        ) : null}
                    </span>
                    <ChevronDown
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-stone-500 transition-transform group-open:rotate-180 dark:text-zinc-400"
                    />
                </summary>
                {isOpen ? (
                    <div className="space-y-2.5 border-t border-stone-200/80 bg-white px-2.5 py-2 dark:border-zinc-800 dark:bg-[#0e111a]/90">
                        {equipment ? (
                            <EquipmentDossierBody item={equipment} />
                        ) : null}
                        {consumable ? (
                            <ConsumableDossierBody item={consumable} />
                        ) : null}
                        {bazaarRecipes && recipeCount > 0 ? (
                            <BazaarLootBody
                                lootLabel={entry}
                                recipes={bazaarRecipes}
                            />
                        ) : null}
                        {lootSource ? (
                            <LootSourceBody source={lootSource} />
                        ) : null}
                    </div>
                ) : null}
            </details>
        </li>
    );
});

export const InlineRewardItemDossiers = React.memo(
    function InlineRewardItemDossiers({
        entries,
        showBazaar = true,
    }: {
        entries: readonly string[];
        showBazaar?: boolean;
    }) {
        if (entries.length === 0) return null;

        return (
            <ul className="space-y-1.5">
                {entries.map((entry, index) => (
                    <RewardItemRow
                        key={`${entry}:${index}`}
                        entry={entry}
                        showBazaar={showBazaar}
                    />
                ))}
            </ul>
        );
    },
);

const JobDossierItem = React.memo(function JobDossierItem({
    jobLabel,
}: {
    jobLabel: string;
}) {
    const [isOpen, setIsOpen] = React.useState(false);
    const detail: JobDossierDetail | undefined = lookupJobDetail(jobLabel);

    if (!detail) {
        return (
            <span className="inline-flex items-center rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)] px-2.5 py-0.5 text-xs font-medium text-stone-800 dark:bg-[#271c1e] dark:text-stone-200">
                {jobLabel}
            </span>
        );
    }

    const prereqText = detail.prerequisites
        ? detail.prerequisites
        : detail.races.length === 1 && detail.races[0] === "Special"
          ? "Special character job"
          : "Base starting job (no prerequisites)";

    return (
        <details
            className="group rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)]/80 open:w-full dark:bg-[#23181a]"
            onToggle={(event) => setIsOpen(event.currentTarget.open)}
        >
            <summary className="inline-flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-stone-900 hover:bg-[#efe4ce] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:text-amber-50 dark:hover:bg-[#2c1e21] [&::-webkit-details-marker]:hidden">
                <span>{jobLabel}</span>
                <ChevronDown
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-stone-600 transition-transform group-open:rotate-180 dark:text-amber-300"
                />
            </summary>
            {isOpen ? (
                <div className="space-y-1.5 border-t border-[var(--rift-gold-soft)] bg-white px-3 py-2 text-xs leading-relaxed text-stone-800 dark:bg-[#191113] dark:text-stone-200">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-semibold text-stone-900 dark:text-zinc-50">
                            {detail.name}
                            {detail.races.length > 0 ? (
                                <span className="ml-1.5 font-normal text-stone-600 dark:text-zinc-400">
                                    ({detail.matchedRace ?? detail.races.join(" / ")})
                                </span>
                            ) : null}
                        </span>
                        {detail.abilityCount > 0 ? (
                            <span className="text-[0.68rem] text-stone-600 dark:text-zinc-400">
                                {detail.abilityCount} abilities
                            </span>
                        ) : null}
                    </div>
                    <div>
                        <span className="font-semibold text-stone-700 dark:text-zinc-300">
                            Unlock:{" "}
                        </span>
                        <span className="text-stone-800 dark:text-zinc-100">
                            {prereqText}
                        </span>
                    </div>
                    {detail.summary ? (
                        <p className="text-stone-700 dark:text-zinc-300">
                            {detail.summary}
                        </p>
                    ) : null}
                </div>
            ) : null}
        </details>
    );
});

export const InlineJobRequirementDossiers = React.memo(
    function InlineJobRequirementDossiers({
        jobs,
    }: {
        jobs: readonly string[];
    }) {
        if (jobs.length === 0) return null;

        return (
            <div className="mt-1 flex flex-wrap items-start gap-1.5">
                {jobs.map((job) => (
                    <JobDossierItem key={job} jobLabel={job} />
                ))}
            </div>
        );
    },
);

function BlueMagickSpellsSection({
    spells,
    specifiedLoadout,
}: {
    spells: readonly BlueMagickMonsterSpell[];
    specifiedLoadout: boolean;
}) {
    return (
        <div className="space-y-1.5 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)]/65 p-2.5 dark:bg-[#23181a]">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#784c10] dark:text-amber-200">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>{specifiedLoadout ? "Learnable Blue Magick" : "Possible Blue Magick"}</span>
            </div>
            {!specifiedLoadout ? (
                <p>Check this enemy’s commands; not every member of its species knows each spell.</p>
            ) : null}
            <ul className="space-y-2">
                {spells.map((spell) => (
                    <li
                        key={spell.abilityId}
                        className="rounded-sm border border-[var(--rift-gold-soft)] bg-white px-2.5 py-2 text-xs dark:bg-[#191113]"
                    >
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-stone-900 dark:text-stone-50">
                                {spell.name}
                            </span>
                            {spell.requiresControl ? (
                                <span className="inline-flex items-center gap-1 rounded-sm border border-amber-500/40 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-[#784c10] dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200">
                                    Beastmaster Control
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-1 rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300">
                                    Natural cast
                                </span>
                            )}
                            {spell.requiresReraise ? (
                                <span className="inline-flex items-center gap-1 rounded-sm border border-amber-500/40 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-[#784c10] dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200">
                                    Bring Reraise
                                </span>
                            ) : null}
                            {spell.mp != null ? (
                                <span className="font-mono text-[11px] text-stone-600 dark:text-stone-400">
                                    {spell.mp} MP
                                </span>
                            ) : null}
                            {spell.range ? (
                                <span className="font-mono text-[11px] text-stone-600 dark:text-stone-400">
                                    Range {spell.range}
                                </span>
                            ) : null}
                        </div>
                        {spell.description ? (
                            <p className="mt-1 text-stone-700 dark:text-stone-300">
                                {spell.description}
                            </p>
                        ) : null}
                        <p className="mt-1 font-medium text-stone-800 dark:text-amber-200/90">
                            {spell.learningNote}
                        </p>
                    </li>
                ))}
            </ul>
            <p className="text-xs text-stone-600 dark:text-stone-400">
                Requires the <span className="font-semibold">Learn</span> passive
                (mastered from Light Saber).
            </p>
        </div>
    );
}

export const InlineEnemyLoadoutDossier = React.memo(
    function InlineEnemyLoadoutDossier({
        enemy,
        showBlueMagick = true,
    }: {
        enemy: Enemy;
        showBlueMagick?: boolean;
    }) {
        const [isOpen, setIsOpen] = React.useState(false);

        const loadout = React.useMemo(
            () => resolveEnemyLoadout(enemy.abilities),
            [enemy.abilities],
        );
        const equipment = React.useMemo(
            () => resolveEnemyEquipment(enemy.equipment),
            [enemy.equipment],
        );
        const blueMagick = React.useMemo(
            () => (showBlueMagick ? lookupBlueMagickForEnemy(enemy) : undefined),
            [enemy, showBlueMagick],
        );
        const specifiedLoadout = Boolean(
            enemy.abilities?.A1?.abilityIds || enemy.abilities?.A2?.abilityIds,
        );

        const hasLoadout = !!(
            loadout &&
            (loadout.A1 || loadout.A2 || loadout.R || loadout.P)
        );
        const hasEquipment = equipment.length > 0;
        if (!hasLoadout && !hasEquipment && !blueMagick?.length) {
            return null;
        }

        const hasControlSpell = blueMagick?.some((s) => s.requiresControl);

        return (
            <details
                className="group mt-1.5 rounded-md border border-stone-200/90 bg-[#fcfaf5] dark:border-zinc-800 dark:bg-zinc-900/60"
                onToggle={(event) => setIsOpen(event.currentTarget.open)}
            >
                <summary className="flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-2.5 py-1.5 text-left text-[0.72rem] font-semibold text-stone-800 hover:bg-stone-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-200 dark:hover:bg-zinc-800/70 [&::-webkit-details-marker]:hidden">
                    <span className="flex flex-wrap items-center gap-1.5">
                        <span>Enemy Details</span>
                        {hasLoadout ? (
                            <span className="inline-flex items-center gap-1 rounded-sm border border-stone-300/90 bg-white px-1.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-zinc-700 dark:bg-[#1b1315] dark:text-stone-300">
                                <ShieldAlert
                                    aria-hidden="true"
                                    className="h-3 w-3"
                                />
                                Abilities
                            </span>
                        ) : null}
                        {hasEquipment ? (
                            <span className="inline-flex items-center gap-1 rounded-sm border border-stone-300/90 bg-white px-1.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-zinc-700 dark:bg-[#1b1315] dark:text-stone-300">
                                <Sword aria-hidden="true" className="h-3 w-3" />
                                {equipment.length} Gear
                            </span>
                        ) : null}
                        {blueMagick?.length ? (
                            <span className="inline-flex items-center gap-1 rounded-sm border border-amber-500/40 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-[#784c10] dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200">
                                <Sparkles
                                    aria-hidden="true"
                                    className="h-3 w-3"
                                />
                                {specifiedLoadout ? "Blue Magick" : "Possible Blue Magick"} ({blueMagick.length}
                                {hasControlSpell ? " · Beastmaster" : ""})
                            </span>
                        ) : null}
                    </span>
                    <ChevronDown
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-stone-500 transition-transform group-open:rotate-180 dark:text-zinc-400"
                    />
                </summary>

                {isOpen ? (
                    <div className="space-y-3 border-t border-stone-200/80 bg-white px-2.5 py-2.5 text-xs leading-relaxed text-stone-800 dark:border-zinc-800 dark:bg-[#191113] dark:text-stone-200">
                        {blueMagick?.length ? (
                            <BlueMagickSpellsSection spells={blueMagick} specifiedLoadout={specifiedLoadout} />
                        ) : null}

                        {hasLoadout && loadout ? (
                            <div className="space-y-2">
                                <div className="text-[0.68rem] font-semibold uppercase tracking-wide text-stone-600 dark:text-zinc-400">
                                    Abilities
                                </div>
                                <div className="grid gap-2 sm:grid-cols-2">
                                    {[
                                        { label: "Main actions", set: loadout.A1 },
                                        { label: "Extra actions", set: loadout.A2 },
                                    ]
                                        .filter((entry) => entry.set)
                                        .map(({ label, set }) => (
                                            <div
                                                key={label}
                                                className="rounded border border-stone-200 bg-stone-50/80 p-2 dark:border-zinc-800 dark:bg-zinc-900/70"
                                            >
                                                <div className="font-semibold text-stone-900 dark:text-zinc-50">
                                                    <span className="mr-1.5 font-mono text-[11px] text-[#784c10] dark:text-amber-300">
                                                        {label}
                                                    </span>
                                                    {set!.setName}
                                                </div>
                                                {set!.abilities.length > 0 ? (
                                                    <ul className="mt-1 space-y-1">
                                                        {set!.abilities.map(
                                                            (ability) => (
                                                                <li
                                                                    key={
                                                                        ability.id
                                                                    }
                                                                >
                                                                    <span className="font-medium text-stone-900 dark:text-zinc-100">
                                                                        {
                                                                            ability.name
                                                                        }
                                                                    </span>
                                                                    {ability
                                                                        .description
                                                                        ?.length ? (
                                                                        <span className="text-stone-600 dark:text-zinc-400">
                                                                            {" — "}
                                                                            {ability.description.join(
                                                                                " ",
                                                                            )}
                                                                        </span>
                                                                    ) : null}
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                ) : set!.setDescription ? (
                                                    <p className="mt-1 text-stone-600 dark:text-zinc-400">
                                                        {set!.setDescription}
                                                    </p>
                                                ) : null}
                                            </div>
                                        ))}
                                </div>

                                {loadout.R || loadout.P ? (
                                    <div className="grid gap-2 sm:grid-cols-2">
                                        {loadout.R ? (
                                            <div className="rounded border border-stone-200 bg-stone-50/80 p-2 dark:border-zinc-800 dark:bg-zinc-900/70">
                                                <div className="font-semibold text-stone-900 dark:text-zinc-50">
                                                    <span className="mr-1.5 font-mono text-[0.66rem] text-amber-800 dark:text-amber-300">
                                                        Reaction:
                                                    </span>
                                                    {loadout.R.name}
                                                </div>
                                                {loadout.R.description
                                                    ?.length ? (
                                                    <p className="mt-0.5 text-stone-600 dark:text-zinc-400">
                                                        {loadout.R.description.join(
                                                            " ",
                                                        )}
                                                    </p>
                                                ) : null}
                                            </div>
                                        ) : null}
                                        {loadout.P ? (
                                            <div className="rounded border border-stone-200 bg-stone-50/80 p-2 dark:border-zinc-800 dark:bg-zinc-900/70">
                                                <div className="font-semibold text-stone-900 dark:text-zinc-50">
                                                    <span className="mr-1.5 font-mono text-[0.66rem] text-emerald-800 dark:text-emerald-300">
                                                        Passive:
                                                    </span>
                                                    {loadout.P.name}
                                                </div>
                                                {loadout.P.description
                                                    ?.length ? (
                                                    <p className="mt-0.5 text-stone-600 dark:text-zinc-400">
                                                        {loadout.P.description.join(
                                                            " ",
                                                        )}
                                                    </p>
                                                ) : null}
                                            </div>
                                        ) : null}
                                    </div>
                                ) : null}
                            </div>
                        ) : null}

                        {hasEquipment ? (
                            <div className="space-y-1.5">
                                <div className="text-[0.68rem] font-semibold uppercase tracking-wide text-stone-600 dark:text-zinc-400">
                                    Equipped Gear
                                </div>
                                <ul className="grid gap-1.5 sm:grid-cols-2">
                                    {equipment.map((item) => {
                                        const stats = buildEquipmentStatEntries(
                                            item as EquipmentMeta,
                                        );
                                        const meta = item as EquipmentMeta;
                                        return (
                                            <li
                                                key={`${item.slot}:${item.id}`}
                                                className="rounded border border-stone-200 bg-stone-50/80 p-2 dark:border-zinc-800 dark:bg-zinc-900/70"
                                            >
                                                <div className="flex items-baseline justify-between gap-2">
                                                    <span className="font-semibold text-stone-900 dark:text-zinc-50">
                                                        {item.name}
                                                    </span>
                                                    {item.category ? (
                                                        <span className="text-[0.65rem] text-stone-600 dark:text-zinc-400">
                                                            {formatSubtype(
                                                                meta,
                                                            )}
                                                        </span>
                                                    ) : null}
                                                </div>
                                                {stats.length > 0 ? (
                                                    <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-[0.68rem]">
                                                        {stats.map((s) => (
                                                            <span key={s.label}>
                                                                <span className="text-stone-600 dark:text-zinc-400">
                                                                    {s.label}{" "}
                                                                </span>
                                                                <span
                                                                    className={
                                                                        s.isNegative
                                                                            ? "font-semibold text-rose-700 dark:text-rose-300"
                                                                            : "font-semibold text-stone-900 dark:text-zinc-100"
                                                                    }
                                                                >
                                                                    {s.value}
                                                                </span>
                                                            </span>
                                                        ))}
                                                    </div>
                                                ) : null}
                                                {meta.immunity?.length ? (
                                                    <div className="mt-0.5 text-[0.66rem] text-stone-700 dark:text-zinc-300">
                                                        <span className="font-semibold">
                                                            Immune:{" "}
                                                        </span>
                                                        {meta.immunity.join(
                                                            ", ",
                                                        )}
                                                    </div>
                                                ) : null}
                                                {meta.absorb?.length ? (
                                                    <div className="mt-0.5 text-[0.66rem] text-emerald-800 dark:text-emerald-300">
                                                        <span className="font-semibold">
                                                            Absorb:{" "}
                                                        </span>
                                                        {meta.absorb.join(", ")}
                                                    </div>
                                                ) : null}
                                                {meta.additionalEffect ? (
                                                    <div className="mt-0.5 text-[0.66rem] text-amber-800 dark:text-amber-300">
                                                        {meta.additionalEffect}
                                                    </div>
                                                ) : null}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ) : null}
                    </div>
                ) : null}
            </details>
        );
    },
);
