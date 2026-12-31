/**
 * Dynamic & curated Loot Source Catalog for
 * Final Fantasy Tactics A2: Grimoire of the Rift.
 *
 * Indexes every unique loot ingredient from BAZAAR_RECIPES plus non-equipment,
 * non-consumable loot rewards from MISSION_LOOT_REWARD_INDEX, paired with verified official
 * Nintendo DS English Loot Categories (8 classes, 204 ROM table 18 materials)
 * and curated acquisition/missable guidance without fabricating drop rates.
 */

import { BAZAAR_RECIPES } from "./bazaarRecipes";
import { CONSUMABLES } from "./consumables";
import { EQUIPMENT } from "./equipment/equipment";
import { MISSION_LOOT_REWARD_INDEX } from "./missionLootRewardIndex";

export type LootCategory =
    | "Magicite"
    | "Metals"
    | "Skins"
    | "Bones"
    | "Flora"
    | "Timber"
    | "Philtre"
    | "Cloth"
    | "Other";

export interface LootSourceEntry {
    name: string;
    category: LootCategory;
    rank?: string;
    missable?: boolean;
    missionRewards: Array<{ missionId: string; missionName: string; arc: string }>;
    bazaarRecipeIds: string[];
    sourceNotes: string;
}

interface CuratedLootMeta {
    missable?: boolean;
    sourceNotes: string;
}

const LOOT_CATEGORY_BY_KEY: Readonly<Record<string, LootCategory>> = {
    // Magicite (28)
    "earthwyrm crystal": "Magicite",
    "windgod crystal": "Magicite",
    "waterwyrd crystal": "Magicite",
    "firebird crystal": "Magicite",
    "snowcat crystal": "Magicite",
    "stormsoul crystal": "Magicite",
    "lightwing crystal": "Magicite",
    "darklord crystal": "Magicite",
    "high arcana": "Magicite",
    "mind ceffyl": "Magicite",
    "body ceffyl": "Magicite",
    "wind sigil": "Magicite",
    "earth sigil": "Magicite",
    "fire sigil": "Magicite",
    "water sigil": "Magicite",
    "storm sigil": "Magicite",
    "ice sigil": "Magicite",
    "tarkov crystal": "Magicite",
    "fire stone": "Magicite",
    "ice stone": "Magicite",
    "storm stone": "Magicite",
    "holy stone": "Magicite",
    "dark stone": "Magicite",
    "low arcana": "Magicite",
    "soul ceffyl": "Magicite",
    "earth stone": "Magicite",
    "wind stone": "Magicite",
    "water stone": "Magicite",

    // Metals (27)
    mythril: "Metals",
    scarletite: "Metals",
    orichalcum: "Metals",
    einherjarium: "Metals",
    "gold chalice": "Metals",
    "bundle of needles": "Metals",
    adamantite: "Metals",
    "crusite alloy": "Metals",
    "mysidia alloy": "Metals",
    gemsteel: "Metals",
    "moon ring": "Metals",
    "zodiac ore": "Metals",
    leestone: "Metals",
    "adamant alloy": "Metals",
    damascus: "Metals",
    zincatite: "Metals",
    "dipraeu bronze": "Metals",
    platinum: "Metals",
    "gun gear": "Metals",
    "cursed coin": "Metals",
    zinconium: "Metals",
    "xergis tin": "Metals",
    "cruzle brass": "Metals",
    "gikhet lead": "Metals",
    "clock gear": "Metals",
    "trusty frying pan": "Metals",
    "sanative needle": "Metals",

    // Skins (21)
    "prime tanned hide": "Skins",
    "prime pelt": "Skins",
    "pink tail": "Skins",
    "cockatrice skin": "Skins",
    "tanned beast hide": "Skins",
    "tyrant hide": "Skins",
    "quality hide": "Skins",
    "giant's tanned hide": "Skins",
    "tanned tyrant hide": "Skins",
    "coeurl pelt": "Skins",
    "quality pelt": "Skins",
    "rabbit tail": "Skins",
    "tiger hide": "Skins",
    "chocobo skin": "Skins",
    "rat pelt": "Skins",
    "snake skin": "Skins",
    "tanned hide": "Skins",
    "wolf pelt": "Skins",
    "rabbit pelt": "Skins",
    "rat tail": "Skins",
    "bat tail": "Skins",

    // Bones (33)
    "emperor scale": "Bones",
    "beastlord horn": "Bones",
    "wyvern fang": "Bones",
    "ancient turtle shell": "Bones",
    "blood-darkened bone": "Bones",
    "wyrm carapace": "Bones",
    "vampyr fang": "Bones",
    "spiral incisor": "Bones",
    "alraune drill": "Bones",
    "star fragments": "Bones",
    "dragon bone": "Bones",
    "sturdy bone": "Bones",
    "mirror scale": "Bones",
    "cod scale": "Bones",
    "battlewyrm carapace": "Bones",
    "great serpent's fang": "Bones",
    "zingu pearl": "Bones",
    "coral fragments": "Bones",
    "aged turtle shell": "Bones",
    skull: "Bones",
    "animal bone": "Bones",
    "bomb shell": "Bones",
    "lamia scale": "Bones",
    molting: "Bones",
    "iron carapace": "Bones",
    "insect husk": "Bones",
    "pointed horn": "Bones",
    "crooked fang": "Bones",
    "gimble stalk": "Bones",
    "zingu pearl shell": "Bones",
    "fury fragments": "Bones",
    "turtle shell": "Bones",
    "bone chips": "Bones",

    // Flora (34)
    flutegrass: "Flora",
    screamroot: "Flora",
    "aurea pollen": "Flora",
    "malboro flower": "Flora",
    kalos: "Flora",
    goldcap: "Flora",
    "magick fruit": "Flora",
    "suspect mushroom": "Flora",
    "spiral vine": "Flora",
    "four-leaf clover": "Flora",
    "moon bloom": "Flora",
    leucojum: "Flora",
    hedychium: "Flora",
    onion: "Flora",
    "hedychium pollen": "Flora",
    "pearl moss": "Flora",
    "tomato stalk": "Flora",
    "telaq flower": "Flora",
    "silk bloom": "Flora",
    "marriom heather": "Flora",
    "prima petal": "Flora",
    nepenthis: "Flora",
    "recall grass": "Flora",
    whisperweed: "Flora",
    "ladies' tresses": "Flora",
    "power fruit": "Flora",
    "succulent fruit": "Flora",
    "cactus fruit": "Flora",
    "tiny mushrooms": "Flora",
    "faren pollen": "Flora",
    "malboro vine": "Flora",
    "sturdy vine": "Flora",
    "ball moss": "Flora",
    peppergrass: "Flora",

    // Timber (22)
    stradivari: "Timber",
    strawood: "Timber",
    mahbeny: "Timber",
    godwood: "Timber",
    quince: "Timber",
    gurnat: "Timber",
    "kuraisle boxwood": "Timber",
    wyrmtwig: "Timber",
    divariwood: "Timber",
    "quality lumber": "Timber",
    kempas: "Timber",
    agathis: "Timber",
    "red geeps": "Timber",
    "rose branch": "Timber",
    "pagoda wood": "Timber",
    moonwood: "Timber",
    danbukwood: "Timber",
    cottonflue: "Timber",
    waltwood: "Timber",
    "mape wood": "Timber",
    spruce: "Timber",
    birch: "Timber",

    // Philtre (18)
    "putrid liquid": "Philtre",
    "hero tonic": "Philtre",
    "fiend's blood": "Philtre",
    "silver liquid": "Philtre",
    "unpurified ether": "Philtre",
    "crusader tonic": "Philtre",
    "strange liquid": "Philtre",
    "aqua galac": "Philtre",
    "clear sap": "Philtre",
    "sweet sap": "Philtre",
    "yellow liquid": "Philtre",
    "foul liquid": "Philtre",
    "healing water": "Philtre",
    "malboro wine": "Philtre",
    "bitter sap": "Philtre",
    "green liquid": "Philtre",
    "fresh water": "Philtre",
    "cloudy sap": "Philtre",

    // Cloth (21)
    "demon feather": "Cloth",
    "wyvern wing": "Cloth",
    "spider silk": "Cloth",
    "rainbow thread": "Cloth",
    "windslicer pinion": "Cloth",
    "black thread": "Cloth",
    "white thread": "Cloth",
    "fine wool": "Cloth",
    "superior silk thread": "Cloth",
    velvet: "Cloth",
    "bat wing": "Cloth",
    "dirty wool": "Cloth",
    wool: "Cloth",
    "aged linen thread": "Cloth",
    "silk thread": "Cloth",
    "soft cotton": "Cloth",
    "ahriman wing": "Cloth",
    "faerie wing": "Cloth",
    "small feather": "Cloth",
    "large feather": "Cloth",
    "giant feather": "Cloth",
};

const CURATED_LOOT_METADATA: Readonly<Record<string, CuratedLootMeta>> = {
    flutegrass: {
        missable: true,
        sourceNotes:
            "PERMANENTLY MISSABLE & UNIQUE (1 per playthrough): Obtained exclusively from ME-08 (Making Music — Flutegrass Battle) in Sant D'alsa Bluff. Clear it inside D4-01 (after accepting the bill or straight after Aisenfield) BEFORE turning in Strawood in Fluorgis or crafting Hurdy's Request. Used ONLY with Strawood to craft Shining Lute.",
    },
    strawood: {
        sourceNotes:
            "UNIQUE (1 per playthrough): Obtained from D4-01 (Making Music) in Aisenfield. Forces a one-time Bazaar choice in Hurdy's Request between Shining Lute (Strawood + Flutegrass; also winnable from D1-07) and Brilliant Theorbo (Strawood + Spiral Vine; also obtainable in E1-04 by waiting until the 3rd stopwatch tick passes on the turn bar for rounds 4–5 — aim for round 4, since rounds 1–3 [0–2 stopwatch ticks] award Nirvana and the exact upper cutoff past round 5 is not confirmed — or Special Rank A in ME-44 The Luck-Stick Trader in Fluorgis as a backup).",
    },
    "high arcana": {
        sourceNotes:
            "Premier endgame Magicite for Excalibur, Tournesol, Staff of the Magi, Lordly Robe, Sage's Robe, and Minerva Bustier. Earned from high-rank mission rewards, Law Bonuses, and rare Loot Lv. 4 steals/drops.",
    },
    "low arcana": {
        sourceNotes:
            "High-demand Magicite for Maximillian, Orb of Minwu, Ragetsu-denbu, and Empyreal Armband. Earned from Wanted: Tonberrian, mid/late-game Loot Lv. 3–4 steals, and Law Bonus pools.",
    },
    "lightwing crystal": {
        sourceNotes:
            "Top-tier Holy Magicite for Angel Ring, Seventh Heaven, Nirvana, Zanmato, Ever Robe, and The Fallen Angel. Awarded by late-game/postgame missions and high-rank Loot Lv. 4 steals.",
    },
    "darklord crystal": {
        sourceNotes:
            "Top-tier Dark Magicite for Diabolique, Ebon Blade, Death Claws, Heretic Rod, and Black Hat. Awarded by late-game missions and high-rank Loot Lv. 4 steals.",
    },
    scarletite: {
        sourceNotes:
            "Rare endgame Metal used for Tournesol and top-tier weapons/armor. Earned from late-game mission rewards, Law Bonuses, and high-rank Loot Lv. 4 steals/drops.",
    },
    orichalcum: {
        sourceNotes:
            "Rare endgame Metal for elite daggers, swords, and shields. Obtained from high-rank mission rewards, Law Bonuses, and Loot Lv. 4 steals.",
    },
    adamantite: {
        sourceNotes:
            "Endgame heavy Metal for Adamant Armor and top-tier defensive gear. Dropped/stolen (Loot Lv. 3–4) from high-rank Shelling/Adamantitan foes and late-game mission rewards.",
    },
    gemsteel: {
        sourceNotes:
            "High-demand mid/late-game Metal for katanas, blades, and heavy armor. Obtained from story/optional mission rewards (including C3-01 and D4-11), Law Bonuses, and Loot Lv. 3–4 steals.",
    },
    damascus: {
        sourceNotes:
            "Versatile mid-game Metal used across numerous swords, spears, and shields. Obtained from mission rewards, tile pickups, and Loot Lv. 2–3 steals/drops.",
    },
    mythril: {
        sourceNotes:
            "Rare Metal for endgame Mythril-tier gear. Earned from high-rank mission rewards, Law Bonuses, and Loot Lv. 4 steals.",
    },
    einherjarium: {
        sourceNotes:
            "Rare endgame Metal used in top-tier weapons and armor. Obtained from late-game mission rewards, Law Bonuses, and high-rank Loot Lv. 4 steals.",
    },
    "moon ring": {
        sourceNotes:
            "High-tier Metal for late-game accessories and gear. Obtained from mission rewards, Law Bonuses, and Loot Lv. 3–4 steals/drops.",
    },
    "zodiac ore": {
        sourceNotes:
            "Rare Metal for high-rank weapons and accessories. Obtained from late-game mission rewards, Law Bonuses, and Loot Lv. 3–4 steals.",
    },
    "cursed coin": {
        sourceNotes:
            "Mid-game Metal dropped/stolen from Baknamy, Undead, and Mimic-family encounters, plus mission rewards and tile pickups.",
    },
    "pink tail": {
        sourceNotes:
            "Ultra-rare endgame Skin used in top-tier armor and accessories. Obtained from high-rank mission rewards, Law Bonuses, and rare Loot Lv. 4 steals.",
    },
    "prime tanned hide": {
        sourceNotes:
            "Top-tier Skin for endgame light armor and boots. Obtained from high-rank beast/Behemoth drops, Loot Lv. 4 steals, and late-game mission rewards.",
    },
    "prime pelt": {
        sourceNotes:
            "Top-tier Skin for endgame cloaks, vests, and accessories. Obtained from high-rank beast/Werewolf drops, Loot Lv. 4 steals, and late-game mission rewards.",
    },
    "quality pelt": {
        sourceNotes:
            "Mid-game Skin dropped/stolen from Wolf, Werewolf, and Coeurl-tier enemies, plus mid-game mission rewards.",
    },
    "rainbow thread": {
        sourceNotes:
            "Rare endgame Cloth for elite robes and hats. Awarded by ME-08 (Making Music — Flutegrass Battle) and late-game missions, plus high-rank Sprite/caster Loot Lv. 4 steals.",
    },
    "demon feather": {
        sourceNotes:
            "Endgame Cloth used in top-tier hats and robes. Obtained from high-rank flying/Ahriman/Demon encounters (Loot Lv. 4 steals/drops) and late-game mission rewards.",
    },
    "wyvern wing": {
        sourceNotes:
            "High-tier Cloth dropped/stolen from high-rank Drake and flying encounters, plus late-game mission rewards.",
    },
    "emperor scale": {
        sourceNotes:
            "Endgame Bone/Scale used in elite weapons and armor. Awarded by D4-01 (Making Music) and late-game missions, plus high-rank Drake Loot Lv. 4 steals/drops.",
    },
    "beastlord horn": {
        sourceNotes:
            "Endgame Bone dropped/stolen from Behemoth/Reaver-tier foes, plus high-rank mission rewards and Law Bonuses.",
    },
    "wyrm carapace": {
        sourceNotes:
            "Endgame Bone/Carapace for top-tier armor and weapons. Obtained from high-rank Drake/Dragon encounters (Loot Lv. 4 steals/drops) and late-game mission rewards.",
    },
    "star fragments": {
        sourceNotes:
            "High-tier Bone/Fragment awarded by D4-01 (Making Music) and mid/late-game missions, plus Loot Lv. 3–4 steals and Law Bonuses.",
    },
    "sturdy bone": {
        sourceNotes:
            "Common mid-game Bone dropped/stolen from Undead, Wolf, and Beast encounters, plus early/mid-game mission rewards.",
    },
    "alraune drill": {
        sourceNotes:
            "Mid/late-game Bone dropped/stolen from Alraune and Deadly Nightshade encounters, plus mission rewards.",
    },
    "gimble stalk": {
        sourceNotes:
            "Early/mid-game Bone dropped/stolen from plant and monster encounters, plus early mission rewards and tile pickups.",
    },
    godwood: {
        sourceNotes:
            "Top-tier Timber for endgame bows, staves, and instruments. Obtained from late-game mission rewards, Law Bonuses, and high-rank Loot Lv. 4 steals.",
    },
    mahbeny: {
        sourceNotes:
            "Top-tier Timber for endgame bows, rods, and staves. Obtained from late-game mission rewards, Law Bonuses, and high-rank Loot Lv. 4 steals.",
    },
    stradivari: {
        sourceNotes:
            "Top-tier Timber for endgame instruments and staves. Obtained from late-game mission rewards, Law Bonuses, and Loot Lv. 4 steals.",
    },
    screamroot: {
        sourceNotes:
            "Rare endgame Flora from high-rank Malboro/Rafflesia/Alraune encounters (Loot Lv. 4 steals/drops) and late-game mission rewards.",
    },
    "crusader tonic": {
        sourceNotes:
            "High-tier Philtre used in strong mid/late-game gear. Awarded by story/optional missions (including D4-16), Law Bonuses, and Loot Lv. 3–4 steals.",
    },
    "putrid liquid": {
        sourceNotes:
            "Endgame Philtre dropped/stolen from high-rank Flan and Malboro encounters (Loot Lv. 4), plus late-game mission rewards and Law Bonuses.",
    },
    "hero tonic": {
        sourceNotes:
            "Endgame Philtre obtained from late-game mission rewards, Law Bonuses, and high-rank Loot Lv. 4 steals.",
    },
    "fiend's blood": {
        sourceNotes:
            "Endgame Philtre dropped/stolen from high-rank Undead, Ahriman, and Demon-tier foes, plus late-game mission rewards.",
    },
};

const LOOT_NAME_ALIASES: Readonly<Record<string, string>> = {
    "fire stones": "fire stone",
    "thunder stone": "storm stone",
    einjerjar: "einherjarium",
    mahogany: "mahbeny",
};

function cleanLootToken(raw: string): string {
    return raw
        .trim()
        .replace(/\s*[×xX]\s*\d+\s*$/u, "")
        .replace(/\s+/g, " ")
        .trim();
}

function normalizeLootKey(raw: string): string {
    const cleaned = cleanLootToken(raw).toLowerCase();
    return LOOT_NAME_ALIASES[cleaned] ?? cleaned;
}

const NON_LOOT_NAMES: ReadonlySet<string> = new Set([
    ...CONSUMABLES.map((item) => item.name.toLowerCase()),
    ...Object.values(EQUIPMENT).map((item) => item.name.toLowerCase()),
]);

function buildLootCatalog(): readonly LootSourceEntry[] {
    const entriesByKey = new Map<
        string,
        {
            name: string;
            category: LootCategory;
            missable?: boolean;
            missionRewardIds: Set<string>;
            missionRewards: Array<{ missionId: string; missionName: string; arc: string }>;
            bazaarRecipeIds: string[];
        }
    >();

    const ensureEntry = (displayName: string) => {
        const key = normalizeLootKey(displayName);
        if (!key || NON_LOOT_NAMES.has(key)) return undefined;

        let entry = entriesByKey.get(key);
        if (!entry) {
            const curated = CURATED_LOOT_METADATA[key];
            entry = {
                name: cleanLootToken(displayName),
                category: LOOT_CATEGORY_BY_KEY[key] ?? "Other",
                missable: curated?.missable,
                missionRewardIds: new Set<string>(),
                missionRewards: [],
                bazaarRecipeIds: [],
            };
            entriesByKey.set(key, entry);
        }
        return entry;
    };

    // 1. Index every loot ingredient from BAZAAR_RECIPES
    for (const recipe of BAZAAR_RECIPES) {
        for (const lootName of recipe.loot) {
            const entry = ensureEntry(lootName);
            if (entry && !entry.bazaarRecipeIds.includes(recipe.id)) {
                entry.bazaarRecipeIds.push(recipe.id);
            }
        }
    }

    // 2. Index mission loot rewards from lightweight MISSION_LOOT_REWARD_INDEX
    // (skipping equipment, consumables, and prose strings)
    const addMissionReward = (
        token: string,
        mission: { id: string; name: string; arc: string },
    ) => {
        const key = normalizeLootKey(token);
        if (!key || NON_LOOT_NAMES.has(key)) return;
        // Only index verified loot (already in BAZAAR_RECIPES or in the 204-item LOOT_CATEGORY_BY_KEY)
        if (!entriesByKey.has(key) && !(key in LOOT_CATEGORY_BY_KEY)) return;
        const entry = ensureEntry(token);
        if (entry && !entry.missionRewardIds.has(mission.id)) {
            entry.missionRewardIds.add(mission.id);
            entry.missionRewards.push({
                missionId: mission.id,
                missionName: mission.name,
                arc: mission.arc,
            });
        }
    };

    for (const mission of MISSION_LOOT_REWARD_INDEX) {
        for (const item of mission.loot) {
            addMissionReward(item, mission);
        }
    }

    return Array.from(entriesByKey.entries())
        .map(([key, entry]): LootSourceEntry => {
            const curated = CURATED_LOOT_METADATA[key];
            const sourceNotes =
                curated?.sourceNotes ??
                (entry.missionRewards.length > 0
                    ? `Awarded by ${entry.missionRewards.length} mission${entry.missionRewards.length === 1 ? "" : "s"}; also obtainable via monster battle drops, Loot Lv. 1–4 steals, tile pickups, or Law Bonus pools.`
                    : "Monster battle drop / Loot Lv. 1–4 steal, tile pickup, or Law Bonus pool.");

            return {
                name: entry.name,
                category: entry.category,
                ...(entry.missable ? { missable: true } : {}),
                missionRewards: entry.missionRewards,
                bazaarRecipeIds: entry.bazaarRecipeIds,
                sourceNotes,
            };
        })
        .sort((a, b) => a.name.localeCompare(b.name));
}

export const LOOT_CATALOG: readonly LootSourceEntry[] = buildLootCatalog();

const LOOT_CATALOG_LOOKUP: ReadonlyMap<string, LootSourceEntry> = new Map(
    LOOT_CATALOG.map((entry) => [normalizeLootKey(entry.name), entry]),
);

export function getLootSourceEntry(
    rawName: string,
): LootSourceEntry | undefined {
    const key = normalizeLootKey(rawName);
    if (!key) return undefined;
    return LOOT_CATALOG_LOOKUP.get(key);
}
