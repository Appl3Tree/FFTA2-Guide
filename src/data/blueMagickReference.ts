/**
 * Monster species that can teach Blue Magick; individual movesets vary.
 */
export interface BlueMagickReference {
    sources: readonly string[];
    note: string | null;
    requiresControl?: true;
    bringReraise?: true;
}

export const BLUE_MAGICK_GUIDANCE = [
    "Buy a Light Saber from the shop (no Bazaar recipe), earn 100 AP on a Blue Mage to master Learn, then set Learn on the Hume learner. The learner can change jobs.",
    "For controlled casts, unlock Beastmaster through Knowing the Beast (B3-16) and equip the matching Beast Lore. Faerie Harp covers Sprites and Antlions, Lamia Harp covers Dreamhares, Blueleaf Flute covers Malboros and Bombs, and Hurdy-gurdy covers Drakes.",
    "Inspect the enemy’s actual commands before attacking: two monsters of the same species can have different moves.",
    "The learner must be affected by the ability (not immune or evading) and remain eligible (alive or revived via Reraise) when the action resolves.",
    "None of the 20 Blue Magick spells are permanently missable: every monster source appears in repeatable random encounters or quests.",
] as const;

export const BLUE_MAGICK_REFERENCE: Readonly<Record<string, BlueMagickReference>> = {
    "magick-hammer": {
        "sources": [
            "Baknamy",
            "Luchorpan"
        ],
        "note": null
    },
    "bad-breath": {
        "sources": [
            "Great Malboro",
            "Malboro",
            "Malboro King"
        ],
        "note": "The learner must not be immune or resistant to all of its status ailments (remove Ribbon, Barette, Orb of Minwu, or Immunity) so at least one debuff lands and triggers Learn."
    },
    "eerie-sound-wave": {
        "sources": [
            "Great Malboro",
            "Malboro"
        ],
        "note": "Give the learner a removable buff such as Protect, then have Eerie Sound Wave dispel it. In Open Wide (ME-18), preserve the green Malboro."
    },
    "dragon-force": {
        "sources": [
            "Fire Drake",
            "Ice Drake",
            "Nidhogg"
        ],
        "requiresControl": true,
        "note": "Use the matching Beast Lore to direct the monster's beneficial cast at the learner. Enemies do not normally target your clan with it."
    },
    "expose-weakness": {
        "sources": [
            "Fire Drake",
            "Nagaraja",
            "Thunder Drake",
            "Zahak"
        ],
        "note": null
    },
    "white-wind": {
        "sources": [
            "Sprite"
        ],
        "requiresControl": true,
        "note": "Use Sprite Beast Lore (Faerie Harp) to heal an injured learner. The Sprite needs 20 MP. In Fey Mischief (ME-14), inspect both Sprites to find the one with White Wind."
    },
    "mighty-guard": {
        "sources": [
            "Fire Drake",
            "Nagaraja",
            "Thunder Drake",
            "Zahak"
        ],
        "requiresControl": true,
        "note": "Use the matching Beast Lore to direct the monster's beneficial cast at the learner. Enemies do not normally target your clan with it."
    },
    "night": {
        "sources": [
            "Lamia",
            "Lilith"
        ],
        "note": "The learner must not be immune or resistant to Sleep (remove Ribbon, Sleep-blocking gear, or Immunity) so the status connects and triggers Learn."
    },
    "quake": {
        "sources": [
            "Golem",
            "Headless",
            "Wendigo"
        ],
        "note": "The Golem in Chita on Weapons-Adepts (C2-12) and one of the two Headless in Formidable Strength (ME-15) use Quake. Take the hit before either side finishes the Golem, or inspect both Headless before attacking."
    },
    "roar": {
        "sources": [
            "Loup-garou",
            "Werewolf",
            "Zaghnal"
        ],
        "note": "The learner must have at least one active positive buff (such as Haste, Protect, or Shell) to be affected by Roar and learn it."
    },
    "sandstorm": {
        "sources": [
            "Antlion",
            "Pit Beast"
        ],
        "note": "The learner must not be immune or resistant to Blind (remove Ribbon, Barette, Cachusha, Orb of Minwu, or Immunity) so the debuff connects and triggers Learn."
    },
    "screech": {
        "sources": [
            "Hellhound",
            "Wolf",
            "Worgen"
        ],
        "note": "The learner must not be immune or resistant to the status effect (remove debuff-blocking gear or Immunity) so the ability connects and triggers Learn."
    },
    "self-destruct": {
        "sources": [
            "Bomb"
        ],
        "bringReraise": true,
        "note": "Natural cast only: Beastmaster cannot order Self-Destruct. Reduce a red Bomb (not a Grenade) to HP-Critical and stand adjacent with Learn. Survive the blast or have Reraise active."
    },
    "unction": {
        "sources": [
            "Red Marshmallow"
        ],
        "note": "Let the Red Marshmallow apply Oil to the learner. Remove Oil-blocking equipment or Immunity first. Look for it in Now That's a Fire! (B2-11) or Just Desserts (ME-16)."
    },
    "war-dance": {
        "sources": [
            "Dreamhare",
            "Hoppy Bunny"
        ],
        "requiresControl": true,
        "note": "Use the matching Beast Lore to direct the monster's beneficial cast at the learner. Enemies do not normally target your clan with it."
    },
    "angel-whisper": {
        "sources": [
            "Sprite"
        ],
        "requiresControl": true,
        "note": "Use Sprite Beast Lore (Faerie Harp) to target the learner. The Sprite needs 32 MP. In Fey Mischief (ME-14), its teacher is the other Sprite, not the White Wind caster."
    },
    "cornered": {
        "sources": [
            "Great Tortoise"
        ],
        "bringReraise": true,
        "note": "Reduce Great Tortoise to 1–9 HP for Limit Glove (Cornered). Apply Reraise to the learner before the lethal hit."
    },
    "matra-magic": {
        "sources": [
            "Adamantitan"
        ],
        "note": "In A Hard Place (ME-11), keep the Adamantitan alive. Use Shelling Beast Lore (Conch Shell) to target the learner with its HP/MP swap, and keep recovery ready."
    },
    "roulette": {
        "sources": [
            "Ahriman",
            "Plague"
        ],
        "bringReraise": true,
        "note": "Natural cast only: Beastmaster cannot order Roulette. Let an Ahriman or Plague cast it, with Reraise active on the learner (e.g. Angel Ring) and no KO immunity."
    },
    "doom": {
        "sources": [
            "Deathscythe",
            "Oversoul"
        ],
        "note": "The learner must not be immune or resistant to Doom (remove Ribbon or Immunity) so the status connects and triggers Learn."
    }
};

export function getBlueMagickReference(abilityId: string): BlueMagickReference | undefined {
    return BLUE_MAGICK_REFERENCE[abilityId === "limit-glove" ? "cornered" : abilityId];
}
