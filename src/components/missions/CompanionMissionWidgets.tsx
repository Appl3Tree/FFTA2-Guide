import React from "react";
import {
    AlertTriangle,
    CheckCircle2,
    ChevronDown,
    Coins,
    ShieldAlert,
    Sparkles,
    Swords,
    Undo2,
} from "lucide-react";
import { BAZAAR_RECIPES } from "../../data/bazaarRecipes";
import { EQUIPMENT } from "../../data/equipment/equipment";
import { bazaarScopeId } from "../../data/checklistScopes";
import {
    BOSS_QUICK_CARDS_BY_MISSION_ID,
    STORY_SHOP_WINDOWS_BY_MISSION_ID,
    evaluatePreCutoffGate,
    type PreCutoffGate,
} from "../../data/companionData";
import { getAbilityTeachingLabel } from "../../utils/abilityPresentation";
import { useCheckedProgress } from "../ProgressContext";
import { useChecklistPreferences } from "../ChecklistPreferencesContext";
import { useCompanion } from "../CompanionContext";
import {
    AuctionGavelCoinIcon,
    BazaarAnvilPouchIcon,
    ScionCrystalSealIcon,
} from "../ui/GameIcons";
import { RecoveryStatusBadge } from "../ui/RecoveryStatusBadge";

const RECIPE_BY_ID = new Map(
    BAZAAR_RECIPES.map((recipe) => [recipe.id, recipe]),
);
const EQUIPMENT_BY_NAME = new Map(
    Object.values(EQUIPMENT).map((item) => [item.name.toLowerCase(), item]),
);
const GIL_FORMAT = new Intl.NumberFormat("en-US");

export const BossQuickCardSection = React.memo(function BossQuickCardSection({
    missionId,
    spoilerMasked = false,
}: {
    missionId: string;
    spoilerMasked?: boolean;
}) {
    const card = BOSS_QUICK_CARDS_BY_MISSION_ID[missionId];
    if (!card) return null;

    const headingName =
        spoilerMasked && card.spoilerSafeName
            ? card.spoilerSafeName
            : card.bossName;

    return (
        <section
            aria-label={`Boss Quick-Card for ${headingName}`}
            className="grimoire-quickcard rounded-sm p-3"
        >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rift-gold-soft)] pb-2">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-sm border border-[var(--rift-crimson)] bg-[#9e1b20] px-1.5 py-0.5 font-mono text-[0.64rem] font-bold uppercase tracking-wider text-[#fff9ec] dark:bg-[#8c181d]">
                        {card.roleLabel === "Scion Encounter" ? (
                            <ScionCrystalSealIcon className="h-3 w-3 shrink-0 text-amber-200" />
                        ) : (
                            <Swords
                                aria-hidden="true"
                                className="h-3 w-3 shrink-0 text-amber-200"
                            />
                        )}
                        <span>Boss Quick-Card</span>
                    </span>
                    <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-[#7f1519] dark:text-amber-300">
                        {card.roleLabel}
                    </span>
                    <h4 className="font-display text-xs font-bold tracking-wide text-[#241612] sm:text-sm dark:text-amber-50">
                        {headingName}
                    </h4>
                </div>
                <RecoveryStatusBadge
                    status={card.recovery}
                    title={card.recoveryNote}
                    compact
                />
            </div>

            <dl className="mt-2.5 grid gap-2 text-xs sm:grid-cols-2">
                <div className="rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] px-2.5 py-1.5">
                    <dt className="font-mono text-[0.62rem] font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
                        Weakness
                    </dt>
                    <dd className="mt-0.5 font-medium leading-snug text-stone-900 dark:text-zinc-100">
                        {card.weakness}
                    </dd>
                </div>

                <div className="rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] px-2.5 py-1.5">
                    <dt className="font-mono text-[0.62rem] font-bold uppercase tracking-wider text-sky-900 dark:text-sky-300">
                        Immune / Absorb
                    </dt>
                    <dd className="mt-0.5 font-medium leading-snug text-stone-900 dark:text-zinc-100">
                        {card.immuneOrAbsorb}
                    </dd>
                </div>

                <div className="rounded-sm border border-amber-500/50 bg-amber-50/75 px-2.5 py-1.5 sm:col-span-2 dark:border-amber-500/40 dark:bg-amber-950/30">
                    <dt className="flex items-center gap-1 font-mono text-[0.62rem] font-bold uppercase tracking-wider text-amber-950 dark:text-amber-200">
                        <Sparkles
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0"
                        />
                        <span>Must-Steal · Loot · Challenge</span>
                    </dt>
                    <dd className="mt-0.5 font-semibold leading-snug text-stone-950 dark:text-amber-50">
                        {card.mustStealOrLoot}
                    </dd>
                </div>

                <div className="rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] px-2.5 py-1.5">
                    <dt className="font-mono text-[0.62rem] font-bold uppercase tracking-wider text-stone-700 dark:text-amber-200/80">
                        Quick Strategy
                    </dt>
                    <dd className="mt-0.5 leading-snug text-stone-800 dark:text-zinc-200">
                        {card.strategy}
                    </dd>
                </div>

                <div className="rounded-sm border border-rose-500/60 bg-rose-50/85 px-2.5 py-1.5 dark:border-rose-500/55 dark:bg-rose-950/40">
                    <dt className="flex items-center gap-1 font-mono text-[0.62rem] font-bold uppercase tracking-wider text-rose-900 dark:text-rose-200">
                        <ShieldAlert
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0"
                        />
                        <span>Kill-Move &amp; Law Warning</span>
                    </dt>
                    <dd className="mt-0.5 font-semibold leading-snug text-rose-950 dark:text-rose-100">
                        {card.killMoveAndLawWarning}
                    </dd>
                </div>
            </dl>
        </section>
    );
});

export const InlineStoryShopSection = React.memo(
    function InlineStoryShopSection({ missionId }: { missionId: string }) {
        const shopWindow = STORY_SHOP_WINDOWS_BY_MISSION_ID[missionId];
        const { checked, setCheck } = useCheckedProgress();
        const { isChecklistEnabled, isScopeEnabled } = useChecklistPreferences();
        const bazaarChecklistEnabled = isChecklistEnabled("bazaar");

        if (!shopWindow) return null;

        const isCutoffShop = missionId === "D4-01";
        const recipeRows = shopWindow.recommendedRecipes.flatMap((entry) => {
            const recipe = RECIPE_BY_ID.get(entry.recipeId);
            if (!recipe) return [];
            const equipment = EQUIPMENT_BY_NAME.get(
                recipe.result.toLowerCase(),
            );
            const teachesList = equipment?.teaches
                ? Object.entries(equipment.teaches).map(
                      ([job, ids]) =>
                          `${job}: ${ids
                              .map((id) => getAbilityTeachingLabel(job, id))
                              .join(", ")}`,
                  )
                : [];
            return [{ entry, recipe, equipment, teachesList }];
        });

        const craftedCount = recipeRows.filter(
            ({ recipe }) => checked[`bazaar:${recipe.id}`] === true,
        ).length;

        return (
            <details
                open={isCutoffShop}
                className={`group rounded-sm border ${
                    isCutoffShop
                        ? "border-rose-500/80 bg-rose-50/70 dark:border-rose-500/70 dark:bg-rose-950/30"
                        : "border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)]/65 dark:border-amber-500/35 dark:bg-[#221417]/80"
                }`}
            >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-amber-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-800 dark:hover:bg-amber-400/5 dark:focus-visible:ring-amber-300 [&::-webkit-details-marker]:hidden">
                    <span className="flex min-w-0 flex-wrap items-center gap-2">
                        <BazaarAnvilPouchIcon className="h-4 w-4 shrink-0 text-[#9a1b20] dark:text-[#f7cd74]" />
                        <span className="font-display text-xs font-bold tracking-wide text-[#241612] sm:text-sm dark:text-amber-50">
                            Bazaar · Shop · Auction Window: {shopWindow.title}
                        </span>
                        <span className="rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] px-1.5 py-px font-mono text-[0.62rem] font-semibold uppercase tracking-wider text-stone-700 dark:text-amber-200">
                            {shopWindow.townOrRegion}
                        </span>
                        {recipeRows.length > 0 ? (
                            <span className="rounded-sm border border-amber-500/50 bg-amber-100/80 px-1.5 py-px font-mono text-[0.62rem] font-semibold tabular-nums text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/60 dark:text-amber-200">
                                {craftedCount}/{recipeRows.length} Bazaar
                            </span>
                        ) : null}
                    </span>
                    <ChevronDown
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-stone-600 transition-transform group-open:rotate-180 dark:text-amber-200"
                    />
                </summary>

                <div className="space-y-3 border-t border-[var(--rift-gold-soft)] px-3 py-3 text-xs leading-relaxed text-stone-800 dark:text-zinc-200">
                    <p>{shopWindow.summary}</p>

                    {shopWindow.auctionNote ? (
                        <div className="flex items-start gap-2 rounded-sm border border-sky-600/45 bg-sky-50/85 px-2.5 py-2 text-sky-950 dark:border-sky-400/40 dark:bg-sky-950/40 dark:text-sky-100">
                            <AuctionGavelCoinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-800 dark:text-sky-300" />
                            <div>
                                <span className="font-mono text-[0.64rem] font-bold uppercase tracking-wider">
                                    Regional Auction House:{" "}
                                </span>
                                <span>{shopWindow.auctionNote}</span>
                            </div>
                        </div>
                    ) : null}

                    {shopWindow.consumables &&
                    shopWindow.consumables.length > 0 ? (
                        <div>
                            <h5 className="mb-1.5 flex items-center gap-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-wider text-stone-700 dark:text-amber-200">
                                <Coins
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-300"
                                />
                                <span>
                                    Recommended Town Shop Consumables (10%
                                    Starter Discount)
                                </span>
                            </h5>
                            <ul className="grid gap-1.5 sm:grid-cols-3">
                                {shopWindow.consumables.map((item) => (
                                    <li
                                        key={item.itemName}
                                        className="rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] px-2.5 py-1.5"
                                    >
                                        <div className="flex items-baseline justify-between gap-2">
                                            <span className="font-semibold text-stone-950 dark:text-amber-50">
                                                {item.itemName}
                                            </span>
                                            <span className="font-mono text-[0.68rem] font-bold tabular-nums text-[#8e181d] dark:text-amber-300">
                                                {GIL_FORMAT.format(
                                                    item.priceGil,
                                                )}{" "}
                                                Gil
                                            </span>
                                        </div>
                                        <p className="mt-0.5 text-[0.68rem] text-stone-600 dark:text-zinc-400">
                                            {item.note}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : null}

                    {recipeRows.length > 0 ? (
                        <div>
                            <h5 className="mb-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-wider text-stone-700 dark:text-amber-200">
                                Inline Bazaar Unlocks &amp; Recommended Buys
                            </h5>
                            <ul className="space-y-2">
                                {recipeRows.map(
                                    ({
                                        entry,
                                        recipe,
                                        equipment,
                                        teachesList,
                                    }) => {
                                        const recipeKey = `bazaar:${recipe.id}`;
                                        const isCrafted =
                                            checked[recipeKey] === true;
                                        const canTrackRecipe =
                                            bazaarChecklistEnabled &&
                                            isScopeEnabled(
                                                "bazaar",
                                                bazaarScopeId(recipe.result),
                                            );
                                        return (
                                            <li
                                                key={recipe.id}
                                                className={`rounded-sm border bg-[var(--rift-paper)] px-2.5 py-2 transition-colors ${
                                                    isCrafted
                                                        ? "border-emerald-500/70 dark:border-emerald-600/70"
                                                        : "border-[var(--rift-gold-soft)]"
                                                }`}
                                            >
                                                <div className="flex items-start gap-2.5">
                                                    {canTrackRecipe ? (
                                                        <label className="mt-0.5 flex min-h-8 min-w-8 cursor-pointer items-center justify-center">
                                                            <input
                                                                type="checkbox"
                                                                checked={
                                                                    isCrafted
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
                                                                aria-label={`Mark Bazaar recipe ${recipe.result} crafted`}
                                                                className="h-4 w-4 rounded border-stone-400 accent-emerald-600 dark:border-zinc-500 dark:accent-emerald-400"
                                                            />
                                                        </label>
                                                    ) : null}
                                                    <div className="min-w-0 flex-1 space-y-1">
                                                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                                                            <div className="flex flex-wrap items-center gap-1.5">
                                                                <span className="font-semibold text-stone-950 dark:text-amber-50">
                                                                    {
                                                                        recipe.result
                                                                    }
                                                                </span>
                                                                <span className="rounded-sm border border-stone-300 bg-stone-100 px-1.5 py-px font-mono text-[0.62rem] text-stone-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                                                                    {
                                                                        recipe.section
                                                                    }{" "}
                                                                    ·{" "}
                                                                    {
                                                                        recipe.rank
                                                                    }
                                                                </span>
                                                                <span
                                                                    className={`rounded-sm border px-1.5 py-px font-mono text-[0.6rem] font-bold uppercase ${
                                                                        entry.priority ===
                                                                        "Cutoff Choice"
                                                                            ? "border-rose-500 bg-rose-100 text-rose-950 dark:border-rose-500/70 dark:bg-rose-950/70 dark:text-rose-100"
                                                                            : entry.priority ===
                                                                                "Essential"
                                                                              ? "border-amber-500 bg-amber-100 text-amber-950 dark:border-amber-500/60 dark:bg-amber-950/60 dark:text-amber-200"
                                                                              : "border-stone-300 bg-stone-50 text-stone-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                                                                    }`}
                                                                >
                                                                    {
                                                                        entry.priority
                                                                    }
                                                                </span>
                                                                {entry.recovery ? (
                                                                    <RecoveryStatusBadge
                                                                        status={
                                                                            entry
                                                                                .recovery
                                                                                .status
                                                                        }
                                                                        title={
                                                                            entry
                                                                                .recovery
                                                                                .method
                                                                        }
                                                                        compact
                                                                    />
                                                                ) : null}
                                                            </div>
                                                            {equipment?.price !=
                                                            null ? (
                                                                <span className="font-mono text-[0.7rem] font-bold tabular-nums text-[#8e181d] dark:text-amber-300">
                                                                    {GIL_FORMAT.format(
                                                                        equipment.price,
                                                                    )}{" "}
                                                                    Gil
                                                                </span>
                                                            ) : null}
                                                        </div>
                                                        <p className="text-[0.72rem] text-stone-800 dark:text-zinc-200">
                                                            {entry.highlight}
                                                        </p>
                                                        <p className="font-mono text-[0.67rem] text-stone-600 dark:text-zinc-400">
                                                            Loot:{" "}
                                                            {recipe.loot.join(
                                                                " + ",
                                                            )}
                                                        </p>
                                                        {teachesList.length >
                                                        0 ? (
                                                            <p className="text-[0.69rem] text-indigo-900 dark:text-indigo-200">
                                                                <span className="font-semibold">
                                                                    Teaches:{" "}
                                                                </span>
                                                                {teachesList.join(
                                                                    " · ",
                                                                )}
                                                            </p>
                                                        ) : null}
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    },
                                )}
                            </ul>
                        </div>
                    ) : null}
                </div>
            </details>
        );
    },
);

export const PreCutoffGateCard = React.memo(function PreCutoffGateCard({
    gate,
}: {
    gate: PreCutoffGate;
}) {
    const { checked, setCheck } = useCheckedProgress();
    const { playstyle, checkedPickups, setPickupChecked } = useCompanion();

    const evaluation = React.useMemo(
        () => evaluatePreCutoffGate(gate, playstyle, checked, checkedPickups),
        [checked, checkedPickups, gate, playstyle],
    );

    const handleToggleItem = (
        item: PreCutoffGate["items"][number],
        nextValue: boolean,
    ) => {
        if (item.kind === "pickup") {
            setPickupChecked(item.id, nextValue);
        } else {
            setCheck(item.progressKey, nextValue);
        }
    };

    const { remaining, completed, safeToAdvance, applicable } = evaluation;
    const modeName =
        playstyle === "story"
            ? "Story / Casual"
            : playstyle === "platinum"
              ? "RetroAchievements"
              : "True 100%";

    return (
        <aside
            id={gate.id}
            aria-label={gate.title}
            className={`ml-2 scroll-mt-24 rounded-sm border-l-4 border p-3.5 transition-colors sm:ml-4 ${
                safeToAdvance
                    ? "border-emerald-600 bg-emerald-50/85 dark:border-emerald-500/80 dark:bg-emerald-950/30"
                    : "border-[#9e1b20] bg-[#fff5f2] dark:border-rose-500/80 dark:bg-[#2a1316]/90"
            }`}
        >
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                    <span
                        className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[0.66rem] font-bold uppercase tracking-wider ${
                            safeToAdvance
                                ? "border-emerald-600 bg-emerald-100 text-emerald-950 dark:border-emerald-500/70 dark:bg-emerald-900/70 dark:text-emerald-100"
                                : "border-[#9e1b20] bg-[#9e1b20] text-[#fff9ec] dark:border-rose-500 dark:bg-rose-900/90"
                        }`}
                    >
                        {safeToAdvance ? (
                            <CheckCircle2
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0"
                            />
                        ) : (
                            <AlertTriangle
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0"
                            />
                        )}
                        <span>
                            {safeToAdvance
                                ? "Safe to Advance"
                                : `Before You Leave · ${remaining.length} Remaining`}
                        </span>
                    </span>
                    <span className="font-mono text-[0.66rem] font-semibold uppercase tracking-wider text-stone-700 dark:text-amber-200/90">
                        {modeName} Gate · {completed.length}/{applicable.length}
                    </span>
                </div>
            </div>

            <h3 className="mt-2 font-display text-sm font-bold tracking-wide text-stone-950 dark:text-amber-50">
                {gate.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-stone-800 dark:text-zinc-200">
                {gate.cutoffSummary}
            </p>

            {remaining.length > 0 ? (
                <ul className="mt-3 space-y-1.5">
                    {remaining.map((item) => (
                        <li
                            key={item.id}
                            className="rounded-sm border border-[var(--rift-crimson-soft)] bg-[var(--rift-paper)] px-2.5 py-2"
                        >
                            <label className="flex min-h-9 cursor-pointer items-start gap-2.5">
                                <input
                                    type="checkbox"
                                    checked={false}
                                    onChange={(event) =>
                                        handleToggleItem(
                                            item,
                                            event.target.checked,
                                        )
                                    }
                                    className="mt-0.5 h-5 w-5 shrink-0 rounded border-stone-400 accent-emerald-600 focus:ring-2 focus:ring-emerald-500 dark:border-zinc-500 dark:accent-emerald-400"
                                />
                                <span className="min-w-0 flex-1 space-y-0.5">
                                    <span className="flex flex-wrap items-center gap-1.5">
                                        <span className="text-xs font-semibold text-stone-950 dark:text-amber-50">
                                            {item.label}
                                        </span>
                                        {item.kind === "pickup" ? (
                                            <span className="rounded-sm border border-amber-500/60 bg-amber-100/80 px-1.5 py-px font-mono text-[0.58rem] font-semibold uppercase text-amber-950 dark:border-amber-500/50 dark:bg-amber-950/60 dark:text-amber-200">
                                                Local Route Check
                                            </span>
                                        ) : null}
                                        <RecoveryStatusBadge
                                            status={item.recovery}
                                            title={item.recoveryNote}
                                            compact
                                        />
                                    </span>
                                    <span className="block text-[0.72rem] leading-snug text-stone-700 dark:text-zinc-300">
                                        {item.detail}
                                    </span>
                                </span>
                            </label>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                    />
                    <span>
                        0 unchecked items remaining before {gate.beforeMissionId}
                        . Safe to advance!
                    </span>
                </p>
            )}

            {completed.length > 0 ? (
                <details className="group mt-2.5 rounded-sm border border-stone-300/80 bg-[var(--rift-paper)]/85 dark:border-zinc-700/80">
                    <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-800/50 [&::-webkit-details-marker]:hidden">
                        <span className="inline-flex items-center gap-1.5">
                            <Undo2
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0"
                            />
                            <span>
                                Completed gate checks ({completed.length}) —
                                expand to undo
                            </span>
                        </span>
                        <ChevronDown
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180"
                        />
                    </summary>
                    <ul className="divide-y divide-stone-200 border-t border-stone-200 px-2.5 py-1.5 dark:divide-zinc-800 dark:border-zinc-800">
                        {completed.map((item) => (
                            <li key={item.id} className="py-1.5">
                                <label className="flex min-h-8 cursor-pointer items-center gap-2 text-xs text-stone-700 dark:text-zinc-300">
                                    <input
                                        type="checkbox"
                                        checked
                                        onChange={(event) =>
                                            handleToggleItem(
                                                item,
                                                event.target.checked,
                                            )
                                        }
                                        className="h-4 w-4 shrink-0 rounded border-stone-400 accent-emerald-600 dark:border-zinc-500 dark:accent-emerald-400"
                                    />
                                    <span className="line-through opacity-80">
                                        {item.label}
                                    </span>
                                    {item.kind === "pickup" ? (
                                        <span className="ml-auto font-mono text-[0.6rem] uppercase text-stone-500 dark:text-zinc-400">
                                            Local check
                                        </span>
                                    ) : null}
                                </label>
                            </li>
                        ))}
                    </ul>
                </details>
            ) : null}
        </aside>
    );
});
