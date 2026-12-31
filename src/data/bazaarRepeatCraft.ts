import { BAZAAR_RECIPES } from "./bazaarRecipes";
import type { BazaarRecipe } from "../types/ffta2";

/**
 * Bazaar results that stock one copy per recipe submission.
 *
 * Note: shop stock policy (1 copy stocked per submission) is distinct from
 * whether ingredients are repeatable (Hurdy's Request shares the single Strawood).
 */
export const REPEAT_CRAFT_RESULTS = [
    "Shining Lute",
    "Brilliant Theorbo",
    "Mandragora",
    "Jambiya",
    "Bomb Arm",
    "Lilith Rod",
    "Golden Skullcap",
    "Golden Amulet",
    "Talwar",
    "Scorpion Tail",
    "Morning Star",
    "Ragetsu-denbu",
    "Sumihomura",
    "Adazakura",
    "Nosada",
    "Kotetsu",
    "Templar Cloth",
    "Tournesol",
    "Samite Coat",
    "Soulsaber",
    "Lotus Mace",
    "Crown Scepter",
    "Fortune Ring",
    "Armguards",
    "Empyreal Armband",
    "Heretic Rod",
    "Death Claws",
    "Diabolique",
    "Templar Shield",
    "Restorer",
    "Ebon Blade",
    "Zanmato",
    "Ama-no-murakumo",
    "Vitanova",
    "The Fallen Angel",
    "Giant's Helmet",
    "Hanya Mask",
    "Tonberrian",
    "Rocket Punch",
    "Bone Armlets",
    "Gauntlets",
    "Bracers",
    "Reverie Shield",
    "Shield of the Four",
    "Chocobo Shield",
    "Dragon Whisker",
    "Trident",
    "Adamant Armor",
    "Adamant Blade",
    "Battle Boots",
    "Gleisburst",
    "Magick Hands",
    "Estrella",
    "Rhomphaia",
    "Judicer's Coat",
    "Ruby Earring",
    "Ayvuir Red",
    "Red Shoes",
    "\u00c9p\u00e9e-prisme",
    "Windsong Rapier",
    "Masamune",
    "Materia Blade",
    "Materia Armor",
    "Mjolnir",
    "Sage's Robe",
    "Staff of the Magi",
    "Angel Ring",
    "Femme Fatale",
    "Madu",
    "Max's Oathbow",
    "Gastrophetes",
    "Master Sword",
    "Vigilante",
    "Frigid Viol",
    "Ninja Tabi",
    "Brigand's Gloves",
    "Genji Armor",
    "Genji Shield",
    "Genji Helm",
    "Genji Gloves",
    "Joker",
    "Brint Frock",
    "Galmia Frock",
    "Scarab Charm",
    "Black Hat",
    "Lordly Robe",
    "Luminous Robe",
    "Tiara",
    "Gaius Caligae",
    "Germinas Boots",
    "Sprint Shoes",
    "Spiked Boots",
    "Galmia Shoes",
    "Winged Boots",
    "Ever Robe",
    "Orb of Minwu",
    "Ensanguined Shield",
    "Last Letter",
    "White Hat",
    "Faerie Shoes",
    "Magick Ring",
    "Malbow",
    "Edaroya Scriptures",
    "Barette",
    "Cachusha",
    "Crescent Bow",
    "Target Bow",
    "Zeus Mace",
    "Nirvana",
    "Arbalest",
    "Seventh Heaven",
    "Marduk",
] as const;

export function normalizeRepeatCraftKey(value: string): string {
    return value
        .normalize("NFKD")
        .toLowerCase()
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .replace(/\s+/g, " ");
}

const REPEAT_CRAFT_RESULT_KEY_SET = new Set<string>(
    REPEAT_CRAFT_RESULTS.map(normalizeRepeatCraftKey),
);

export const REPEAT_CRAFT_RECIPE_IDS: readonly string[] = BAZAAR_RECIPES.filter(
    (recipe) => REPEAT_CRAFT_RESULT_KEY_SET.has(normalizeRepeatCraftKey(recipe.result)),
).map((recipe) => recipe.id);

const REPEAT_CRAFT_RECIPE_ID_SET = new Set<string>(REPEAT_CRAFT_RECIPE_IDS);

const UNIQUE_MATERIAL_CAVEATS: Readonly<Record<string, string>> = {
    "hurdys-request-rank-a-shining-lute":
        "Stocks one copy per submission, but only 1 Strawood exists per save — Shining Lute and Brilliant Theorbo are mutually exclusive in the Bazaar (another Shining Lute can be won in D1-07).",
    "hurdys-request-rank-b-brilliant-theorbo":
        "Stocks one copy per submission, but only 1 Strawood exists per save — Brilliant Theorbo and Shining Lute are mutually exclusive in the Bazaar (recover Brilliant Theorbo in E1-04 by waiting past the 3rd stopwatch tick for rounds 4–5 and aiming for round 4 — rounds 1–3 award Nirvana — or via ME-44 Special Rank A backup).",
};

export function isRepeatCraftResult(resultOrId: string): boolean {
    if (!resultOrId) return false;
    if (REPEAT_CRAFT_RECIPE_ID_SET.has(resultOrId)) return true;
    return REPEAT_CRAFT_RESULT_KEY_SET.has(normalizeRepeatCraftKey(resultOrId));
}

export function isRepeatCraftRecipe(
    recipe: Pick<BazaarRecipe, "id" | "result">,
): boolean {
    return (
        REPEAT_CRAFT_RECIPE_ID_SET.has(recipe.id) ||
        REPEAT_CRAFT_RESULT_KEY_SET.has(normalizeRepeatCraftKey(recipe.result))
    );
}

export function getRepeatCraftCaveat(recipeIdOrResult: string): string | null {
    if (Object.hasOwn(UNIQUE_MATERIAL_CAVEATS, recipeIdOrResult)) {
        return UNIQUE_MATERIAL_CAVEATS[recipeIdOrResult]!;
    }
    const normalized = normalizeRepeatCraftKey(recipeIdOrResult);
    if (normalized === "shining lute") {
        return UNIQUE_MATERIAL_CAVEATS["hurdys-request-rank-a-shining-lute"]!;
    }
    if (normalized === "brilliant theorbo") {
        return UNIQUE_MATERIAL_CAVEATS["hurdys-request-rank-b-brilliant-theorbo"]!;
    }
    return null;
}
