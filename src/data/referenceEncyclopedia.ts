/**
 * Structured player-facing reference data for
 * Final Fantasy Tactics A2: Grimoire of the Rift.
 *
 * Covers bestiary families, named story and postgame bosses,
 * all 13 Ivalice Scions, Auction House regions & records,
 * all 3 Brightmoon Tor towers, and Special Job reaction/passive abilities.
 */

export const BESTIARY_FAMILY_MAP: Readonly<Record<string, string>> = {
    // Ahriman
    ahriman: "Ahriman",
    plague: "Ahriman",
    "evil-eye": "Ahriman",

    // Alraune
    alraune: "Alraune",
    "deadly-nightshade": "Alraune",

    // Antlion
    antlion: "Antlion",
    "pit-beast": "Antlion",

    // Baknamy
    baknamy: "Baknamy",
    luchorpan: "Baknamy",
    pavilsag: "Baknamy",

    // Behemoth
    behemoth: "Behemoth",
    reaver: "Behemoth",
    "dark-behemoth": "Behemoth",

    // Bomb
    bomb: "Bomb",
    grenade: "Bomb",

    // Brightmoon Tor / Boss
    "demon-wall": "Brightmoon Tor / Boss",
    neukhia: "Brightmoon Tor / Boss",
    "neukhia-pod": "Brightmoon Tor / Boss",
    "neukhia-wisp": "Brightmoon Tor / Boss",
    upsilon: "Brightmoon Tor / Boss",
    "magick-weapon": "Brightmoon Tor / Boss",

    // Chocobo
    chocobo: "Chocobo",
    "red-chocobo": "Chocobo",
    "black-chocobo": "Chocobo",
    "green-chocobo": "Chocobo",
    "brown-chocobo": "Chocobo",
    "white-chocobo": "Chocobo",

    // Cockatrice
    cockatrice: "Cockatrice",
    axebeak: "Cockatrice",
    cluckatrice: "Cockatrice",
    blackwind: "Cockatrice",
    crushatrice: "Cockatrice",
    mamatrice: "Cockatrice",
    cerayn: "Cockatrice",

    // Deathscythe
    deathscythe: "Deathscythe",
    oversoul: "Deathscythe",

    // Drake
    "fire-drake": "Drake",
    "ice-drake": "Drake",
    "thunder-drake": "Drake",
    "mutadragon-red": "Drake",
    "mutadragon-purple": "Drake",
    varigarmanda: "Drake",
    nagaraja: "Drake",
    jormungand: "Drake",
    nidhogg: "Drake",
    asp: "Drake",
    opion: "Drake",
    zahak: "Drake",
    "mutadragon-white": "Drake",
    tiamat: "Drake",

    // Dreamhare
    dreamhare: "Dreamhare",
    "hoppy-bunny": "Dreamhare",
    mooglebane: "Dreamhare",
    fury: "Dreamhare",

    // Flan
    "red-marshmallow": "Flan",
    "ice-flan": "Flan",
    "yellow-jelly": "Flan",
    "white-pudding": "Flan",
    orthros: "Flan",

    // Floateye
    "floating-eye": "Floateye",
    "bloody-orb": "Floateye",

    // Ghost
    ghost: "Ghost",
    wraith: "Ghost",

    // Headless
    headless: "Headless",
    wendigo: "Headless",
    golem: "Headless",

    // Lamia
    lamia: "Lamia",
    lilith: "Lamia",
    lamashtu: "Lamia",

    // Malboro
    malboro: "Malboro",
    "great-malboro": "Malboro",
    "malboro-king": "Malboro",
    cassie: "Malboro",
    kukunoch: "Malboro",
    nemeshis: "Malboro",

    // Mimic & Magick Pot
    "magick-pot": "Mimic & Magick Pot",
    mimic: "Mimic & Magick Pot",

    // Rafflesia
    rafflesia: "Rafflesia",
    floraxion: "Rafflesia",

    // Shelling
    "great-tortoise": "Shelling",
    rocktitan: "Shelling",
    adamantitan: "Shelling",
    toughskin: "Shelling",

    // Sprite
    sprite: "Sprite",
    banshee: "Sprite",

    // Tonberry
    tonberry: "Tonberry",
    "tonberry-king": "Tonberry",

    // Werewolf
    werewolf: "Werewolf",
    zaghnal: "Werewolf",
    "loup-garou": "Werewolf",
    humbaba: "Werewolf",

    // Wolf
    wolf: "Wolf",
    worgen: "Wolf",
    hellhound: "Wolf",

    // Yowie
    yowie: "Yowie",

    // Zombie
    zombie: "Zombie",
    ghoul: "Zombie",
};

export const BESTIARY_FAMILIES: readonly string[] = Array.from(
    new Set(Object.values(BESTIARY_FAMILY_MAP)),
).sort((a, b) => a.localeCompare(b));

export function getBestiaryFamily(enemyId: string): string {
    return BESTIARY_FAMILY_MAP[enemyId] ?? "Other";
}

export interface NamedBossDossier {
    id: string;
    name: string;
    title: string;
    missionIds: readonly string[];
    spoiler: boolean;
    summary: string;
    keyThreats: readonly string[];
    tactics: readonly string[];
    notableDropsOrSteals: readonly string[];
    elementalNotes?: string;
}

export const NAMED_BOSS_DOSSIERS: readonly NamedBossDossier[] = [
    {
        id: "klesta",
        name: "Klesta",
        title: "Giant Crushatrice Mark",
        missionIds: ["A1-01", "ME-09", "B2-03", "B1-16"],
        spoiler: false,
        summary:
            "Recurring giant Crushatrice hunted alongside House Bowen across early and mid-game encounters, culminating in the final hunt at Baptiste Hill.",
        keyThreats: [
            "Territorial Marking punishes tightly clustered units from range.",
            "Fortify and Devour make its critical-HP phase dangerous if prolonged.",
            "In B1-16 (Klesta's final hunt), Klesta has over 900 HP and tries to flee at half health unless grounded with Cloudy Sap.",
        ],
        tactics: [
            "Spread your clan around Klesta so wide attacks only catch one unit at a time.",
            "Save burst actions to push through its critical-HP phase quickly before Devour lands.",
            "Bring Cloudy Sap to B1-16 and avoid back attacks during the final bout's law.",
        ],
        notableDropsOrSteals: ["High-tier monster loot from House Bowen hunt rewards"],
        elementalNotes: "Neutral to all elements (no innate elemental weakness).",
    },
    {
        id: "ewen",
        name: "Ewen",
        title: "Khamja Nightfall Commander",
        missionIds: ["C3-01", "D4-16"],
        spoiler: false,
        summary:
            "Khamja's elite operative wielding the unique Nightfall class (an advanced Ninja variant) who silences the Judge in battle.",
        keyThreats: [
            "Removes the Judge from the battlefield in C3-01, disabling clan privileges and unit revival.",
            "Dual Wield, Throw, and Unspell deliver rapid physical bursts and strip positive buffs.",
            "Backed by fast Assassin, Ninja, Sniper, and caster allies.",
        ],
        tactics: [
            "Protect healers and fragile mages immediately since KO'd allies cannot be revived once the Judge leaves.",
            "Prioritize neutralizing his Assassin and Time Mage support if they threaten turn order, or burst Ewen down directly when the win condition targets him.",
            "Keep Reraise ready before engaging his dual-wield combos in D4-16.",
        ],
        notableDropsOrSteals: ["Gemsteel, Spiral Incisor (C3-01) and Crusader Tonic (D4-16)"],
        elementalNotes: "Neutral to elements; vulnerable to high-accuracy physical burst and non-forbidden magick.",
    },
    {
        id: "illua",
        name: "Illua",
        title: "Nightshade — Leader of Khamja",
        missionIds: ["D4-16", "E5-16", "EX-01"],
        spoiler: true,
        summary:
            "Leader of Khamja and wielder of the unique Nightshade class, confronting Clan Gully across Delgantua and empowering herself with the Grimoire of the Rift in the finale.",
        keyThreats: [
            "Immune to status ailments and traps; extremely high Speed and mobility.",
            "Dimensional Rift (75% HP cut) and Sheol (mass status swing) can shatter unprepared squads.",
            "Banishes the Judge on Turn 0 in D4-16 (and in E5-16 unless Ezel's card from D4-07 is held), then fights in Zellea during EX-01 alongside Behemoths and finite field-crystal spawns under Forbidden: Buffs.",
        ],
        tactics: [
            "Equip status-immunity gear (Ribbon / Orb of Minwu), Ninja Tabi for Move, and Jump 5 / flight (Gria) / Faerie Shoes for the EX-01 high-ground shortcut in Zellea.",
            "In EX-01, open the battlefield chest before defeating Illua for The End?; crystal spawns are finite rather than infinite, and focusing Illua ends the fight immediately.",
            "In E5-16, clear D4-07 beforehand for Ezel's card and leave the male Time Mage and Arcanist unharmed under Harming Males; in EX-01 use direct healing and raw offense under Forbidden: Buffs.",
        ],
        notableDropsOrSteals: ["Story progression to the final Rift encounter"],
        elementalNotes: "Immune to debuffs; neutral elemental profile — rely on Dual Wield, Ultima arts, and Doublecast.",
    },
    {
        id: "neukhia-core",
        name: "Neukhia Core",
        title: "Final Boss of the Rift (Concurrent Wisp, Pod & Core)",
        missionIds: ["EX-02"],
        spoiler: true,
        summary:
            "Three concurrent Rift components faced immediately after EX-01 in Zellea: a teleporting Neukhia Wisp (protects Core until destroyed), an offensive Neukhia Pod, and the central Neukhia Core.",
        keyThreats: [
            "The Wisp teleports across left, center, and right stone rings when hit while the Core heals/charges it; the Core stays protected until the Wisp falls.",
            "The Pod drains MP with Syphonja and pulls/Immobilizes targets with Telega (and attacks more aggressively once Wisp falls).",
            "Once Wisp falls, the Core goes offensive and uses Rewind to light battlefield stones; Grand Cross heavily damages allies near un-drained stones.",
            "Battle law forbids Reaction Abilities — unequip Counter, Reflex, MP Shield, and similar reactions before entering the Zellea sequence.",
        ],
        tactics: [
            "Unequip all Reaction Abilities on every deployed unit before entering EX-01/EX-02 (no town break between them).",
            "Split mobile attackers across left, center, and right stone rings to destroy the Wisp; destroy the Pod first or in parallel to stop Syphonja/Telega and open right-side access (kill BOTH before Core for All or Nothing).",
            "When Rewind lights stones, send nearby units to interact and reclaim their energy before Grand Cross, then finish Core with physical, Holy, or non-elemental burst.",
        ],
        notableDropsOrSteals: ["Clears main story — save GAME COMPLETE to your up-to-date clear slot and reload for postgame quests"],
        elementalNotes: "Neukhia absorbs Dark and halves Air, Earth, Fire, Ice, Lightning, and Water; Holy and non-elemental attacks bypass its resistances.",
    },
    {
        id: "cinquleur",
        name: "Cinquleur (The Five Kings)",
        title: "Ruuj, Bliu, Verre, Nware & Blanch",
        missionIds: ["A4-11", "A4-15", "A5-03", "A5-07", "A5-11", "A5-14"],
        spoiler: false,
        summary:
            "An elite five-member rival clan challenged one by one from Lv. 44 to Lv. 88 before a Lv. 99 postgame five-on-six showdown in A5-14 (The Five Kings).",
        keyThreats: [
            "Red King Ruuj (Red Mage): Ribbon status immunity, Doublecast, and Counter.",
            "Blue King Bliu (Blue Mage): Dual Wield Light Sabers + Magick Frenzy + Quake (vulnerable to Stop in A4-15).",
            "Green King Verre (Green Mage): Ribbon, Sprint Shoes, and Mirror Mail (Auto-Reflect) with Tranq + Last Breath/Nightmare.",
            "Black King Nware (Black Mage): Absorbs Fire, Ice, and Lightning; casts -ga spells and Toadsong with Reflex.",
            "White King Blanch (White Mage / Sage): MP Shield + Blood Price fueling Scathe, Gigaflare, Bio, and full healing.",
        ],
        tactics: [
            "In A5-14 (The Five Kings), eliminate White King Blanch first so the kings cannot heal or rain Scathe/Gigaflare.",
            "Bypass Verre's Mirror Mail with physical attacks, Pierce, Rend Armor/Dispel, or Illusionist spells; hit Nware with physicals or non-trifecta elements (Holy, Dark, Water, Wind, non-elemental).",
            "Bring Ribbons, Orb of Minwu, Fortune Rings, Ninja Tabi, Ultima skills, Ranger Mirror Items, and Scions (Ultima / Zodiark / Exodus).",
        ],
        notableDropsOrSteals: [
            "Condemner's Choker (Zeromus Scion) from A5-14",
            "Sequencer, Peytral, Save the Queen, Crown Scepter, Cheer Staff from solo king quests",
        ],
        elementalNotes: "Nware absorbs Fire, Ice, and Lightning; Verre reflects spells via Mirror Mail; Ribbons cannot be stolen.",
    },
    {
        id: "redhawk",
        name: "Redhawk",
        title: "Lv. 99 Red Chocobo Guardian of Shemhazai",
        missionIds: ["ME-23"],
        spoiler: false,
        summary:
            "Rare postgame Lv. 99 Red Chocobo that can replace the normal Red Chocobo in the Goug random encounter ME-23 (Of a Feather).",
        keyThreats: [
            "Choco Meteor deals massive non-elemental area damage at Lv. 99 stats.",
            "Accompanied by a full Goug chocobo flock (healers and support chocobos) that extend the fight if ignored.",
            "Rare spawn — may require resetting or cycling Goug random encounters after clearing the main story.",
        ],
        tactics: [
            "Bring a Thief with Steal Accessory (or clear the encounter when Redhawk spawns) to secure the Armlet of Whispers.",
            "Exploit the Chocobo family's triple weakness to Lightning, Holy, and Water while spreading out against Choco Meteor.",
            "Use Reraise, Smile Toss, or Quicken to steal early and burst Redhawk before the flock heals it.",
        ],
        notableDropsOrSteals: ["Armlet of Whispers (Shemhazai Scion accessory)"],
        elementalNotes: "Weak to Lightning, Holy, and Water.",
    },
];

export interface ScionReferenceEntry {
    id: string;
    name: string;
    title: string;
    element: string;
    accessory: string;
    wrathName: string;
    effect: string;
    unlockSource: string;
    missionId: string | null;
    cupMonth: string | null;
    notes: string;
}

export const SCION_SUMMON_RULE =
    "Equip a Scion accessory and build the unit's Smash Gauge — it fills with successful actions and turns orange (summonable) at roughly one-third full (~3 actions, or faster with Smash Gauge Bonus privileges). Once orange, the unit can invoke its Scion once per battle; higher gauge strengthens the effect. Scion commands are granted only while wearing the accessory (no AP mastery). Never dispatch Cup quests if you still need their Scion accessory, as dispatching forfeits the one-time accessory reward.";

export const SCION_REFERENCE: readonly ScionReferenceEntry[] = [
    {
        id: "belias",
        name: "Belias",
        title: "the Gigas",
        element: "Fire",
        accessory: "Gigas Pendant",
        wrathName: "Hellfire",
        effect: "Deals Fire damage to all foes.",
        unlockSource: "Camoa Cup (play manually — do not dispatch)",
        missionId: "A2-01",
        cupMonth: "Silversun",
        notes: "First Cup in the tournament chain; accept in Camoa during Silversun. Also counts toward Montblanc's lore trio.",
    },
    {
        id: "mateus",
        name: "Mateus",
        title: "the Corrupt",
        element: "Ice",
        accessory: "Corsage of Corruption",
        wrathName: "Frostwave",
        effect: "Deals Ice damage to all foes.",
        unlockSource: "Graszton Cup (play manually — do not dispatch)",
        missionId: "A2-05",
        cupMonth: "Ashleaf",
        notes: "Requires Camoa Cup; accept in Graszton during Ashleaf (4-unit max party).",
    },
    {
        id: "adrammelech",
        name: "Adrammelech",
        title: "the Wroth",
        element: "Lightning",
        accessory: "Raging Brooch",
        wrathName: "Judgment Bolt",
        effect: "Deals Lightning damage to all foes.",
        unlockSource: "Moorabella Cup (play manually — do not dispatch)",
        missionId: "A2-09",
        cupMonth: "Mistleaf",
        notes: "Requires Graszton Cup; accept during Mistleaf (Items forbidden across all 3 bouts).",
    },
    {
        id: "hashmal",
        name: "Hashmal",
        title: "Bringer of Order",
        element: "Earth",
        accessory: "Pin of Order",
        wrathName: "Gaia's Wrath",
        effect: "Deals Earth damage to all foes.",
        unlockSource: "Fluorgis Cup (play manually — do not dispatch)",
        missionId: "A2-13",
        cupMonth: "Emberleaf",
        notes: "Requires Moorabella Cup; solo 1v1 tournament during Emberleaf. Required before E5-12 (Montblanc).",
    },
    {
        id: "famfrit",
        name: "Famfrit",
        title: "the Darkening Cloud",
        element: "Water",
        accessory: "Ewer of Darkness",
        wrathName: "Tsunami",
        effect: "Deals Water damage to all foes.",
        unlockSource: "Goug Cup (play manually — do not dispatch)",
        missionId: "A3-01",
        cupMonth: "Plumfrost",
        notes: "Requires Fluorgis Cup; accept in Goug during Plumfrost (Grouping forbidden).",
    },
    {
        id: "chaos",
        name: "Chaos",
        title: "Walker of the Wheel",
        element: "Air",
        accessory: "Ring of the Wheel",
        wrathName: "Tornado",
        effect: "Deals Wind damage to all foes.",
        unlockSource: "Loar Cup (play manually — do not dispatch)",
        missionId: "A3-05",
        cupMonth: "Skyfrost",
        notes: "Requires Goug Cup; 5-bout endurance cup in Moorabella during Skyfrost.",
    },
    {
        id: "cuchulainn",
        name: "Cúchulainn",
        title: "the Impure",
        element: "Non-elemental / Poison",
        accessory: "Tainted Cufflink",
        wrathName: "Blight",
        effect: "Deals damage and inflicts Poison on all foes.",
        unlockSource: "Ordalia Cup (play manually — do not dispatch)",
        missionId: "A3-09",
        cupMonth: "Bloodfire",
        notes: "Requires Loar Cup; 5-bout endurance cup in Fluorgis during Bloodfire.",
    },
    {
        id: "zalera",
        name: "Zalera",
        title: "the Death Seraph",
        element: "Dark",
        accessory: "Earrings of the Dead",
        wrathName: "Condemnation",
        effect: "Deals Dark damage to all foes and inflicts Sleep and Doom.",
        unlockSource: "The Last Step (deliver Ocktor Tome of Medicine in Targ Wood)",
        missionId: "B1-02",
        cupMonth: null,
        notes: "Requires A1-03 chain (A Step Further) + Negotiation 44; required prerequisite for E5-12 (Montblanc).",
    },
    {
        id: "ultima",
        name: "Ultima",
        title: "the High Seraph",
        element: "Holy",
        accessory: "High Seraph's Plume",
        wrathName: "Ultima",
        effect: "Restores HP to all allies and deals Holy damage to all foes.",
        unlockSource: "Hunted (Frimelda recruitment chain in Aisenfield)",
        missionId: "B5-03",
        cupMonth: null,
        notes: "One of the strongest endgame Scions — simultaneous full-party heal and Holy wipe.",
    },
    {
        id: "exodus",
        name: "Exodus",
        title: "the Judge-Sal",
        element: "Non-elemental",
        accessory: "Gift of the Judge-Sal",
        wrathName: "Meteor",
        effect: "Deals 999 fixed damage to one foe.",
        unlockSource: "Jylland Cup (play manually — do not dispatch)",
        missionId: "A3-13",
        cupMonth: "Coppersun",
        notes: "Requires Ordalia Cup; 7-bout championship tournament in Moorabella during Coppersun.",
    },
    {
        id: "zeromus",
        name: "Zeromus",
        title: "the Condemner",
        element: "Non-elemental",
        accessory: "Condemner's Choker",
        wrathName: "Big Bang",
        effect: "Deals damage to one foe equal to the caster's missing HP.",
        unlockSource: "The Five Kings (postgame Cinquleur finale)",
        missionId: "A5-14",
        cupMonth: null,
        notes: "Postgame only (GAME COMPLETE save + all five solo Cinquleur quests cleared).",
    },
    {
        id: "zodiark",
        name: "Zodiark",
        title: "Keeper of Precepts",
        element: "Non-elemental",
        accessory: "Ring of Precepts",
        wrathName: "Final Eclipse",
        effect: "Roughly 48–51% chance to hit every combatant (allies and foes) for 999 damage.",
        unlockSource: "A Lasting Peace (Duelhorn epilogue in Moorabella)",
        missionId: "C5-13",
        cupMonth: null,
        notes: "Postgame epilogue quest requiring One Last Memory and Adaptability 54; watch out for friendly fire.",
    },
    {
        id: "shemhazai",
        name: "Shemhazai",
        title: "the Whisperer",
        element: "Non-elemental",
        accessory: "Armlet of Whispers",
        wrathName: "Soul Purge",
        effect: "Deals damage based on the total damage the caster has dealt.",
        unlockSource: "Of a Feather (postgame Goug random encounter vs. Lv. 99 Redhawk)",
        missionId: "ME-23",
        cupMonth: null,
        notes: "Awarded when the Red Chocobo spawns as named Lv. 99 Redhawk and you defeat or mount it and clear the herd (defeat preferred for The Red Demon). Repeatable postgame encounter.",
    },
];

export interface AuctionRegionEntry {
    id: string;
    region: string;
    continent: "Loar" | "Jylland" | "Ordalia";
    months: readonly string[];
    firstPlacePrizes: readonly string[];
    championGrandPrizes: readonly string[];
    notes: string;
}

export const AUCTION_GRAND_PRIZE_OVERVIEW =
    "Auction Season opens for 20 days once every 240-day year (220 days after the previous season, beginning after B2-11 Now That's a Fire!) across the Jylland region, which spans two continents — Loar (Camoa, Graszton, Moorabella) and western Ordalia (Fluorgis, Goug). Winning 1st place 5 times unlocks the Region Master title, which enables sweeping a city's territories in a post-intro auction to hold them as Champions for Life and open Treasure/Artifact Auctions the next year (awarding Grand Prizes such as Ribbon, Ninja Tabi, Tournesol, Angel Ring, Seventh Heaven, or Cinquedea). Save one day before Auction Season opens to reroll prize pools.";

export const AUCTION_REGIONS: readonly AuctionRegionEntry[] = [
    {
        id: "camoa",
        region: "Camoa",
        continent: "Loar",
        months: ["Auction Season (every 220 days; 20-day window)"],
        firstPlacePrizes: [
            "Cinquedea",
            "Faerie Shoes",
            "Mirror Mail",
            "Tiara",
            "Kain's Lance",
            "Crown Scepter",
            "Épée-prisme",
        ],
        championGrandPrizes: [
            "Ribbon",
            "Mjolnir",
            "Ever Robe",
            "Black Hat",
            "Judicer's Coat",
            "Veil of Wiyu",
            "Zeus Mace",
            "Gleisburst",
        ],
        notes: "3 territories: Camoa (Camoa Braves), Targ Wood (Yellow Wings), Baptiste Hill (Cinquleur). Best early Artifact Grand Prize pool for extra Ribbons and Faerie Shoes. Master's Reward: ME-39 (Baptiste Hill).",
    },
    {
        id: "graszton",
        region: "Graszton",
        continent: "Loar",
        months: ["Auction Season (every 220 days; 20-day window)"],
        firstPlacePrizes: [
            "Masamune",
            "Barette",
            "Cachusha",
            "Zanmato",
            "Max's Oathbow",
            "Magick Ring",
            "Giant's Helmet",
        ],
        championGrandPrizes: [
            "Ninja Tabi",
            "Genji Armor",
            "Genji Gloves",
            "Genji Helm",
            "Genji Shield",
            "Ragetsu-denbu",
            "Scarab Charm",
            "Tome of Ending",
        ],
        notes: "4 territories: Graszton, The Bisga Greenlands, The Aldanna Range, Zedlei Forest. Top priority for Ninja Tabi (+2 Move) and early Genji pieces. Master's Reward: ME-38 (Zedlei Forest).",
    },
    {
        id: "moorabella",
        region: "Moorabella",
        continent: "Loar",
        months: ["Auction Season (every 220 days; 20-day window)"],
        firstPlacePrizes: [
            "Orb of Minwu",
            "Madu",
            "Save the Queen",
            "Perseus Bow",
            "Nirvana",
            "Orichalcum Dirk",
            "Tiger Fangs",
        ],
        championGrandPrizes: [
            "Seventh Heaven",
            "Sage's Robe",
            "The Fallen Angel",
            "Diabolique",
            "Estrella",
            "Gaius Caligae",
            "Red Robe",
            "Soulsaber",
        ],
        notes: "4 territories: Moorabella, The Galerria Deep, The Rupie Mountains, The Ruins of Delgantua. Premier mage/hunter pool (Seventh Heaven, Sage's Robe, Madu, Orb of Minwu). Champ's/Master's Rewards: ME-37 & ME-40.",
    },
    {
        id: "fluorgis",
        region: "Fluorgis",
        continent: "Ordalia",
        months: ["Auction Season (every 220 days; 20-day window)"],
        firstPlacePrizes: [
            "Templar Shield",
            "Fortune Ring",
            "Empyreal Armband",
            "Maximillian",
            "Materia Blade",
            "Peacemaker",
            "Cheer Staff",
            "Winged Boots",
        ],
        championGrandPrizes: [
            "Tournesol",
            "Staff of the Magi",
            "Lordly Robe",
            "Shield of the Four",
            "Golden Skullcap",
            "Kotetsu",
            "Galmia Frock",
            "Galmia Shoes",
        ],
        notes: "4 territories: Fluorgis, Tramdine Fens, Sant D'alsa Bluff, Nazan Mines. Fast round timers (6–17s); standout Grand Prizes include Tournesol and Staff of the Magi. Master's Reward: ME-41.",
    },
    {
        id: "goug",
        region: "Goug",
        continent: "Ordalia",
        months: ["Auction Season (every 220 days; 20-day window)"],
        firstPlacePrizes: [
            "Ayvuir Red",
            "Paraiba Blade",
            "Death Claws",
            "Godhand",
            "Faerie Harp",
            "Massive Bazooka",
            "Dark Matter",
            "Elixir",
        ],
        championGrandPrizes: [
            "Angel Ring",
            "Dragon Whisker",
            "Ensanguined Shield",
            "Rocket Punch",
            "Tonberrian",
            "Bomb Arm",
            "Joker",
            "Malbow",
        ],
        notes: "4 territories: Goug, Aisenfield, Kthili Sands, The Neslowe Passage. Very sparse starting coins (Neslowe Passage starts with 0 coins!) — buy coins at the Token Emporium and fish for placement Bonuses. Master's Reward: ME-42.",
    },
    {
        id: "jylland-grand-prize-circuit",
        region: "Jylland Grand Prize Circuit (Loar & Ordalia)",
        continent: "Jylland",
        months: ["Rest 20 / 60 / 200 days at Lezaford's or Ordalia Hut to cycle seasons"],
        firstPlacePrizes: [
            "Cinquedea (Camoa)",
            "Faerie Shoes (Camoa)",
            "Orb of Minwu (Moorabella)",
            "Madu (Moorabella)",
            "Templar Shield (Fluorgis)",
        ],
        championGrandPrizes: [
            "Ribbon (Camoa)",
            "Ninja Tabi (Graszton)",
            "Seventh Heaven (Moorabella)",
            "Tournesol (Fluorgis)",
            "Angel Ring (Goug)",
        ],
        notes: "Jylland is the region spanning two continents — Loar (Camoa, Graszton, Moorabella) and western Ordalia (Fluorgis, Goug) — 5 cities and 19 territories total. Controlling a region gives 20% off local shop purchases, +20% sell price, and a 50% pub fee adjustment; unlocking Region Master (5× 1st place) and sweeping a city post-intro grants permanent Champions for Life control, Master's Reward events (ME-37 to ME-42), and next-year Artifact Auctions (note: Cinquedea and Faerie Shoes are Camoa artifact lots, not sweep Grand Prizes). A 30-point bid ends bidding immediately; ties go to the current holder first, then the player.",
    },
];

export interface AuctionRecordEntry {
    id: string;
    title: string;
    requirement: string;
    reward: string;
    notes: string;
}

export const AUCTION_RECORDS: readonly AuctionRecordEntry[] = [
    {
        id: "champions-for-life",
        title: "Champions for Life",
        requirement: "Hold the Region Master title (5× 1st place) and sweep all territories of a city in a post-intro auction",
        reward: "Permanent regional control & unlocks Treasure/Artifact Auctions the next year",
        notes: "Triggers regional Master's Reward map events (ME-38 to ME-42) and switches future auctions in that city to rare gear.",
    },
    {
        id: "played",
        title: "Played",
        requirement: "Participate in 20 auction rounds",
        reward: "Unlocks the Token Emporium",
        notes: "Lets you buy extra coins with CP before bidding: 1-Coin (5 CP), 2-Coin (10 CP), 3-Coin (20 CP), and 5-Coin (70 CP). Purchased coins expire after that auction.",
    },
    {
        id: "bonuses",
        title: "Bonuses",
        requirement: "Collect 20 placement Bonuses during auctions",
        reward: "Ribbon",
        notes: "Hit the rank shown above round markers (e.g., 2nd/3rd/4th/5th) to earn bonus 5-coin tokens and progress this guaranteed Ribbon.",
    },
    {
        id: "first-place",
        title: "1st Place",
        requirement: "Finish 5 rounds in 1st place",
        reward: "Region Master title (enables Champions for Life permanent control)",
        notes: "Unlocks the Region Master title, enabling your clan to sweep a city's territories as Champions for Life and open Treasure/Artifact Auctions the next year (regional control also provides 20% off local shop goods, +20% sell value, and 50% pub fee adjustments).",
    },
    {
        id: "second-place",
        title: "2nd Place",
        requirement: "Finish 5 rounds in 2nd place",
        reward: "Ether",
        notes: "Easy to fill naturally while conserving coins on low-priority rounds.",
    },
    {
        id: "third-place",
        title: "3rd Place",
        requirement: "Finish 5 rounds in 3rd place",
        reward: "10,000 Gil",
        notes: "One-time milestone payout upon filling the 3rd-place gauge.",
    },
    {
        id: "one-coin-tokens",
        title: "1-Coin Tokens",
        requirement: "Play 10 1-coin tokens",
        reward: "+1 starting 1-coin token at the start of auctions",
        notes: "Permanent upgrade applied to future auctions.",
    },
    {
        id: "two-coin-tokens",
        title: "2-Coin Tokens",
        requirement: "Play 10 2-coin tokens",
        reward: "+1 starting 2-coin token at the start of auctions",
        notes: "Permanent upgrade applied to future auctions.",
    },
    {
        id: "three-coin-tokens",
        title: "3-Coin Tokens",
        requirement: "Play 10 3-coin tokens",
        reward: "+1 starting 3-coin token at the start of auctions",
        notes: "Permanent upgrade applied to future auctions.",
    },
    {
        id: "five-coin-tokens",
        title: "5-Coin Tokens",
        requirement: "Play 10 5-coin tokens",
        reward: "+1 starting 5-coin token at the start of auctions",
        notes: "Huge permanent edge — especially valuable in Goug where starting coins are scarce.",
    },
    {
        id: "passes",
        title: "Passes",
        requirement: "Pass 20 times during auctions",
        reward: "200 CP",
        notes: "Passing intentionally in early rounds also helps line up 3rd/4th/5th-place 5-coin Bonuses.",
    },
];

export interface BrightmoonTorTowerEntry {
    id: string;
    name: string;
    towerNumber: 1 | 2 | 3;
    region: string;
    unlockRequirement: string;
    floors: number;
    levelRange: string;
    finalFloorBoss: string;
    completionReward: string;
    repeatableReward: string | null;
    notableSteals: readonly string[];
    tacticalTips: readonly string[];
}

export const BRIGHTMOON_TOR_TOWERS: readonly BrightmoonTorTowerEntry[] = [
    {
        id: "brightmoon-tor-1",
        name: "Brightmoon Tor — First Tower",
        towerNumber: 1,
        region: "Graszton",
        unlockRequirement: "Clear The Star Seal (A1-15), The Moon Seal (A2-03), Bonga Bugle - Silversun (E1-02), and The Sun Seal (A2-02), then read the Rumor 'The Mysterious Tower' (re-enter Graszton if Melby Point is not yet visible)",
        floors: 6,
        levelRange: "Floors 1–5: Lv. 35–50 | Tower Watch: Lv. 50–90",
        finalFloorBoss: "Tower Watch: Lv. 50 Fury, Lv. 50 Humbaba (Mirror Mail), 2× Lv. 90 Nemeshis",
        completionReward: "Crimson Tear (+20 ATK, one-time Floor 3 urn; tower is re-enterable if missed)",
        repeatableReward: null,
        notableSteals: [
            "Orb of Minwu — bring a Thief with Steal Accessory (Jambiya) to steal from Blackwinds on Floors 1–3 before killing them or taking the exit crystal!",
            "High-tier monster loot from Nemeshis and Brightmoon Tor variants",
        ],
        tacticalTips: [
            "Unchanging Law on every floor of all 3 Ascents: No Summoning Scions (never use Scions!). Bring a Thief with Steal Accessory (Jambiya) for Blackwinds carrying Orb of Minwu on Floors 1–3, plus a Gria or Faerie Shoes unit for the Floor 3 Crimson Tear urn.",
            "Crimson Tear path: Floor 1 sole crystal → Floor 2 right crystal (on repeat runs, avoid the shortcut crystal if you still need the Tear) → Floor 3 urn across the gap (re-enterable if skipped).",
            "HP and MP carry over between floors unless a unit levels up — heal to full before touching the exit crystal.",
            "Bring Pierce or Rend Armor/physicals for Humbaba's Mirror Mail on the Watch, plus Ribbons/Orb of Minwu against Nemeshis status ailments and Slow. Units with Invisible cannot activate crystals.",
        ],
    },
    {
        id: "brightmoon-tor-2",
        name: "Brightmoon Tor — Second Tower",
        towerNumber: 2,
        region: "Aisenfield",
        unlockRequirement: "Clear Brightmoon Tor 1 (Graszton) and Seeking the Stone (D4-06), then read the Rumor 'The Mysterious Tower, Part 2'",
        floors: 6,
        levelRange: "Floors 1–5: Lv. 59–60 | Tower Watch: Lv. 99",
        finalFloorBoss: "Tower Watch: 4× Lv. 99 Evil Eye, 1× Lv. 99 Orthros",
        completionReward: "Snowy Tear (+20 MAG, one-time Floor 4 urn; re-enterable if skipped)",
        repeatableReward: null,
        notableSteals: ["Endgame monster loot from Lv. 99 Evil Eyes and Orthros"],
        tacticalTips: [
            "Snowy Tear path: Floor 1 clear all enemies for the spawned crystal → Floor 2 sole crystal → Floor 3 clear all enemies and have the rest of the team use the ordinary crystal first, sending your Gria/Faerie Shoes unit through the isolated gap crystal LAST → Floor 4 urn.",
            "Evil Eyes absorb Dark and are weak to Holy, while Orthros is weak to Air — bring direct Holy attacks, Wind burst, and non-Scion healing (every floor across all 3 towers forbids Summoning Scions).",
            "Prepare KO/status protection (Ribbons, Orb of Minwu, Angel Rings) because Evil Eyes move fast and combine Ahriman gazes with Turning.",
        ],
    },
    {
        id: "brightmoon-tor-3",
        name: "Brightmoon Tor — Third Tower",
        towerNumber: 3,
        region: "Zellea, the Forbidden Land",
        unlockRequirement: "Postgame (GAME COMPLETE save) + clear Brightmoon Tor 2 (Aisenfield), then read the Rumor 'The Mysterious Tower, Part 3'",
        floors: 7,
        levelRange: "Floors 1–5: Lv. 69–76 | Third & Final Watches: Lv. 99",
        finalFloorBoss: "Third Watch: 3× Blackwind, 2× Pavilsag, 1× Keeper (Lv. 99) | Final Watch: 2× Blackwind, 1× Cerayn (Lv. 99)",
        completionReward: "Azure Tear (+20 EVA, +10 SPD, one-time Floor 5 pickup; re-enterable if skipped)",
        repeatableReward: "Moon Maiden (+5 ATK, DEF, MAG, RST, EVA, SPD — repeatable on every clear)",
        notableSteals: ["Orb of Minwu (Steal Accessory from Blackwinds — repeatable farm across Towers 1 & 3!)"],
        tacticalTips: [
            "Azure Tear path: Floor 1 clear all enemies → Floor 2 crystal → Floor 3 send the main team through the ordinary crystal first and your Faerie Shoes/Gria unit through the isolated gap crystal LAST → Floor 4 crystal → Floor 5 pickup.",
            "Bring a Thief with Steal Accessory to continue farming unlimited Orbs of Minwu (male-accessible status immunity) from Blackwinds.",
            "Enemies move extremely fast and carry Turning; stabilize with Haste, Reraise, Doublecast direct healing (No Summoning Scions applies on every floor of all 3 towers), and Water attacks against Blackwinds.",
        ],
    },
];

export interface FinalQuestBoutEntry {
    boutNumber: 1 | 2 | 3 | 4 | 5;
    clanName: string;
    threatLevel: string;
    enemies: readonly string[];
    keyHazards: string;
    strategy: readonly string[];
}

export interface FinalQuestGuide {
    title: string;
    subtitle: string;
    region: string;
    month: string;
    availability: string;
    unlockRequirement: string;
    formatSummary: string;
    lawNote: string;
    postClearWarning: string;
    prepTips: readonly string[];
    bouts: readonly FinalQuestBoutEntry[];
}

export const FINAL_QUEST_GUIDE: FinalQuestGuide = {
    title: "The Final Quest",
    subtitle: "5-Bout Lv. 99 Postgame Tournament",
    region: "Sant D’alsa Bluff (Mount Llavina)",
    month: "Blackfrost",
    availability:
        "Included in the English, European, and Australian releases (absent from the original Japanese release).",
    unlockRequirement:
        "Complete all 300 Quest Report missions, read the pub notice \"An Invitation to Combat\", then travel to Sant D’alsa Bluff during Blackfrost.",
    formatSummary:
        "Five back-to-back tournament bouts against Lv. 99 clans with no town break between rounds. Every cleared bout gives 99 EXP to your entire party (a guaranteed level-up).",
    lawNote:
        "Summoning Scions is forbidden in the opening bouts — build around direct healing and non-Scion revives (Phoenix, Arise, Elpe, or Items) for the whole tournament.",
    postClearWarning:
        "Winning Bout 5 goes straight into the credits and returns you to the title screen with no save prompt — you do not keep EXP or stolen items after a full win. Repeatable EXP/loot trick: flee during Bout 5 to keep the 99 EXP per bout (+396 EXP across Bouts 1–4) and stolen loot, then re-enter next Blackfrost.",
    prepTips: [
        "Equip Angel Rings (Reraise) across your entire 6-unit team so everyone can survive fast Lv. 99 opening turns — especially Bout 4's Tonberry Kings.",
        "Stack Evade Magick on as many units as possible: it nullifies Bout 2's heavy spells and completely dodges enemy Ultima attacks in Bout 5.",
        "Bring multiple revivers (Red Mage/Summoner with Phoenix, White Mage with Arise, Adelle's Elpe, or Seer/Items) so a single KO never wipes your recovery.",
        "Bring a Blue Mage with Roar to strip Hastega, Reraise, Cover, and Dragonheart across Bouts 3–5, paired with heavy burst (Ultima, Mirror Items, Dual Wield, or Overpower).",
    ],
    bouts: [
        {
            boutNumber: 1,
            clanName: "Cinquleur",
            threatLevel: "Warm-Up",
            enemies: [
                "Red Mage (Lv. 99)",
                "Green Mage (Lv. 99)",
                "Blue Mage (Lv. 99)",
                "Black Mage (Lv. 99)",
                "White Mage (Lv. 99)",
            ],
            keyHazards:
                "Black Mage absorbs Fire, Ice, and Lightning and spams Doom (the enemy team is Doom-immune); Red Mage uses Doublecast; Blue Mage uses Magick Frenzy. (Note: the Black and Blue Mages have their names swapped — Bliu and Nware.)",
            strategy: [
                "Eliminate the White Mage first to shut down healing, then burn down the Doublecasting Red Mage.",
                "Use physical attacks or non-elemental magick (such as Ultima) on the Black Mage instead of Fire, Ice, or Lightning.",
                "Protect against Doom with Ribbons or Fortune Rings (Orbs of Minwu do not block Doom), or cleanse it with Sage's Esunaga (which bypasses Reflect).",
            ],
        },
        {
            boutNumber: 2,
            clanName: "Florgiston",
            threatLevel: "Moderate",
            enemies: [
                "Fighter (Lv. 99)",
                "Master Monk (Lv. 99)",
                "Summoner (Lv. 99)",
                "Scholar (Lv. 99)",
                "Geomancer (Lv. 99)",
            ],
            keyHazards:
                "Every enemy absorbs Earth (the Scholar casts Earth Dragon Tome to heal their whole team), and the Scholar and Summoner also absorb Fire. The Summoner combines Doublecast with Blood Price (no Phoenix).",
            strategy: [
                "Avoid Earth and Fire attacks completely. Evade Magick shuts down most of their elemental damage, though Fighter and Master Monk still hit hard in melee.",
                "Focus down the Summoner first to stop Doublecast summons, then take out the Master Monk and Fighter before chasing the Geomancer.",
            ],
        },
        {
            boutNumber: 3,
            clanName: "Carnivale",
            threatLevel: "High",
            enemies: [
                "Beastmaster ×2 (Lv. 99)",
                "Nidhogg (Lv. 99)",
                "Golem (Lv. 99)",
                "Banshee (Lv. 99)",
            ],
            keyHazards:
                "Both Beastmasters spend their turns commanding the three monsters for immediate extra attacks, while the Banshee casts Hastega and Angel Whisper (Reraise). Weakened Beastmasters can trigger Critical: Vanish.",
            strategy: [
                "Use Blue Mage's Roar right away to strip Hastega and Angel Whisper Reraise from the field.",
                "Focus the Banshee and Beastmasters first (or burst/disable the three monsters with Bad Breath and high single-target damage so the Beastmasters have nothing left to command).",
                "Heal back to full before finishing the last enemy — Bout 4 is a huge difficulty spike.",
            ],
        },
        {
            boutNumber: 4,
            clanName: "Thrill Hunters",
            threatLevel: "Hardest Bout",
            enemies: [
                "Seer (Lv. 99)",
                "Juggler (Lv. 99)",
                "Ranger (Lv. 99)",
                "Tonberry King ×2 (Lv. 99)",
            ],
            keyHazards:
                "The hardest fight in the game: both Tonberry Kings move fast, deal guaranteed 999-damage Karma/Knife one-shots without Stalk, and carry Critical: Quicken. The Juggler spams Hastega and Smile Toss (free Tonberry turns), while the Ranger revives allies and throws Mirror Elixir (dropping HP/MP to single digits and shutting down Blood Price casters).",
            strategy: [
                "Survive the opening ambush with Angel Rings and immediately stabilize using Phoenix, Arise, or Elpe.",
                "Knock out the Juggler (stops Hastega and Smile Toss) and the Ranger (stops heals, revives, and Mirror Elixir) FIRST before trying to chip the Tonberry Kings.",
                "Finish each Tonberry King with a clean lethal burst or reaction-bypassing attack like Overpower so Critical: Quicken cannot trigger. Try to leave the Seer for last so you can heal and reapply Reraise before Bout 5.",
            ],
        },
        {
            boutNumber: 5,
            clanName: "Ultima Masters",
            threatLevel: "Endgame Finale",
            enemies: [
                "Paladin (Lv. 99)",
                "Gladiator (Lv. 99)",
                "Sniper (Lv. 99)",
                "Time Mage (Lv. 99)",
                "White Rider — Chocobo Knight (Lv. 99)",
            ],
            keyHazards:
                "All four non-Chocobo units wield their race's Ultima attack (the Gladiator has Blood Price and Dragonheart Reraise; the Sniper fires long-range Ultima Masher with high Evasion and Evade Magick). The Time Mage casts Hastega/Quicken, the Paladin uses Cover, and the White Rider restores enemy MP.",
            strategy: [
                "Evade Magick completely dodges enemy Ultima spells. Use Blue Mage's Roar to strip Hastega, Paladin's Cover, and Gladiator's Dragonheart Reraise.",
                "Prioritize the Sniper (use flank/back physicals or non-evadable abilities) and the Time Mage first, then clear the Gladiator, Paladin, and White Rider.",
                "Avoid casting Phoenix near fallen enemies (it can revive them by accident) — use single-target Arise to revive fallen allies and Unicorn to heal and cleanse living ones instead. Remember: flee here if you want to keep your EXP and stolen loot; winning rolls the credits without saving.",
            ],
        },
    ],
};

export interface SpecialJobExtraAbility {
    id: string;
    name: string;
    type: "Reaction" | "Passive";
    equipment: string;
    ap: number;
    effect: string;
}

export interface SpecialJobExtraAbilityGroup {
    job: string;
    character: string;
    abilities: readonly SpecialJobExtraAbility[];
    note: string;
}

export const SPECIAL_JOB_EXTRA_ABILITIES: readonly SpecialJobExtraAbilityGroup[] = [
    {
        job: "Bard",
        character: "Hurdy",
        abilities: [
            {
                id: "critical-vanish",
                name: "Critical: Vanish",
                type: "Reaction",
                equipment: "Innate (Mastered on join)",
                ap: 0,
                effect: "Grants Invisible status when the unit drops to HP-Critical.",
            },
        ],
        note: "Hurdy joins with Critical: Vanish already mastered — an exclusive Moogle reaction normally unavailable to other Moogle jobs.",
    },
    {
        job: "Dancer",
        character: "Penelo",
        abilities: [
            {
                id: "critical-quicken",
                name: "Critical: Quicken",
                type: "Reaction",
                equipment: "Innate (Mastered on join)",
                ap: 0,
                effect: "Allows the unit to act immediately next when dropping to HP-Critical.",
            },
        ],
        note: "Penelo joins with Critical: Quicken already mastered, letting her retaliate or heal immediately when brought to low HP.",
    },
    {
        job: "Sky Pirate",
        character: "Vaan",
        abilities: [
            {
                id: "sticky-fingers",
                name: "Sticky Fingers",
                type: "Reaction",
                equipment: "Innate (Mastered on join)",
                ap: 0,
                effect: "Catches items thrown at the unit and adds them to the clan's inventory.",
            },
            {
                id: "vigilance",
                name: "Vigilance",
                type: "Passive",
                equipment: "Innate (Mastered on join)",
                ap: 0,
                effect: "Prevents bonus side and rear attack damage, reducing flank/back hits to front-facing damage.",
            },
        ],
        note: "Vaan joins with both Sticky Fingers (Reaction) and Vigilance (Passive) already mastered alongside his core Piracy action skills.",
    },
];

export function getSpecialJobExtraAbilities(
    job: string,
): SpecialJobExtraAbilityGroup | undefined {
    const normalized = job.trim().toLowerCase();
    return SPECIAL_JOB_EXTRA_ABILITIES.find(
        (group) => group.job.toLowerCase() === normalized,
    );
}

export interface DifficultyLootRule {
    id: string;
    title: string;
    summary: string;
    details: readonly string[];
}

export const DIFFICULTY_AND_LOOT_RULES: readonly DifficultyLootRule[] = [
    {
        id: "normal-vs-hard-mode",
        title: "Normal vs. Hard Mode",
        summary:
            "Difficulty is chosen at New Game (cannot be toggled mid-save) and scales combat pressure and Dispatch thresholds without changing item pools or quest unlocks.",
        details: [
            "Hard Mode increases enemy combat danger and raises Dispatch mission target thresholds, meaning border-line dispatch squads that pass on Normal can fail on Hard.",
            "Story progression, Bazaar recipes, Auction prize pools, Law Bonus pools, and unique/missable item availability are identical between Normal and Hard Mode.",
            "On Hard Mode, prioritize early status immunity, Speed/turn-order control, and playing contested Dispatch missions manually so you keep AP, battle drops, and steals.",
        ],
    },
    {
        id: "enemy-drops-and-steal-tiers",
        title: "Enemy Battle Drops & Loot Lv. 1–4 Steals",
        summary:
            "Every enemy draws from four rank-tiered Loot pools (Lv. 1–4), four consumable item slots, and gil purse tiers.",
        details: [
            "Defeating an enemy drops a piece of loot from its encounter stock pool; Thief's Loot Lv. 1–4 skills steal directly from the corresponding rank tier.",
            "Battle drops and hidden sparkle-tile pickups are chosen at random from each fight's loot pool instead of using fixed per-monster drop rates.",
            "Higher-rank story chapters, late-game marks, and Brightmoon Tor encounters populate higher-tier Loot Lv. 3–4 pools with endgame Bazaar materials such as High Arcana, Scarletite, Gemsteel, and Zodiac Ore.",
        ],
    },
    {
        id: "loot-and-steal-abilities",
        title: "Loot-Multiplying & Equipment Steal Abilities",
        summary:
            "Dedicated thief and hunter skills dramatically accelerate Bazaar material farming and rare accessory acquisition.",
        details: [
            "Hunter's Hunting passive awards an extra loot drop whenever that unit lands the killing blow.",
            "Thief's Steal Accessory farms repeatable Orbs of Minwu from Brightmoon Tor Blackwinds (including Floors 1–3 of Tower 1); in ME-23, defeating or mounting named Lv. 99 Redhawk awards Armlet of Whispers on clear.",
            "Ribbons are indestructible and unstealable in FFTA2 — never waste turns trying to steal Ribbons in Cups or Cinquleur fights.",
            "Viking's Pillage, Sky Pirate's Swipe, and Thief's Steal Items provide additional ways to harvest consumables (such as Ether/Elixir) and extra loot during long fights.",
        ],
    },
    {
        id: "tile-pickups-and-law-bonuses",
        title: "Sparkle Tile Pickups & Law Bonus Pools",
        summary:
            "Battlefield treasure tiles and obeyed Laws give guaranteed extra loot and non-shop items.",
        details: [
            "Stepping on hidden sparkle tiles during battle awards bonus loot materials or consumables from that map's pickup pool.",
            "Upholding the active battle Law grants post-battle Law Bonus items selected from the mission's Law Bonus table (scaling across Law Bonus score thresholds).",
            "Breaking the Law immediately disables your active Clan Privilege, removes Judge revival for the rest of the battle, and forfeits the Law Bonus reward.",
        ],
    },
    {
        id: "unique-and-missable-loot",
        title: "Unique & Permanently Missable Loot Cutoffs",
        summary:
            "Almost all 204 loot materials are repeatable, except two one-time Hurdy's Request materials.",
        details: [
            "Strawood is strictly 1-per-playthrough (obtained from D4-01: Making Music in Aisenfield), making the Bazaar choice between Shining Lute and Brilliant Theorbo mutually exclusive.",
            "Flutegrass is FFTA2's only permanently missable loot: inside D4-01 (Making Music), visit Sant D'alsa Bluff (ME-08) right after accepting the bill or straight after Aisenfield — BEFORE returning to Fluorgis to turn in Strawood or crafting Hurdy's Request in the Bazaar.",
            "Both instruments still have non-Bazaar sources: Shining Lute from D1-07 (The Rivalry of the Rupies), and Brilliant Theorbo in E1-04 (Bonga Bugle - Mistleaf) by waiting until the 3rd stopwatch tick passes on the turn bar and finishing in rounds 4–5 (aim for round 4; rounds 1–3, or 0–2 stopwatch ticks, award Nirvana and the exact upper cutoff past round 5 is not confirmed) or as a backup by drawing Special Rank A in ME-44 (The Luck-Stick Trader in Fluorgis).",
        ],
    },
];
