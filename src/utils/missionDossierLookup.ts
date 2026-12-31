import { ABILITIES } from "../data/abilities/abilities";
import { BAZAAR_RECIPES } from "../data/bazaarRecipes";
import { BLUE_MAGICK_REFERENCE } from "../data/blueMagickReference";
import { CONSUMABLES, type ConsumableItem } from "../data/consumables";
import { EQUIPMENT, type EquipmentMeta } from "../data/equipment/equipment";
import {
    JOB_REFERENCE_DETAILS,
    getJobPrerequisites,
} from "../data/jobReferenceDetails";
import {
    getLootSourceEntry,
    type LootSourceEntry,
} from "../data/lootCatalog";
import { RACE_JOBS } from "../data/races/raceJobs";
import type { BazaarRecipe, Enemy } from "../types/ffta2";
import {
    buildEquipmentStatEntries,
    type EquipmentStatEntry,
} from "./equipmentStats";

export { buildEquipmentStatEntries };
export type { ConsumableItem, EquipmentStatEntry, LootSourceEntry };

export interface JobDossierDetail {
    name: string;
    races: readonly string[];
    matchedRace?: string;
    summary: string | null;
    prerequisites: string | null;
    abilityCount: number;
}

export interface BlueMagickMonsterSpell {
    abilityId: string;
    name: string;
    description: string;
    mp: number | null;
    range: string | null;
    requiresControl: boolean;
    requiresReraise: boolean;
    learningNote: string;
}

const EMPTY_BAZAAR_RECIPES: readonly BazaarRecipe[] = Object.freeze([]);
const EMPTY_BLUE_MAGICK: readonly BlueMagickMonsterSpell[] = Object.freeze([]);

const TRAILING_QTY_RE = /\s*(?:[x×]\s*\d+|\(\s*[x×]?\s*\d+\s*\))\s*$/i;
const LEADING_QTY_RE = /^\s*(?:\d+\s*[x×]|[x×]\s*\d+|\(\s*[x×]?\s*\d+\s*\))\s+/i;
const LEADING_SOURCE_PREFIX_RE = /^\s*(?:chest|urn|steal|drop|reward)\s*:\s*/i;

export function normalizeLookupKey(value: string): string {
    return value
        .trim()
        .replace(/[’‘`]/g, "'")
        .replace(/[–—]/g, "-")
        .replace(/\s+/g, " ")
        .toLowerCase();
}

export function stripQuantityAnnotations(value: string): string {
    let cleaned = value.trim();
    let previous = "";
    while (cleaned !== previous) {
        previous = cleaned;
        cleaned = cleaned
            .replace(TRAILING_QTY_RE, "")
            .replace(LEADING_QTY_RE, "")
            .trim();
    }
    return cleaned;
}

// ---------------------------------------------------------------------------
// 1. O(1) Equipment Lookup Map (lazy-initialized)
// ---------------------------------------------------------------------------
let equipmentLookupMapCache: ReadonlyMap<string, EquipmentMeta> | null = null;

function getEquipmentLookupMap(): ReadonlyMap<string, EquipmentMeta> {
    if (equipmentLookupMapCache) return equipmentLookupMapCache;
    const map = new Map<string, EquipmentMeta>();
    for (const item of Object.values(EQUIPMENT)) {
        if (item.name) {
            map.set(normalizeLookupKey(item.name), item);
        }
        if (item.id) {
            const idKey = normalizeLookupKey(item.id);
            if (!map.has(idKey)) {
                map.set(idKey, item);
            }
        }
    }
    equipmentLookupMapCache = map;
    return map;
}

export function lookupEquipment(name: string): EquipmentMeta | undefined {
    if (!name) return undefined;

    const directKey = normalizeLookupKey(name);
    if (!directKey) return undefined;

    const equipmentMap = getEquipmentLookupMap();
    const directMatch = equipmentMap.get(directKey);
    if (directMatch) return directMatch;

    const stripped = stripQuantityAnnotations(name);
    if (!stripped) return undefined;

    const strippedKey = normalizeLookupKey(stripped);
    if (strippedKey !== directKey) {
        const strippedMatch = equipmentMap.get(strippedKey);
        if (strippedMatch) return strippedMatch;
    }

    const withoutSourcePrefix = stripped.replace(LEADING_SOURCE_PREFIX_RE, "").trim();
    if (withoutSourcePrefix && withoutSourcePrefix !== stripped) {
        const prefixMatch = equipmentMap.get(normalizeLookupKey(withoutSourcePrefix));
        if (prefixMatch) return prefixMatch;
    }

    return undefined;
}

// ---------------------------------------------------------------------------
// 2. O(1) Bazaar Recipes by Loot Lookup Map (lazy-initialized)
// ---------------------------------------------------------------------------
let bazaarByLootMapCache: ReadonlyMap<string, readonly BazaarRecipe[]> | null =
    null;

function getBazaarByLootMap(): ReadonlyMap<string, readonly BazaarRecipe[]> {
    if (bazaarByLootMapCache) return bazaarByLootMapCache;
    const mutable = new Map<string, BazaarRecipe[]>();

    for (const recipe of BAZAAR_RECIPES) {
        const seenInRecipe = new Set<string>();
        for (const lootItem of recipe.loot) {
            const key = normalizeLookupKey(stripQuantityAnnotations(lootItem));
            if (!key || seenInRecipe.has(key)) continue;
            seenInRecipe.add(key);

            const bucket = mutable.get(key);
            if (bucket) {
                bucket.push(recipe);
            } else {
                mutable.set(key, [recipe]);
            }
        }
    }

    bazaarByLootMapCache = mutable;
    return mutable;
}

export function lookupBazaarRecipesByLoot(
    lootName: string,
): readonly BazaarRecipe[] {
    if (!lootName) return EMPTY_BAZAAR_RECIPES;

    const directKey = normalizeLookupKey(lootName);
    if (!directKey) return EMPTY_BAZAAR_RECIPES;

    const bazaarMap = getBazaarByLootMap();
    const directMatch = bazaarMap.get(directKey);
    if (directMatch) return directMatch;

    const stripped = stripQuantityAnnotations(lootName);
    if (!stripped) return EMPTY_BAZAAR_RECIPES;

    const strippedKey = normalizeLookupKey(stripped);
    if (strippedKey !== directKey) {
        return bazaarMap.get(strippedKey) ?? EMPTY_BAZAAR_RECIPES;
    }

    return EMPTY_BAZAAR_RECIPES;
}

// ---------------------------------------------------------------------------
// 3. O(1) Job Detail Lookup Map (lazy-initialized)
// ---------------------------------------------------------------------------
let jobDetailLookupMapCache: ReadonlyMap<string, JobDossierDetail> | null =
    null;

function getJobDetailLookupMap(): ReadonlyMap<string, JobDossierDetail> {
    if (jobDetailLookupMapCache) return jobDetailLookupMapCache;
    const map = new Map<string, JobDossierDetail>();
    const raceEntriesByJob = new Map<
        string,
        { displayName: string; races: string[]; summary: string | null }
    >();

    for (const group of RACE_JOBS) {
        for (const job of group.jobs) {
            const key = normalizeLookupKey(job.name);
            const existing = raceEntriesByJob.get(key);
            if (existing) {
                if (!existing.races.includes(group.race)) {
                    existing.races.push(group.race);
                }
                if (!existing.summary && job.summary) {
                    existing.summary = job.summary;
                }
            } else {
                raceEntriesByJob.set(key, {
                    displayName: job.name,
                    races: [group.race],
                    summary: job.summary || null,
                });
            }
        }
    }

    const refByKey = new Map<
        string,
        { displayName: string; prerequisites: string | null; abilityCount: number }
    >();
    for (const [jobName, detail] of Object.entries(JOB_REFERENCE_DETAILS)) {
        refByKey.set(normalizeLookupKey(jobName), {
            displayName: jobName,
            prerequisites: detail.prerequisites,
            abilityCount: Object.keys(detail.abilities).length,
        });
    }

    const allKeys = new Set<string>([
        ...raceEntriesByJob.keys(),
        ...refByKey.keys(),
    ]);

    for (const key of allKeys) {
        const raceEntry = raceEntriesByJob.get(key);
        const refEntry = refByKey.get(key);

        const name = refEntry?.displayName ?? raceEntry?.displayName ?? key;
        const races = raceEntry ? raceEntry.races : [];
        const baseRecord: JobDossierDetail = {
            name,
            races,
            summary: raceEntry?.summary ?? null,
            prerequisites: refEntry?.prerequisites ?? null,
            abilityCount: refEntry?.abilityCount ?? 0,
        };

        map.set(key, baseRecord);

        // Register race-qualified aliases such as "Moogle Black Mage" and "Viera White Mage"
        for (const race of races) {
            if (race === "Special") continue;
            const qualifiedRecord: JobDossierDetail = {
                ...baseRecord,
                prerequisites: getJobPrerequisites(name, race),
                matchedRace: race,
            };
            map.set(normalizeLookupKey(`${race} ${name}`), qualifiedRecord);
            map.set(normalizeLookupKey(`${name} (${race})`), qualifiedRecord);
        }
    }

    jobDetailLookupMapCache = map;
    return map;
}

export function lookupJobDetail(
    jobName: string,
): JobDossierDetail | undefined {
    if (!jobName) return undefined;
    const key = normalizeLookupKey(jobName);
    if (!key) return undefined;
    return getJobDetailLookupMap().get(key);
}

// ---------------------------------------------------------------------------
// 4. O(1) Blue Magick by Monster Lookup Map (lazy-initialized)
// ---------------------------------------------------------------------------
let blueMagickByMonsterMapCache: ReadonlyMap<
    string,
    readonly BlueMagickMonsterSpell[]
> | null = null;

function getBlueMagickByMonsterMap(): ReadonlyMap<
    string,
    readonly BlueMagickMonsterSpell[]
> {
    if (blueMagickByMonsterMapCache) return blueMagickByMonsterMapCache;
    const mutable = new Map<string, BlueMagickMonsterSpell[]>();
    const blueMageRef = JOB_REFERENCE_DETAILS["Blue Mage"]?.abilities;

    for (const [abilityId, ref] of Object.entries(BLUE_MAGICK_REFERENCE)) {
        const abilityMeta =
            ABILITIES[abilityId] ??
            (abilityId === "cornered" ? ABILITIES["limit-glove"] : undefined);
        const jobRef = blueMageRef?.[abilityId];

        const learningNote =
            ref.note ??
            "Naturally cast on your clan — equip the Learn passive (Light Saber) and have the learner survive being hit by this spell.";

        const spell: BlueMagickMonsterSpell = {
            abilityId,
            name: abilityMeta?.name ?? abilityId,
            description: abilityMeta?.description?.join(" ") ?? "",
            mp: jobRef?.mp ?? null,
            range: jobRef?.range ?? null,
            requiresControl: ref.requiresControl === true,
            requiresReraise: ref.bringReraise === true,
            learningNote,
        };

        for (const source of ref.sources) {
            const key = normalizeLookupKey(source);
            if (!key) continue;

            const bucket = mutable.get(key);
            if (bucket) {
                bucket.push(spell);
            } else {
                mutable.set(key, [spell]);
            }

            const spaceVariant = key.replace(/-/g, " ");
            if (spaceVariant !== key) {
                const variantBucket = mutable.get(spaceVariant);
                if (variantBucket) {
                    variantBucket.push(spell);
                } else {
                    mutable.set(spaceVariant, [spell]);
                }
            }
        }
    }

    blueMagickByMonsterMapCache = mutable;
    return mutable;
}

export function lookupBlueMagickByMonster(
    monsterName: string,
): readonly BlueMagickMonsterSpell[] {
    if (!monsterName) return EMPTY_BLUE_MAGICK;
    const key = normalizeLookupKey(monsterName);
    if (!key) return EMPTY_BLUE_MAGICK;
    return getBlueMagickByMonsterMap().get(key) ?? EMPTY_BLUE_MAGICK;
}

export function lookupBlueMagickForEnemy(enemy: Enemy): readonly BlueMagickMonsterSpell[] {
    const byJob = lookupBlueMagickByMonster(enemy.job);
    const candidates = byJob.length ? byJob : lookupBlueMagickByMonster(enemy.name);
    const primary = enemy.abilities?.A1?.abilityIds;
    const secondary = enemy.abilities?.A2?.abilityIds;
    if (!candidates.length || (!primary && !secondary)) return candidates;

    return candidates.filter(({ abilityId }) => {
        const castId = abilityId === "cornered" ? "limit-glove" : abilityId;
        return primary?.includes(castId) || secondary?.includes(castId);
    });
}

// ---------------------------------------------------------------------------
// 5. O(1) Consumables Lookup Map (lazy-initialized)
// ---------------------------------------------------------------------------
let consumableLookupMapCache: ReadonlyMap<string, ConsumableItem> | null = null;

function getConsumableLookupMap(): ReadonlyMap<string, ConsumableItem> {
    if (consumableLookupMapCache) return consumableLookupMapCache;
    const map = new Map<string, ConsumableItem>();
    for (const item of CONSUMABLES) {
        const key = normalizeLookupKey(item.name);
        if (key) {
            map.set(key, item);
        }
        const idKey = normalizeLookupKey(item.id);
        if (idKey && !map.has(idKey)) {
            map.set(idKey, item);
        }
    }
    consumableLookupMapCache = map;
    return map;
}

export function lookupConsumable(
    rawName: string,
): ConsumableItem | undefined {
    if (!rawName) return undefined;
    const stripped = stripQuantityAnnotations(rawName);
    const key = normalizeLookupKey(stripped);
    if (!key) return undefined;
    return getConsumableLookupMap().get(key);
}

// ---------------------------------------------------------------------------
// 6. O(1) Loot Source Catalog Lookup
// ---------------------------------------------------------------------------
export function lookupLootSource(
    rawName: string,
): LootSourceEntry | undefined {
    if (!rawName) return undefined;
    const stripped = stripQuantityAnnotations(rawName);
    if (!stripped) return undefined;
    return getLootSourceEntry(stripped);
}
