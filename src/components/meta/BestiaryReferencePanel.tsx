import React from "react";
import {
    AlertTriangle,
    ChevronDown,
    Eye,
    EyeOff,
    Shield,
    Sparkles,
} from "lucide-react";
import {
    AuctionGavelCoinIcon,
    BazaarAnvilPouchIcon,
    BrightmoonSpireIcon,
    CrimsonQuillCursor,
    JyllandCompassIcon,
    ScionCrystalSealIcon,
    WingedGrimoireIcon,
} from "../ui/GameIcons";
import { ENEMIES, type EnemyMeta } from "../../data/bestiary/bestiary";
import { CONSUMABLES } from "../../data/consumables";
import {
    LOOT_CATALOG,
    type LootCategory,
    type LootSourceEntry,
} from "../../data/lootCatalog";
import {
    AUCTION_GRAND_PRIZE_OVERVIEW,
    AUCTION_RECORDS,
    AUCTION_REGIONS,
    BESTIARY_FAMILIES,
    BRIGHTMOON_TOR_TOWERS,
    DIFFICULTY_AND_LOOT_RULES,
    FINAL_QUEST_GUIDE,
    NAMED_BOSS_DOSSIERS,
    SCION_REFERENCE,
    SCION_SUMMON_RULE,
    getBestiaryFamily,
    type NamedBossDossier,
} from "../../data/referenceEncyclopedia";
import {
    lookupBazaarRecipesByLoot,
    lookupBlueMagickByMonster,
    type BlueMagickMonsterSpell,
} from "../../utils/missionDossierLookup";
import { useCheckedProgress, useGuidePreference } from "../ProgressContext";
import { Panel } from "../ui/Panel";
import {
    BrightmoonTorSvg,
    JyllandAuctionRiftSvg,
} from "../ui/GrimoireDiagrams";

type CodexTabId =
    | "bestiary"
    | "scions"
    | "auctions"
    | "brightmoon"
    | "consumables-loot"
    | "rules";

const LOOT_CATEGORY_FILTERS: readonly ("All" | LootCategory)[] = [
    "All",
    "Magicite",
    "Metals",
    "Skins",
    "Bones",
    "Flora",
    "Timber",
    "Philtre",
    "Cloth",
];

const LOOT_BATCH_SIZE = 40;

const FINALE_SPOILER_ENEMY_IDS: Readonly<Record<string, true>> = {
    neukhia: true,
    "neukhia-pod": true,
    "neukhia-wisp": true,
};

interface EnrichedBestiaryEntry {
    meta: EnemyMeta;
    family: string;
    blueMagick: readonly BlueMagickMonsterSpell[];
    isSpoiler: boolean;
    searchBlob: string;
}

const ALL_BESTIARY_ENTRIES: readonly EnrichedBestiaryEntry[] = Object.values(
    ENEMIES,
)
    .map((meta) => {
        const family = getBestiaryFamily(meta.id);
        const blueMagick = lookupBlueMagickByMonster(meta.job);
        const isSpoiler = Boolean(FINALE_SPOILER_ENEMY_IDS[meta.id]);
        const parts: string[] = [
            meta.job,
            meta.id,
            family,
            meta.description ?? "",
            ...(meta.absorb ?? []),
            ...(meta.immune ?? []),
            ...(meta.half ?? []),
            ...(meta.weak ?? []),
            ...blueMagick.map((s) => `${s.name} ${s.learningNote}`),
        ];
        return {
            meta,
            family,
            blueMagick,
            isSpoiler,
            searchBlob: parts.join(" ").toLowerCase(),
        };
    })
    .sort((a, b) => a.meta.job.localeCompare(b.meta.job));

const ALL_WEAKNESS_ELEMENTS: readonly string[] = Array.from(
    new Set(
        ALL_BESTIARY_ENTRIES.flatMap((entry) => entry.meta.weak ?? []),
    ),
).sort((a, b) => a.localeCompare(b));

const CODEX_TABS: readonly {
    id: CodexTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
}[] = [
    {
        id: "bestiary",
        label: `Bestiary (${ALL_BESTIARY_ENTRIES.length} & Bosses)`,
        icon: JyllandCompassIcon,
    },
    {
        id: "scions",
        label: `Scions (${SCION_REFERENCE.length} Espers)`,
        icon: ScionCrystalSealIcon,
    },
    {
        id: "auctions",
        label: "Auction House",
        icon: AuctionGavelCoinIcon,
    },
    {
        id: "brightmoon",
        label: "Tor & Final Quest",
        icon: BrightmoonSpireIcon,
    },
    {
        id: "consumables-loot",
        label: `Consumables & Loot (${CONSUMABLES.length + LOOT_CATALOG.length})`,
        icon: BazaarAnvilPouchIcon,
    },
    {
        id: "rules",
        label: "Difficulty & Loot Rules",
        icon: WingedGrimoireIcon,
    },
];

const NamedBossCard = React.memo(function NamedBossCard({
    boss,
}: {
    boss: NamedBossDossier;
}) {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <article className="rounded-sm border border-stone-200/90 bg-white p-3.5 dark:border-[#322225] dark:bg-[#1e1416]">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-bold text-stone-900 dark:text-stone-50 sm:text-base">
                            {boss.name}
                        </h4>
                        {boss.spoiler ? (
                            <span className="grimoire-chip">
                                Finale Spoiler
                            </span>
                        ) : null}
                    </div>
                    <p className="text-xs font-medium text-amber-800 dark:text-amber-300">
                        {boss.title}
                    </p>
                </div>
                <div className="flex flex-wrap gap-1">
                    {boss.missionIds.map((mid) => (
                        <span
                            key={mid}
                            className="rounded border border-stone-300 bg-stone-100 px-1.5 py-0.5 font-mono text-[0.68rem] font-semibold text-stone-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                            {mid}
                        </span>
                    ))}
                </div>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-stone-700 dark:text-zinc-300 sm:text-sm">
                {boss.summary}
            </p>

            {boss.elementalNotes ? (
                <p className="mt-2 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)] px-2.5 py-1.5 text-xs text-stone-800 dark:bg-[#25191c] dark:text-stone-200">
                    <span className="font-semibold">Elemental Profile: </span>
                    {boss.elementalNotes}
                </p>
            ) : null}

            <details
                className="group mt-2.5 rounded-md border border-stone-200 bg-[#fcfaf5] dark:border-zinc-800 dark:bg-zinc-900/60"
                onToggle={(event) => setIsOpen(event.currentTarget.open)}
            >
                <summary className="flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-200 dark:hover:bg-zinc-800/70 [&::-webkit-details-marker]:hidden">
                    <span>Threats, Tactics &amp; Notable Drops</span>
                    <ChevronDown
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-stone-500 transition-transform group-open:rotate-180 dark:text-zinc-400"
                    />
                </summary>
                {isOpen ? (
                    <div className="space-y-2.5 border-t border-stone-200 bg-white px-3 py-2.5 text-xs leading-relaxed text-stone-800 dark:border-zinc-800 dark:bg-[#0e111a] dark:text-zinc-200">
                        <div>
                            <div className="font-semibold text-rose-800 dark:text-rose-300">
                                Key Threats
                            </div>
                            <ul className="mt-1 list-inside list-disc space-y-1">
                                {boss.keyThreats.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <div className="font-semibold text-emerald-800 dark:text-emerald-300">
                                Recommended Tactics
                            </div>
                            <ul className="mt-1 list-inside list-disc space-y-1">
                                {boss.tactics.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        </div>
                        {boss.notableDropsOrSteals.length > 0 ? (
                            <div>
                                <div className="font-semibold text-amber-800 dark:text-amber-300">
                                    Notable Drops / Steals
                                </div>
                                <ul className="mt-1 list-inside list-disc space-y-0.5">
                                    {boss.notableDropsOrSteals.map((drop) => (
                                        <li key={drop}>{drop}</li>
                                    ))}
                                </ul>
                            </div>
                        ) : null}
                    </div>
                ) : null}
            </details>
        </article>
    );
});

const BestiaryMonsterCard = React.memo(function BestiaryMonsterCard({
    entry,
}: {
    entry: EnrichedBestiaryEntry;
}) {
    const [blueOpen, setBlueOpen] = React.useState(false);
    const { meta, family, blueMagick } = entry;
    const hasAffinities =
        (meta.absorb?.length ?? 0) > 0 ||
        (meta.immune?.length ?? 0) > 0 ||
        (meta.half?.length ?? 0) > 0 ||
        (meta.weak?.length ?? 0) > 0;

    return (
        <article className="flex flex-col justify-between rounded-sm border border-stone-200/90 bg-white p-3 dark:border-[#322225] dark:bg-[#1e1416]">
            <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-stone-900 dark:text-stone-50">
                        {meta.job}
                    </h4>
                    <span className="rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300">
                        {family}
                    </span>
                </div>

                {meta.description ? (
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
                        {meta.description}
                    </p>
                ) : null}

                {hasAffinities ? (
                    <dl className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.7rem]">
                        {meta.weak && meta.weak.length > 0 ? (
                            <div>
                                <dt className="inline font-semibold text-rose-800 dark:text-rose-300">
                                    Weak:{" "}
                                </dt>
                                <dd className="inline text-stone-900 dark:text-zinc-100">
                                    {meta.weak.join(", ")}
                                </dd>
                            </div>
                        ) : null}
                        {meta.absorb && meta.absorb.length > 0 ? (
                            <div>
                                <dt className="inline font-semibold text-emerald-800 dark:text-emerald-300">
                                    Absorb:{" "}
                                </dt>
                                <dd className="inline text-stone-900 dark:text-zinc-100">
                                    {meta.absorb.join(", ")}
                                </dd>
                            </div>
                        ) : null}
                        {meta.immune && meta.immune.length > 0 ? (
                            <div>
                                <dt className="inline font-semibold text-indigo-800 dark:text-indigo-300">
                                    Immune:{" "}
                                </dt>
                                <dd className="inline text-stone-900 dark:text-zinc-100">
                                    {meta.immune.join(", ")}
                                </dd>
                            </div>
                        ) : null}
                        {meta.half && meta.half.length > 0 ? (
                            <div>
                                <dt className="inline font-semibold text-stone-600 dark:text-zinc-400">
                                    Resists:{" "}
                                </dt>
                                <dd className="inline text-stone-900 dark:text-zinc-100">
                                    {meta.half.join(", ")}
                                </dd>
                            </div>
                        ) : null}
                    </dl>
                ) : (
                    <p className="mt-2 text-[0.68rem] text-stone-600 dark:text-zinc-400">
                        Neutral elemental profile
                    </p>
                )}
            </div>

            {blueMagick.length > 0 ? (
                <details
                    className="group mt-2.5 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)]/65 dark:bg-[#23181a]"
                    onToggle={(event) => setBlueOpen(event.currentTarget.open)}
                >
                    <summary className="flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-2.5 py-1.5 text-xs font-semibold text-[#784c10] hover:bg-[#efe4ce] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:text-amber-200 dark:hover:bg-[#2b1d20] [&::-webkit-details-marker]:hidden">
                        <span className="flex flex-wrap items-center gap-1.5">
                            <Sparkles
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0"
                            />
                            <span>
                                Blue Magick:{" "}
                                {blueMagick.map((s) => s.name).join(", ")}
                            </span>
                        </span>
                        <ChevronDown
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180"
                        />
                    </summary>
                    {blueOpen ? (
                        <ul className="space-y-1.5 border-t border-[var(--rift-gold-soft)] bg-white p-2 text-xs text-stone-800 dark:bg-[#191113] dark:text-stone-200">
                            {blueMagick.map((spell) => (
                                <li key={spell.abilityId}>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="font-semibold text-stone-900 dark:text-stone-50">
                                            {spell.name}
                                        </span>
                                        <span
                                            className={
                                                spell.requiresControl ||
                                                spell.requiresReraise
                                                    ? "rounded-sm border border-amber-500/40 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-[#784c10] dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200"
                                                    : "rounded-sm border border-stone-300/90 bg-[#f4ece0] px-1.5 py-0.5 text-[11px] font-medium text-stone-700 dark:border-zinc-700 dark:bg-[#271c1e] dark:text-stone-300"
                                            }
                                        >
                                            {spell.requiresControl
                                                ? "Beastmaster Control"
                                                : spell.requiresReraise
                                                  ? "Bring Reraise"
                                                  : "Natural cast"}
                                        </span>
                                    </div>
                                    <p className="mt-0.5 text-stone-700 dark:text-amber-200/85">
                                        {spell.learningNote}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    ) : null}
                </details>
            ) : null}
        </article>
    );
});

function BestiaryTabContent() {
    const { checked } = useCheckedProgress();
    const [query, setQuery] = React.useState("");
    const [selectedFamily, setSelectedFamily] = React.useState("ALL");
    const [selectedWeakness, setSelectedWeakness] = React.useState("ALL");
    const [onlyBlueMagick, setOnlyBlueMagick] = React.useState(false);
    const [finaleSpoilersPref, setFinaleSpoilersPref] = useGuidePreference(
        "display.finaleSpoilers",
        false,
    );
    const finaleCleared = Boolean(checked["mission:EX-02"]);
    const showFinaleSpoilers = finaleSpoilersPref || finaleCleared;

    const searchId = React.useId();
    const familyId = React.useId();
    const weaknessId = React.useId();

    const normalizedQuery = query.trim().toLowerCase();

    const visibleBosses = React.useMemo(() => {
        return NAMED_BOSS_DOSSIERS.filter((boss) => {
            if (boss.spoiler && !showFinaleSpoilers) return false;
            if (onlyBlueMagick) return false;
            if (selectedFamily !== "ALL") return false;
            if (selectedWeakness !== "ALL") {
                const notes = (boss.elementalNotes ?? "").toLowerCase();
                if (!notes.includes(selectedWeakness.toLowerCase())) {
                    return false;
                }
            }
            if (!normalizedQuery) return true;
            const blob = [
                boss.name,
                boss.title,
                boss.summary,
                boss.elementalNotes ?? "",
                ...boss.missionIds,
                ...boss.keyThreats,
                ...boss.tactics,
                ...boss.notableDropsOrSteals,
            ]
                .join(" ")
                .toLowerCase();
            return blob.includes(normalizedQuery);
        });
    }, [
        normalizedQuery,
        onlyBlueMagick,
        selectedFamily,
        selectedWeakness,
        showFinaleSpoilers,
    ]);

    const visibleMonsters = React.useMemo(() => {
        return ALL_BESTIARY_ENTRIES.filter((entry) => {
            if (entry.isSpoiler && !showFinaleSpoilers) return false;
            if (selectedFamily !== "ALL" && entry.family !== selectedFamily) {
                return false;
            }
            if (
                selectedWeakness !== "ALL" &&
                !(entry.meta.weak ?? []).includes(selectedWeakness)
            ) {
                return false;
            }
            if (onlyBlueMagick && entry.blueMagick.length === 0) {
                return false;
            }
            if (
                normalizedQuery &&
                !entry.searchBlob.includes(normalizedQuery)
            ) {
                return false;
            }
            return true;
        });
    }, [
        normalizedQuery,
        onlyBlueMagick,
        selectedFamily,
        selectedWeakness,
        showFinaleSpoilers,
    ]);

    const hiddenSpoilerBossCount = NAMED_BOSS_DOSSIERS.filter(
        (b) => b.spoiler,
    ).length;

    return (
        <div className="space-y-5">
            {/* Filters Bar */}
            <div className="rounded-lg border border-stone-200 bg-[#f6f1e7]/80 p-3.5 dark:border-zinc-800 dark:bg-[#161b28]/80">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <label
                            htmlFor={searchId}
                            className="mb-1 block text-xs font-semibold uppercase text-stone-700 dark:text-zinc-300"
                        >
                            Search Monsters &amp; Bosses
                        </label>
                        <input
                            id={searchId}
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Monster, boss, family, or Blue Magick..."
                            className="min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 placeholder:text-stone-500 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 dark:border-zinc-700 dark:bg-[#0e111a] dark:text-zinc-100 dark:placeholder:text-zinc-400 sm:text-sm"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor={familyId}
                            className="mb-1 block text-xs font-semibold uppercase text-stone-700 dark:text-zinc-300"
                        >
                            Family
                        </label>
                        <select
                            id={familyId}
                            value={selectedFamily}
                            onChange={(e) => setSelectedFamily(e.target.value)}
                            className="min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 dark:border-zinc-700 dark:bg-[#0e111a] dark:text-zinc-100 sm:text-sm"
                        >
                            <option value="ALL">
                                All Families ({BESTIARY_FAMILIES.length})
                            </option>
                            {BESTIARY_FAMILIES.map((family) => (
                                <option key={family} value={family}>
                                    {family}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor={weaknessId}
                            className="mb-1 block text-xs font-semibold uppercase text-stone-700 dark:text-zinc-300"
                        >
                            Elemental Weakness
                        </label>
                        <select
                            id={weaknessId}
                            value={selectedWeakness}
                            onChange={(e) =>
                                setSelectedWeakness(e.target.value)
                            }
                            className="min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 dark:border-zinc-700 dark:bg-[#0e111a] dark:text-zinc-100 sm:text-sm"
                        >
                            <option value="ALL">Any Weakness</option>
                            {ALL_WEAKNESS_ELEMENTS.map((element) => (
                                <option key={element} value={element}>
                                    Weak to {element}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-3 dark:border-zinc-800">
                    <label className="inline-flex min-h-11 sm:min-h-9 cursor-pointer items-center gap-2 rounded-md border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200 dark:hover:bg-sky-900/50">
                        <input
                            type="checkbox"
                            checked={onlyBlueMagick}
                            onChange={(e) =>
                                setOnlyBlueMagick(e.target.checked)
                            }
                            className="h-4 w-4 rounded border-sky-400 accent-sky-600 dark:accent-sky-400"
                        />
                        <Sparkles
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                        />
                        <span>Teaches Blue Magick</span>
                    </label>

                    <label className="inline-flex min-h-11 sm:min-h-9 cursor-pointer items-center gap-2 rounded-md border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-900 hover:bg-rose-100 dark:border-rose-800/80 dark:bg-rose-950/40 dark:text-rose-200 dark:hover:bg-rose-900/50">
                        <input
                            type="checkbox"
                            checked={showFinaleSpoilers}
                            disabled={finaleCleared}
                            onChange={(e) =>
                                setFinaleSpoilersPref(e.target.checked)
                            }
                            className="h-4 w-4 rounded border-rose-400 accent-rose-600 dark:accent-rose-400"
                        />
                        {showFinaleSpoilers ? (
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

                    <span className="ml-auto text-xs font-medium text-stone-600 dark:text-zinc-400">
                        Showing {visibleMonsters.length} monster
                        {visibleMonsters.length === 1 ? "" : "s"}
                        {visibleBosses.length > 0
                            ? ` & ${visibleBosses.length} boss${visibleBosses.length === 1 ? "" : "es"}`
                            : ""}
                    </span>
                </div>
            </div>

            {!showFinaleSpoilers ? (
                <p className="rounded-md border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs text-indigo-900 dark:border-indigo-800/70 dark:bg-indigo-950/30 dark:text-indigo-200">
                    The guide hides {hiddenSpoilerBossCount} bosses and other enemies from the finale. Turn on{" "}
                    <span className="font-semibold">
                        Show finale bosses (Spoiler)
                    </span>{" "}
                    above to view every entry.
                </p>
            ) : null}

            {/* Named bosses */}
            {visibleBosses.length > 0 ? (
                <section aria-labelledby="codex-named-bosses-heading">
                    <h3
                        id="codex-named-bosses-heading"
                        className="mb-2.5 text-sm font-bold uppercase tracking-wide text-stone-700 dark:text-zinc-300"
                    >
                        Named &amp; Late-Game Bosses ({visibleBosses.length})
                    </h3>
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                        {visibleBosses.map((boss) => (
                            <NamedBossCard key={boss.id} boss={boss} />
                        ))}
                    </div>
                </section>
            ) : null}

            {/* Bestiary Entries Grid */}
            <section aria-labelledby="codex-monsters-heading">
                <h3
                    id="codex-monsters-heading"
                    className="mb-2.5 text-sm font-bold uppercase tracking-wide text-stone-700 dark:text-zinc-300"
                >
                    Monsters ({visibleMonsters.length}
                    {showFinaleSpoilers
                        ? ` / ${ALL_BESTIARY_ENTRIES.length}`
                        : ""}
                    )
                </h3>

                {visibleMonsters.length === 0 ? (
                    <p className="rounded-lg border border-stone-200 bg-white p-4 text-xs text-stone-600 dark:border-zinc-800 dark:bg-[#141824] dark:text-zinc-400">
                        No bestiary entries match your active filters.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {visibleMonsters.map((entry) => (
                            <BestiaryMonsterCard
                                key={entry.meta.id}
                                entry={entry}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

function ScionsTabContent() {
    return (
        <div className="space-y-4">
            <div className="rounded-lg border border-amber-300 bg-amber-50/85 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-100 sm:text-sm">
                <div className="mb-1 flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                    <AlertTriangle
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                    />
                    <span>33% Smash Gauge &amp; Scion Summoning Rule</span>
                </div>
                <p>{SCION_SUMMON_RULE}</p>
            </div>

            <div
                role="region"
                aria-label="All 13 Ivalice Scions reference table"
                tabIndex={0}
                className="overflow-x-auto rounded-lg border border-stone-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-[#141824]"
            >
                <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
                    <caption className="sr-only">
                        All 13 Scions (Espers), their Accessories, Wrath
                        Abilities, and Unlock Cups or Quests
                    </caption>
                    <thead className="border-b border-stone-200 bg-[#f6f1e7] text-[0.7rem] font-bold uppercase tracking-wide text-stone-700 dark:border-zinc-800 dark:bg-[#161b28] dark:text-zinc-300">
                        <tr>
                            <th scope="col" className="px-3 py-2.5">
                                Scion
                            </th>
                            <th scope="col" className="px-3 py-2.5">
                                Accessory
                            </th>
                            <th scope="col" className="px-3 py-2.5">
                                Wrath &amp; Effect
                            </th>
                            <th scope="col" className="px-3 py-2.5">
                                Unlock Cup / Quest
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 dark:divide-zinc-800">
                        {SCION_REFERENCE.map((scion) => (
                            <tr
                                key={scion.id}
                                className="align-top transition-colors hover:bg-stone-50/80 dark:hover:bg-zinc-900/50"
                            >
                                <th
                                    scope="row"
                                    className="px-3 py-3 font-semibold text-stone-900 dark:text-zinc-50"
                                >
                                    <div>{scion.name}</div>
                                    <div className="text-[0.7rem] font-normal text-stone-600 dark:text-zinc-400">
                                        {scion.title}
                                    </div>
                                    <span className="mt-1 inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-2 py-px text-[0.65rem] font-semibold text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200">
                                        {scion.element}
                                    </span>
                                </th>
                                <td className="px-3 py-3 font-medium text-emerald-900 dark:text-emerald-200">
                                    {scion.accessory}
                                </td>
                                <td className="px-3 py-3 text-stone-800 dark:text-zinc-200">
                                    <div className="font-semibold text-amber-900 dark:text-amber-300">
                                        {scion.wrathName}
                                    </div>
                                    <div className="mt-0.5 text-xs text-stone-700 dark:text-zinc-300">
                                        {scion.effect}
                                    </div>
                                </td>
                                <td className="px-3 py-3 text-stone-800 dark:text-zinc-200">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {scion.missionId ? (
                                            <span className="rounded border border-stone-300 bg-stone-100 px-1.5 py-0.5 font-mono text-[0.68rem] font-semibold text-stone-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                                                {scion.missionId}
                                            </span>
                                        ) : null}
                                        {scion.cupMonth ? (
                                            <span className="rounded-full border border-amber-300 bg-amber-50 px-2 py-px text-[0.65rem] font-semibold text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-200">
                                                {scion.cupMonth}
                                            </span>
                                        ) : null}
                                    </div>
                                    <div className="mt-1 font-medium">
                                        {scion.unlockSource}
                                    </div>
                                    <p className="mt-0.5 text-xs text-stone-600 dark:text-zinc-400">
                                        {scion.notes}
                                    </p>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function AuctionHouseTabContent() {
    return (
        <div className="space-y-5">
            <div className="rounded-lg border border-amber-300 bg-amber-50/85 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-100 sm:text-sm">
                <p>{AUCTION_GRAND_PRIZE_OVERVIEW}</p>
            </div>

            <JyllandAuctionRiftSvg />

            {/* 6 Regional Auction Cards */}
            <section aria-labelledby="codex-auction-regions-heading">
                <h3
                    id="codex-auction-regions-heading"
                    className="mb-2.5 text-sm font-bold uppercase tracking-wide text-stone-700 dark:text-zinc-300"
                >
                    Regional Auction Houses &amp; Grand Prize Pools (
                    {AUCTION_REGIONS.length})
                </h3>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {AUCTION_REGIONS.map((hub) => (
                        <article
                            key={hub.id}
                            className="rounded-lg border border-stone-200 bg-white p-3.5 shadow-sm dark:border-zinc-800 dark:bg-[#141824]"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="text-sm font-bold text-stone-900 dark:text-zinc-50 sm:text-base">
                                    {hub.region}
                                </h4>
                                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-200">
                                    {hub.continent}
                                </span>
                            </div>
                            <p className="mt-1 text-[0.72rem] font-medium text-amber-800 dark:text-amber-300">
                                {hub.months.join(" · ")}
                            </p>

                            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                                <div className="rounded border border-stone-200 bg-[#fcfaf5] p-2 dark:border-zinc-800 dark:bg-zinc-900/70">
                                    <div className="text-[0.68rem] font-bold uppercase text-stone-700 dark:text-zinc-300">
                                        1st-Place Artifact Pool
                                    </div>
                                    <p className="mt-1 text-xs leading-relaxed text-stone-800 dark:text-zinc-200">
                                        {hub.firstPlacePrizes.join(", ")}
                                    </p>
                                </div>
                                <div className="rounded border border-emerald-200 bg-emerald-50/70 p-2 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                                    <div className="text-[0.68rem] font-bold uppercase text-emerald-900 dark:text-emerald-300">
                                        Champion Grand Prizes
                                    </div>
                                    <p className="mt-1 text-xs font-medium leading-relaxed text-emerald-950 dark:text-emerald-100">
                                        {hub.championGrandPrizes.join(", ")}
                                    </p>
                                </div>
                            </div>

                            <p className="mt-2 text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
                                {hub.notes}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {/* All 11 Auction Records Milestones */}
            <section aria-labelledby="codex-auction-records-heading">
                <h3
                    id="codex-auction-records-heading"
                    className="mb-2.5 text-sm font-bold uppercase tracking-wide text-stone-700 dark:text-zinc-300"
                >
                    Auction Record Milestones ({AUCTION_RECORDS.length})
                </h3>
                <div
                    role="region"
                    aria-label="All 11 Auction Record milestones"
                    tabIndex={0}
                    className="overflow-x-auto rounded-lg border border-stone-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-[#141824]"
                >
                    <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                        <caption className="sr-only">
                            All 11 Auction House Record Milestones and Rewards
                        </caption>
                        <thead className="border-b border-stone-200 bg-[#f6f1e7] text-[0.7rem] font-bold uppercase tracking-wide text-stone-700 dark:border-zinc-800 dark:bg-[#161b28] dark:text-zinc-300">
                            <tr>
                                <th scope="col" className="px-3 py-2.5">
                                    Record
                                </th>
                                <th scope="col" className="px-3 py-2.5">
                                    Requirement
                                </th>
                                <th scope="col" className="px-3 py-2.5">
                                    Reward
                                </th>
                                <th scope="col" className="px-3 py-2.5">
                                    Notes
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200 dark:divide-zinc-800">
                            {AUCTION_RECORDS.map((record) => (
                                <tr
                                    key={record.id}
                                    className="align-top transition-colors hover:bg-stone-50/80 dark:hover:bg-zinc-900/50"
                                >
                                    <th
                                        scope="row"
                                        className="px-3 py-2.5 font-semibold text-stone-900 dark:text-zinc-50"
                                    >
                                        {record.title}
                                    </th>
                                    <td className="px-3 py-2.5 text-stone-800 dark:text-zinc-200">
                                        {record.requirement}
                                    </td>
                                    <td className="px-3 py-2.5 font-semibold text-emerald-800 dark:text-emerald-300">
                                        {record.reward}
                                    </td>
                                    <td className="px-3 py-2.5 text-xs text-stone-600 dark:text-zinc-400">
                                        {record.notes}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

function BrightmoonTorTabContent() {
    return (
        <div className="space-y-5">
            <BrightmoonTorSvg />

            <div className="rounded-lg border border-indigo-200 bg-indigo-50/80 p-3.5 text-xs leading-relaxed text-indigo-950 dark:border-indigo-800/70 dark:bg-indigo-950/35 dark:text-indigo-100 sm:text-sm">
                <div className="mb-1 flex items-center gap-2 font-bold text-indigo-900 dark:text-indigo-200">
                    <Shield aria-hidden="true" className="h-4 w-4 shrink-0" />
                    <span>Floor-3 Gap Tip: Faerie Shoes or a Gria Unit</span>
                </div>
                <p>
                    Every Brightmoon Tor tower hides its one-time Tear accessory
                    route behind a Floor 3 gap that normal movement cannot
                    cross. Always bring a unit equipped with{" "}
                    <span className="font-semibold">Faerie Shoes</span>{" "}
                    (Teleport) or a{" "}
                    <span className="font-semibold">Gria</span> (natural Fly)
                    before ascending so you do not have to climb a tower twice.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {BRIGHTMOON_TOR_TOWERS.map((tower) => (
                    <article
                        key={tower.id}
                        className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-[#141824]"
                    >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5 dark:border-zinc-800">
                            <div>
                                <h3 className="text-base font-bold text-stone-900 dark:text-zinc-50">
                                    {tower.name}
                                </h3>
                                <p className="text-xs font-medium text-amber-800 dark:text-amber-300">
                                    Region: {tower.region} · {tower.floors}{" "}
                                    Floors · {tower.levelRange}
                                </p>
                            </div>
                            <span className="rounded-full border border-indigo-300 bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-900 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200">
                                Tower {tower.towerNumber}
                            </span>
                        </div>

                        <dl className="mt-3 grid gap-2.5 text-xs sm:grid-cols-2 sm:text-sm">
                            <div className="rounded border border-stone-200 bg-[#fcfaf5] p-2.5 dark:border-zinc-800 dark:bg-zinc-900/70">
                                <dt className="text-[0.68rem] font-bold uppercase text-stone-600 dark:text-zinc-400">
                                    Unlock Requirement
                                </dt>
                                <dd className="mt-1 text-stone-900 dark:text-zinc-100">
                                    {tower.unlockRequirement}
                                </dd>
                            </div>

                            <div className="rounded border border-rose-200 bg-rose-50/70 p-2.5 dark:border-rose-900/60 dark:bg-rose-950/30">
                                <dt className="text-[0.68rem] font-bold uppercase text-rose-800 dark:text-rose-300">
                                    Final Floor Watch
                                </dt>
                                <dd className="mt-1 font-medium text-stone-900 dark:text-zinc-100">
                                    {tower.finalFloorBoss}
                                </dd>
                            </div>

                            <div className="rounded border border-emerald-200 bg-emerald-50/70 p-2.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                                <dt className="text-[0.68rem] font-bold uppercase text-emerald-800 dark:text-emerald-300">
                                    Completion Reward
                                </dt>
                                <dd className="mt-1 font-semibold text-emerald-950 dark:text-emerald-100">
                                    {tower.completionReward}
                                </dd>
                                {tower.repeatableReward ? (
                                    <dd className="mt-1 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                                        Repeatable: {tower.repeatableReward}
                                    </dd>
                                ) : null}
                            </div>

                            <div className="rounded border border-amber-200 bg-amber-50/70 p-2.5 dark:border-amber-900/60 dark:bg-amber-950/30">
                                <dt className="text-[0.68rem] font-bold uppercase text-amber-900 dark:text-amber-300">
                                    Notable Steals &amp; Loot
                                </dt>
                                <dd className="mt-1 text-stone-900 dark:text-zinc-100">
                                    <ul className="list-inside list-disc space-y-0.5">
                                        {tower.notableSteals.map((steal) => (
                                            <li key={steal}>{steal}</li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                        </dl>

                        <div className="mt-3">
                            <div className="text-xs font-bold uppercase text-stone-700 dark:text-zinc-300">
                                Floor Route &amp; Tactical Tips
                            </div>
                            <ul className="mt-1.5 list-inside list-disc space-y-1 text-xs leading-relaxed text-stone-800 dark:text-zinc-200 sm:text-sm">
                                {tower.tacticalTips.map((tip) => (
                                    <li key={tip}>{tip}</li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>

            <section
                aria-labelledby="final-quest-heading"
                className="space-y-4 rounded-lg border border-amber-300/80 bg-white p-4 shadow-sm dark:border-amber-500/35 dark:bg-[#141824] sm:p-5"
            >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3 dark:border-zinc-800">
                    <div>
                        <h3
                            id="final-quest-heading"
                            className="font-display text-base font-bold text-stone-950 dark:text-amber-50 sm:text-lg"
                        >
                            {FINAL_QUEST_GUIDE.title} — {FINAL_QUEST_GUIDE.subtitle}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-amber-800 dark:text-amber-300">
                            {FINAL_QUEST_GUIDE.region} · {FINAL_QUEST_GUIDE.month} · 5 Consecutive Lv. 99 Bouts
                        </p>
                    </div>
                    <span className="grimoire-chip grimoire-chip-highlight">
                        300-Quest Postgame Bonus
                    </span>
                </div>

                <dl className="grid gap-2.5 text-xs sm:grid-cols-2 sm:text-sm">
                    <div className="rounded border border-stone-200 bg-[#fcfaf5] p-3 dark:border-zinc-800 dark:bg-zinc-900/70">
                        <dt className="text-[0.68rem] font-bold uppercase text-stone-600 dark:text-zinc-400">
                            How to Unlock
                        </dt>
                        <dd className="mt-1 leading-relaxed text-stone-900 dark:text-zinc-100">
                            {FINAL_QUEST_GUIDE.unlockRequirement} {FINAL_QUEST_GUIDE.availability}
                        </dd>
                    </div>

                    <div className="rounded border border-stone-200 bg-[#fcfaf5] p-3 dark:border-zinc-800 dark:bg-zinc-900/70">
                        <dt className="text-[0.68rem] font-bold uppercase text-stone-600 dark:text-zinc-400">
                            Rules &amp; Law
                        </dt>
                        <dd className="mt-1 leading-relaxed text-stone-900 dark:text-zinc-100">
                            {FINAL_QUEST_GUIDE.formatSummary} {FINAL_QUEST_GUIDE.lawNote}
                        </dd>
                    </div>
                </dl>

                <div className="rounded border border-amber-300 bg-amber-50/85 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-100 sm:text-sm">
                    <p className="font-bold text-amber-900 dark:text-amber-200">
                        Save Warning &amp; Repeatable EXP Trick
                    </p>
                    <p className="mt-1">{FINAL_QUEST_GUIDE.postClearWarning}</p>
                </div>

                <div>
                    <h4 className="text-xs font-bold uppercase text-stone-700 dark:text-zinc-300">
                        Recommended Party Preparation
                    </h4>
                    <ul className="mt-1.5 list-inside list-disc space-y-1 text-xs leading-relaxed text-stone-800 dark:text-zinc-200 sm:text-sm">
                        {FINAL_QUEST_GUIDE.prepTips.map((tip) => (
                            <li key={tip}>{tip}</li>
                        ))}
                    </ul>
                </div>

                <div className="grid grid-cols-1 gap-3">
                    {FINAL_QUEST_GUIDE.bouts.map((bout) => (
                        <article
                            key={bout.boutNumber}
                            className="rounded-md border border-stone-200 bg-[#fcfaf5] p-3.5 dark:border-zinc-800 dark:bg-zinc-900/60"
                        >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h4 className="text-sm font-bold text-stone-950 dark:text-zinc-50">
                                    Bout {bout.boutNumber}: {bout.clanName}
                                </h4>
                                <span
                                    className={`grimoire-chip ${
                                        bout.boutNumber === 4
                                            ? "grimoire-chip-cutoff"
                                            : "grimoire-chip-highlight"
                                    }`}
                                >
                                    {bout.threatLevel}
                                </span>
                            </div>
                            <p className="mt-1 text-xs font-semibold text-amber-900 dark:text-amber-300">
                                Enemies: {bout.enemies.join(" · ")}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-stone-800 dark:text-zinc-200 sm:text-sm">
                                <span className="font-semibold text-stone-950 dark:text-zinc-100">
                                    Key threats:{" "}
                                </span>
                                {bout.keyHazards}
                            </p>
                            <ul className="mt-1.5 list-inside list-disc space-y-1 text-xs leading-relaxed text-stone-800 dark:text-zinc-200 sm:text-sm">
                                {bout.strategy.map((step) => (
                                    <li key={step}>{step}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}

const LootSourceCard = React.memo(function LootSourceCard({
    entry,
}: {
    entry: LootSourceEntry;
}) {
    const [recipesOpen, setRecipesOpen] = React.useState(false);
    const recipes = recipesOpen ? lookupBazaarRecipesByLoot(entry.name) : [];

    return (
        <article className="rounded-lg border border-stone-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-[#141824]">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                    <h4 className="text-sm font-bold text-stone-900 dark:text-zinc-50">
                        {entry.name}
                    </h4>
                    <span className="rounded-full border border-stone-300 bg-stone-50 px-2 py-0.5 text-[0.65rem] font-semibold text-stone-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                        {entry.category}
                    </span>
                    {entry.rank ? (
                        <span className="rounded-full border border-indigo-300 bg-indigo-50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase text-indigo-900 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200">
                            Rank {entry.rank}
                        </span>
                    ) : null}
                    {entry.missable ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-rose-400 bg-rose-50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase text-rose-900 dark:border-rose-700/70 dark:bg-rose-950/60 dark:text-rose-200">
                            <AlertTriangle
                                aria-hidden="true"
                                className="h-3 w-3 shrink-0"
                            />
                            Missable
                        </span>
                    ) : null}
                </div>
                {entry.bazaarRecipeIds.length > 0 ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[0.65rem] font-semibold text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-200">
                        <BazaarAnvilPouchIcon className="h-3.5 w-3.5 shrink-0" />
                        {entry.bazaarRecipeIds.length} Bazaar
                    </span>
                ) : null}
            </div>

            <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
                {entry.sourceNotes}
            </p>

            {entry.missionRewards.length > 0 ? (
                <div className="mt-2 rounded border border-stone-200/80 bg-[#fcfaf5] px-2.5 py-1.5 text-[0.72rem] text-stone-800 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200">
                    <span className="font-semibold text-stone-900 dark:text-zinc-100">
                        Mission rewards ({entry.missionRewards.length}):{" "}
                    </span>
                    <span>
                        {entry.missionRewards
                            .slice(0, 8)
                            .map((r) => `${r.missionId} — ${r.missionName}`)
                            .join(", ")}
                        {entry.missionRewards.length > 8
                            ? ` +${entry.missionRewards.length - 8} more`
                            : ""}
                    </span>
                </div>
            ) : null}

            {entry.bazaarRecipeIds.length > 0 ? (
                <details
                    className="group mt-2 rounded border border-stone-200 bg-stone-50/80 open:border-amber-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:open:border-amber-700/70"
                    onToggle={(event) =>
                        setRecipesOpen(event.currentTarget.open)
                    }
                >
                    <summary className="flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-2.5 py-1.5 text-xs font-semibold text-amber-900 hover:bg-stone-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:text-amber-200 dark:hover:bg-zinc-800/70 [&::-webkit-details-marker]:hidden">
                        <span>
                            View {entry.bazaarRecipeIds.length} Bazaar recipe
                            {entry.bazaarRecipeIds.length === 1 ? "" : "s"}
                        </span>
                        <ChevronDown
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-stone-500 transition-transform group-open:rotate-180 dark:text-zinc-400"
                        />
                    </summary>
                    {recipesOpen ? (
                        <ul className="divide-y divide-stone-200/80 border-t border-stone-200/80 px-2.5 py-1.5 text-[0.72rem] dark:divide-zinc-800/80 dark:border-zinc-800/80">
                            {recipes.map((recipe) => (
                                <li key={recipe.id} className="py-1.5">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="font-semibold text-stone-900 dark:text-zinc-50">
                                            {recipe.result}
                                        </span>
                                        <span className="rounded-full border border-emerald-300 bg-emerald-50 px-1.5 py-px text-[0.62rem] font-semibold uppercase text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/60 dark:text-emerald-200">
                                            {recipe.rank}
                                        </span>
                                        <span className="text-[0.66rem] text-stone-600 dark:text-zinc-400">
                                            {recipe.section}
                                        </span>
                                    </div>
                                    <div className="mt-0.5 text-[0.68rem] text-stone-700 dark:text-zinc-300">
                                        Loot: {recipe.loot.join(", ")}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : null}
                </details>
            ) : null}
        </article>
    );
});

function ConsumablesAndLootTabContent() {
    const [consumableCategory, setConsumableCategory] = useGuidePreference<
        "All" | "Restorative" | "Combat"
    >("filters.codex.consumableCategory", "All");
    const [consumableQuery, setConsumableQuery] = useGuidePreference(
        "filters.codex.consumableQuery",
        "",
    );
    const [lootCategory, setLootCategory] = useGuidePreference<
        "All" | LootCategory
    >("filters.codex.lootCategory", "All");
    const [lootMissableOnly, setLootMissableOnly] = useGuidePreference(
        "filters.codex.lootMissableOnly",
        false,
    );
    const [lootQuery, setLootQuery] = useGuidePreference(
        "filters.codex.lootQuery",
        "",
    );
    const [visibleLootCount, setVisibleLootCount] =
        React.useState(LOOT_BATCH_SIZE);

    const normalizedConsumableQuery = consumableQuery.trim().toLowerCase();
    const filteredConsumables = React.useMemo(() => {
        return CONSUMABLES.filter((item) => {
            if (
                consumableCategory !== "All" &&
                item.category !== consumableCategory
            ) {
                return false;
            }
            if (!normalizedConsumableQuery) return true;
            const blob = [
                item.name,
                item.category,
                item.effect,
                ...item.cures,
                item.description,
                item.acquisition,
            ]
                .join(" ")
                .toLowerCase();
            return normalizedConsumableQuery
                .split(/\s+/)
                .every((term) => blob.includes(term));
        });
    }, [consumableCategory, normalizedConsumableQuery]);

    const normalizedLootQuery = lootQuery.trim().toLowerCase();
    const filteredLoot = React.useMemo(() => {
        return LOOT_CATALOG.filter((entry) => {
            if (lootCategory !== "All" && entry.category !== lootCategory) {
                return false;
            }
            if (lootMissableOnly && !entry.missable) {
                return false;
            }
            if (!normalizedLootQuery) return true;
            const blob = [
                entry.name,
                entry.category,
                entry.rank ?? "",
                entry.missable ? "missable" : "",
                entry.sourceNotes,
                ...entry.missionRewards.map(
                    (r) => `${r.missionId} ${r.missionName} ${r.arc}`,
                ),
            ]
                .join(" ")
                .toLowerCase();
            return normalizedLootQuery
                .split(/\s+/)
                .every((term) => blob.includes(term));
        });
    }, [lootCategory, lootMissableOnly, normalizedLootQuery]);

    React.useEffect(() => {
        setVisibleLootCount(LOOT_BATCH_SIZE);
    }, [lootCategory, lootMissableOnly, normalizedLootQuery]);

    const visibleLoot = filteredLoot.slice(0, visibleLootCount);
    const remainingLoot = Math.max(0, filteredLoot.length - visibleLoot.length);

    return (
        <div className="space-y-8">
            {/* Consumables Section */}
            <section className="space-y-3" aria-labelledby="codex-consumables-heading">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                        <h3
                            id="codex-consumables-heading"
                            className="text-base font-bold text-stone-900 dark:text-zinc-50"
                        >
                            Consumables ({CONSUMABLES.length})
                        </h3>
                        <p className="text-xs text-stone-600 dark:text-zinc-400">
                            All 19 Nintendo DS restorative and combat items with
                            shop prices, status cures, and acquisition notes.
                        </p>
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-stone-600 dark:text-zinc-400">
                        Showing {filteredConsumables.length} of{" "}
                        {CONSUMABLES.length}
                    </span>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div
                        className="flex flex-wrap gap-1.5"
                        role="group"
                        aria-label="Filter consumables by category"
                    >
                        {(["All", "Restorative", "Combat"] as const).map(
                            (category) => {
                                const active = consumableCategory === category;
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() =>
                                            setConsumableCategory(category)
                                        }
                                        className={`min-h-11 sm:min-h-9 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                                            active
                                                ? "border-indigo-500 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500"
                                                : "border-stone-300 bg-[#fffdf8] text-stone-800 hover:bg-stone-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                        }`}
                                    >
                                        {category}
                                    </button>
                                );
                            },
                        )}
                    </div>
                    <label className="block sm:w-72">
                        <span className="sr-only">
                            Search consumables by name or status cured
                        </span>
                        <input
                            type="search"
                            value={consumableQuery}
                            onChange={(e) => setConsumableQuery(e.target.value)}
                            placeholder="Search item or status cured (e.g. Oil, Toad)..."
                            className="min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-1.5 text-base text-stone-900 placeholder:text-stone-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:text-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-400"
                        />
                    </label>
                </div>

                {filteredConsumables.length === 0 ? (
                    <p
                        role="status"
                        className="rounded-lg border border-stone-200 bg-stone-50 px-4 py-6 text-center text-sm text-stone-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400"
                    >
                        No consumables match the current filter.
                    </p>
                ) : (
                    <div className="grid gap-3 md:grid-cols-2">
                        {filteredConsumables.map((item) => (
                            <article
                                key={item.id}
                                className="rounded-lg border border-stone-200 bg-white p-3.5 shadow-sm dark:border-zinc-800 dark:bg-[#141824]"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <h4 className="text-sm font-bold text-stone-900 dark:text-zinc-50">
                                            {item.name}
                                        </h4>
                                        <span
                                            className={`rounded-full border px-2 py-0.5 text-[0.65rem] font-semibold uppercase ${
                                                item.category === "Combat"
                                                    ? "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-200"
                                                    : "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-700/70 dark:bg-sky-950/60 dark:text-sky-200"
                                            }`}
                                        >
                                            {item.category}
                                        </span>
                                    </div>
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
                                </div>

                                <p className="mt-1.5 text-xs font-medium text-stone-900 dark:text-zinc-100">
                                    {item.effect}
                                </p>

                                {item.cures.length > 0 ? (
                                    <div className="mt-1.5 flex flex-wrap items-center gap-1">
                                        <span className="text-[0.68rem] font-semibold text-emerald-800 dark:text-emerald-300">
                                            Cures:
                                        </span>
                                        {item.cures.map((status) => (
                                            <span
                                                key={status}
                                                className="rounded-full border border-emerald-300 bg-emerald-50 px-1.5 py-px text-[0.65rem] font-medium text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/50 dark:text-emerald-200"
                                            >
                                                {status}
                                            </span>
                                        ))}
                                    </div>
                                ) : null}

                                <p className="mt-1.5 text-xs italic text-stone-600 dark:text-zinc-400">
                                    {item.description}
                                </p>

                                <p className="mt-1.5 text-[0.72rem] text-stone-700 dark:text-zinc-300">
                                    <span className="font-semibold text-stone-900 dark:text-zinc-100">
                                        Acquisition:{" "}
                                    </span>
                                    {item.acquisition}
                                </p>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {/* Loot Sources Directory */}
            <section
                className="space-y-3 border-t border-stone-200 pt-6 dark:border-zinc-800"
                aria-labelledby="codex-loot-heading"
            >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                        <h3
                            id="codex-loot-heading"
                            className="text-base font-bold text-stone-900 dark:text-zinc-50"
                        >
                            Loot Sources Directory ({LOOT_CATALOG.length})
                        </h3>
                        <p className="text-xs text-stone-600 dark:text-zinc-400">
                            Search Bazaar materials by category, missable status,
                            mission rewards, and steal/drop guidance.
                        </p>
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-stone-600 dark:text-zinc-400">
                        Showing {visibleLoot.length} of {filteredLoot.length}
                    </span>
                </div>

                <div className="space-y-2.5">
                    <div
                        className="flex flex-wrap gap-1.5"
                        role="group"
                        aria-label="Filter loot by category"
                    >
                        {LOOT_CATEGORY_FILTERS.map((category) => {
                            const active = lootCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setLootCategory(category)}
                                    className={`min-h-11 sm:min-h-9 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                                        active
                                            ? "border-indigo-500 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500"
                                            : "border-stone-300 bg-[#fffdf8] text-stone-800 hover:bg-stone-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                    }`}
                                >
                                    {category}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <label className="block flex-1">
                            <span className="sr-only">Search loot sources</span>
                            <input
                                type="search"
                                value={lootQuery}
                                onChange={(e) => setLootQuery(e.target.value)}
                                placeholder="Search loot, mission, or location (e.g. Flutegrass, Scarletite)..."
                                className="min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-1.5 text-base text-stone-900 placeholder:text-stone-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:text-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-400"
                            />
                        </label>
                        <button
                            type="button"
                            aria-pressed={lootMissableOnly}
                            onClick={() =>
                                setLootMissableOnly((current) => !current)
                            }
                            className={`inline-flex min-h-11 sm:min-h-9 items-center justify-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                                lootMissableOnly
                                    ? "border-rose-500 bg-rose-100 text-rose-950 dark:border-rose-400/80 dark:bg-rose-950/60 dark:text-rose-100"
                                    : "border-stone-300 bg-[#fffdf8] text-stone-800 hover:border-rose-400 hover:bg-rose-50/70 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-rose-500/70"
                            }`}
                        >
                            <AlertTriangle
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0"
                            />
                            <span>Missable only</span>
                        </button>
                    </div>
                </div>

                {filteredLoot.length === 0 ? (
                    <p
                        role="status"
                        className="rounded-lg border border-stone-200 bg-stone-50 px-4 py-6 text-center text-sm text-stone-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400"
                    >
                        No loot items match the current search and filters.
                    </p>
                ) : (
                    <>
                        <div className="grid gap-3 md:grid-cols-2">
                            {visibleLoot.map((entry) => (
                                <LootSourceCard
                                    key={entry.name}
                                    entry={entry}
                                />
                            ))}
                        </div>
                        {remainingLoot > 0 ? (
                            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setVisibleLootCount((count) =>
                                            Math.min(
                                                count + LOOT_BATCH_SIZE,
                                                filteredLoot.length,
                                            ),
                                        )
                                    }
                                    className="inline-flex min-h-11 items-center justify-center rounded-md border border-indigo-500 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-950 hover:bg-indigo-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-indigo-500/70 dark:bg-indigo-950/50 dark:text-indigo-100 dark:hover:bg-indigo-900/60"
                                >
                                    Show next{" "}
                                    {Math.min(LOOT_BATCH_SIZE, remainingLoot)}{" "}
                                    loot items
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setVisibleLootCount(filteredLoot.length)
                                    }
                                    className="inline-flex min-h-11 items-center justify-center rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                >
                                    Show all {filteredLoot.length}
                                </button>
                            </div>
                        ) : null}
                    </>
                )}
            </section>
        </div>
    );
}

function DifficultyAndLootRulesTabContent() {
    return (
        <div className="space-y-4">
            <div>
                <h3 className="text-base font-bold text-stone-900 dark:text-zinc-50">
                    Difficulty &amp; Loot Mechanics
                </h3>
                <p className="mt-0.5 text-xs text-stone-600 dark:text-zinc-400">
                    Verified Nintendo DS rules covering Normal vs. Hard Mode,
                    Loot Lv. 1–4 steals, battle drops, Law Bonuses, and one-time
                    missable materials.
                </p>
            </div>

            <div className="space-y-3">
                {DIFFICULTY_AND_LOOT_RULES.map((rule) => (
                    <article
                        key={rule.id}
                        className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-[#141824]"
                    >
                        <h4 className="text-sm font-bold text-stone-900 dark:text-zinc-50 sm:text-base">
                            {rule.title}
                        </h4>
                        <p className="mt-1 text-xs font-medium leading-relaxed text-indigo-900 dark:text-indigo-200">
                            {rule.summary}
                        </p>
                        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
                            {rule.details.map((detail) => (
                                <li key={detail}>{detail}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </div>
    );
}

export function BestiaryReferencePanel(): JSX.Element {
    const [activeTab, setActiveTab] = useGuidePreference<CodexTabId>(
        "selection.codex.tab",
        "bestiary",
    );
    const tabListId = React.useId();
    const tabRefs = React.useRef<Record<CodexTabId, HTMLButtonElement | null>>({
        bestiary: null,
        scions: null,
        auctions: null,
        brightmoon: null,
        "consumables-loot": null,
        rules: null,
    });

    const handleTabKeyDown = (
        event: React.KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) => {
        let nextIndex: number | null = null;
        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % CODEX_TABS.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + CODEX_TABS.length) % CODEX_TABS.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = CODEX_TABS.length - 1;
        }

        if (nextIndex !== null) {
            event.preventDefault();
            const nextTab = CODEX_TABS[nextIndex].id;
            setActiveTab(nextTab);
            tabRefs.current[nextTab]?.focus();
        }
    };

    return (
        <Panel
            title="Bestiary & Game Reference"
            subtitle="Look up all 97 monsters, named bosses, and 13 Scions. Find auction prizes, Brightmoon Tor maps, items and loot, and what changes on Hard Mode."
            tone="indigo"
            defaultOpen={true}
            preferenceKey="reference.bestiaryCodex"
        >
            <div className="space-y-4">
                {/* WAI-ARIA Tablist */}
                <div
                    role="tablist"
                    aria-label="Bestiary and reference sections"
                    className="flex flex-wrap gap-1.5 border-b border-stone-200 pb-2.5 dark:border-zinc-800"
                >
                    {CODEX_TABS.map((tab, index) => {
                        const isSelected = activeTab === tab.id;
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                ref={(el) => {
                                    tabRefs.current[tab.id] = el;
                                }}
                                id={`${tabListId}-tab-${tab.id}`}
                                role="tab"
                                type="button"
                                aria-selected={isSelected}
                                aria-controls={`${tabListId}-panel-${tab.id}`}
                                tabIndex={isSelected ? 0 : -1}
                                onClick={() => setActiveTab(tab.id)}
                                onKeyDown={(e) => handleTabKeyDown(e, index)}
                                className={`inline-flex min-h-11 items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-800 sm:text-sm dark:focus-visible:ring-amber-300 ${
                                    isSelected
                                        ? "border-amber-400/80 bg-[#9e1b20] text-[#fff9ec] shadow-sm dark:border-amber-300/70 dark:bg-[#9c1f24] dark:text-[#fff9ec]"
                                        : "border-[var(--rift-gold-soft)] bg-[#fffcf5] text-stone-800 hover:bg-[#f7eedb] dark:border-amber-500/25 dark:bg-[#1e1316] dark:text-stone-200 dark:hover:bg-[#2b1a1d]"
                                }`}
                            >
                                {isSelected ? (
                                    <CrimsonQuillCursor className="h-3.5 w-3.5 shrink-0 text-amber-200" />
                                ) : null}
                                <Icon className="h-4 w-4 shrink-0" />
                                <span>{tab.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Active Tabpanel */}
                <div
                    id={`${tabListId}-panel-${activeTab}`}
                    role="tabpanel"
                    aria-labelledby={`${tabListId}-tab-${activeTab}`}
                    tabIndex={0}
                    className="focus:outline-none"
                >
                    {activeTab === "bestiary" ? <BestiaryTabContent /> : null}
                    {activeTab === "scions" ? <ScionsTabContent /> : null}
                    {activeTab === "auctions" ? (
                        <AuctionHouseTabContent />
                    ) : null}
                    {activeTab === "brightmoon" ? (
                        <BrightmoonTorTabContent />
                    ) : null}
                    {activeTab === "consumables-loot" ? (
                        <ConsumablesAndLootTabContent />
                    ) : null}
                    {activeTab === "rules" ? (
                        <DifficultyAndLootRulesTabContent />
                    ) : null}
                </div>
            </div>
        </Panel>
    );
}

export default BestiaryReferencePanel;
