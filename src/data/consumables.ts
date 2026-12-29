/**
 * Complete Nintendo DS English consumables catalog for
 * Final Fantasy Tactics A2: Grimoire of the Rift (all 19 items, ROM table 17 IDs 0x19C–0x1AE).
 *
 * Cross-checked against Final Fantasy Wiki (Final_Fantasy_Tactics_A2:_Grimoire_of_the_Rift_items)
 * and FFSky (http://ffta2.ffsky.cn/Items.htm).
 */

export interface ConsumableItem {
    id: string;
    name: string;
    category: "Restorative" | "Combat";
    price: number | null;
    shopPurchasable: boolean;
    effect: string;
    cures: string[];
    description: string;
    acquisition: string;
}

export const CONSUMABLES: readonly ConsumableItem[] = [
    // Restorative Items (15)
    {
        id: "potion",
        name: "Potion",
        category: "Restorative",
        price: 27,
        shopPurchasable: true,
        effect: "Heals 30 HP.",
        cures: [],
        description:
            "A magick concoction that eases pain and heals wounds in the blink of an eye.",
        acquisition:
            "Shop (27 Gil with starter 10% Clan Title discount; 30 Gil list), battle drops, and early mission rewards.",
    },
    {
        id: "hi-potion",
        name: "Hi-Potion",
        category: "Restorative",
        price: 90,
        shopPurchasable: true,
        effect: "Heals 100 HP.",
        cures: [],
        description: "A potion mixed for greater strength.",
        acquisition:
            "Shop (90 Gil with starter 10% Clan Title discount; 100 Gil list), battle drops, and mission rewards.",
    },
    {
        id: "x-potion",
        name: "X-Potion",
        category: "Restorative",
        price: 270,
        shopPurchasable: true,
        effect: "Heals 200 HP.",
        cures: [],
        description: "The highest concentration potion available.",
        acquisition:
            "Shop (270 Gil with starter 10% Clan Title discount; 300 Gil list, unlocks as story progresses), steals, and mission rewards.",
    },
    {
        id: "ether",
        name: "Ether",
        category: "Restorative",
        price: 800,
        shopPurchasable: false,
        effect: "Restores 30 MP.",
        cures: [],
        description: "This tincture restores lost magickal power.",
        acquisition:
            "Not sold in shops; obtained from mission rewards, the 2nd Place (5) Auction Record, Law Bonuses, and enemy item steals.",
    },
    {
        id: "elixir",
        name: "Elixir",
        category: "Restorative",
        price: 1500,
        shopPurchasable: false,
        effect: "Restores all HP and MP of one unit.",
        cures: [],
        description:
            "This miraculous tincture completely restores both health and magickal power to the drinker.",
        acquisition:
            "Not sold in shops; obtained from Goug Auction 1st-place lots, late-game mission rewards, Law Bonuses, and rare enemy steals.",
    },
    {
        id: "phoenix-down",
        name: "Phoenix Down",
        category: "Restorative",
        price: 180,
        shopPurchasable: true,
        effect: "Revives a KO'd unit.",
        cures: ["KO"],
        description:
            "A magick feather with the power to revive those at death's door.",
        acquisition:
            "Shop (180 Gil with starter 10% Clan Title discount; 200 Gil list), battle drops, and mission rewards.",
    },
    {
        id: "antidote",
        name: "Antidote",
        category: "Restorative",
        price: 45,
        shopPurchasable: true,
        effect: "Cures Poison.",
        cures: ["Poison"],
        description:
            "A tonic that works through the skin, drawing out and neutralizing toxins within the body.",
        acquisition:
            "Shop (45 Gil with starter 10% Clan Title discount; 50 Gil list) and early mission rewards.",
    },
    {
        id: "eye-drops",
        name: "Eye Drops",
        category: "Restorative",
        price: 45,
        shopPurchasable: true,
        effect: "Removes Blind.",
        cures: ["Blind"],
        description:
            "A medicine to lift the veil of darkness covering eyes afflicted with blindness.",
        acquisition:
            "Shop (45 Gil with starter 10% Clan Title discount; 50 Gil list) and early mission rewards.",
    },
    {
        id: "echo-herbs",
        name: "Echo Herbs",
        category: "Restorative",
        price: 45,
        shopPurchasable: true,
        effect: "Removes Silence.",
        cures: ["Silence"],
        description: "A soothing tonic for the voiceless.",
        acquisition:
            "Shop (45 Gil with starter 10% Clan Title discount; 50 Gil list) and early mission rewards.",
    },
    {
        id: "maidens-kiss",
        name: "Maiden's Kiss",
        category: "Restorative",
        price: 90,
        shopPurchasable: true,
        effect: "Removes Toad.",
        cures: ["Toad"],
        description:
            "A fruity concoction that works better than its namesake, or at least, doesn't require convincing the maiden.",
        acquisition:
            "Shop (90 Gil with starter 10% Clan Title discount; 100 Gil list) and mission rewards.",
    },
    {
        id: "gold-needle",
        name: "Gold Needle",
        category: "Restorative",
        price: 90,
        shopPurchasable: true,
        effect: "Removes Stone.",
        cures: ["Stone"],
        description:
            "This magick needle breaks the enchantments that turn flesh to stone.",
        acquisition:
            "Shop (90 Gil with starter 10% Clan Title discount; 100 Gil list) and mission rewards.",
    },
    {
        id: "holy-water",
        name: "Holy Water",
        category: "Restorative",
        price: 72,
        shopPurchasable: true,
        effect: "Raises Resilience (status resistance).",
        cures: [],
        description:
            "This sanctified water is most efficacious in increasing resistance to debuffs, with no ill side effects.",
        acquisition:
            "Shop (72 Gil with starter 10% Clan Title discount; 80 Gil list) and mission rewards.",
    },
    {
        id: "bandage",
        name: "Bandage",
        category: "Restorative",
        price: 90,
        shopPurchasable: true,
        effect: "Removes Disable and Immobilize.",
        cures: ["Disable", "Immobilize"],
        description:
            "These strips of treated linen restore feeling to paralyzed limbs.",
        acquisition:
            "Shop (90 Gil with starter 10% Clan Title discount; 100 Gil list) and mission rewards.",
    },
    {
        id: "handkerchief",
        name: "Handkerchief",
        category: "Restorative",
        price: 90,
        shopPurchasable: true,
        effect: "Removes Oil.",
        cures: ["Oil"],
        description: "This absorptive cloth is ideal for cleaning up spilt oil.",
        acquisition:
            "Shop (90 Gil with starter 10% Clan Title discount; 100 Gil list) and mission rewards.",
    },
    {
        id: "remedy",
        name: "Remedy",
        category: "Restorative",
        price: 720,
        shopPurchasable: true,
        effect: "Cures all standard debuffs (does not cure KO, Doom, or Charm).",
        cures: [
            "Stone",
            "Toad",
            "Poison",
            "Blind",
            "Silence",
            "Oil",
            "Immobilize",
            "Disable",
            "Confuse",
            "Berserk",
            "Sleep",
            "Slow",
            "Stop",
        ],
        description: "A tincture that cures what ails you.",
        acquisition:
            "Shop (720 Gil with starter 10% Clan Title discount; 800 Gil list, unlocks later in the story), enemy steals, and mission rewards.",
    },

    // Combat Items (4 — not sold in shops)
    {
        id: "knot-of-rust",
        name: "Knot of Rust",
        category: "Combat",
        price: null,
        shopPurchasable: false,
        effect: "Deals ranged non-elemental HP damage to one enemy (range 4).",
        cures: [],
        description:
            "A fused ball of metalworking detritus. Useful as a thrown weapon, or a doorstop.",
        acquisition:
            "Not sold in shops; obtained from mission rewards, battlefield tile pickups, Law Bonuses, and enemy steals.",
    },
    {
        id: "eureka-crystal",
        name: "Eureka Crystal",
        category: "Combat",
        price: null,
        shopPurchasable: false,
        effect: "Restores all HP and raises Attack and Defense (party-wide).",
        cures: [],
        description:
            "A crystalline fragment discovered in the forbidden reaches of Eureka. Its power heals wounds and improves combat performance.",
        acquisition:
            "Not sold in shops; rare reward from high-rank missions, Law Bonuses, and endgame encounters.",
    },
    {
        id: "grimoire-stone",
        name: "Grimoire Stone",
        category: "Combat",
        price: null,
        shopPurchasable: false,
        effect: "Restores all MP and raises Magick and Resilience (party-wide).",
        cures: [],
        description:
            "This spellstone once graced the cover of a grimoire scribed by a witch in ancient times. Known to both restore and augment magickal power.",
        acquisition:
            "Not sold in shops; rare reward from high-rank missions, Law Bonuses, and endgame encounters.",
    },
    {
        id: "dark-matter",
        name: "Dark Matter",
        category: "Combat",
        price: null,
        shopPurchasable: false,
        effect: "Deals non-elemental HP damage to all enemies.",
        cures: [],
        description:
            "A mysterious black substance with no more form than mist. What's it for? Why, throwing at enemies, of course.",
        acquisition:
            "Not sold in shops; obtained from Goug Auction 1st-place lots, late-game mission rewards, and Law Bonuses.",
    },
];
