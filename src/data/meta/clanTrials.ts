import type {
    ClanPrivilegeRoadmapItem,
    ClanTalentGuide,
    ClanTrial,
    ClanTrialGuideSection,
} from "../../types/ffta2";

export const CLAN_TRIAL_GUIDE: ClanTrialGuideSection[] = [
    {
        id: "what-they-are",
        title: "How Clan Trials work",
        body: "Clan Trials are challenge battles paid for with Clan Points instead of gil. You pick a trial and one of its five title tiers, talk to the judge at the trial site, clear the challenge, and receive that row's clan title, talent changes, fee discounts, and privilege reward.",
        bullets: [
            "Only one clan privilege can be selected at the start of a judge-led battle.",
            "If the judge leaves because you break the law, the active privilege shuts off with the rest of judge support.",
            "Trials can be repeated to earn additional title rows and advance upgradeable privileges.",
            "Some trial objectives explicitly require obeying the law. In those cases, law-breaking can fail the trial rather than merely costing the bonus.",
        ],
    },
    {
        id: "title-system",
        title: "Titles and privilege upgrades",
        body: "Each trial offers five title tiers. Higher tiers usually mean tighter round limits, more enemies, or harsher conditions, and each row has its own talent changes, title discount, privilege line, and recruitment Clan Rank. Upgradeable privileges are sequential: clearing one high row does not grant every lower tier or every lower row's reward. Your newest clear sets the current title and discount, so clear order matters at every stage of the game.",
        bullets: [
            "Earning a title with a smaller discount after one with a larger discount makes the smaller discount active; title discounts never stack.",
            "When you are done with trials for now, make your final clear a currently accessible title whose discount you want active.",
            "If you have no Power privilege, clearing the Dab Hands row starts the Power upgrade sequence at Power 1 rather than granting Power 3 immediately.",
            "Repeat or clear eligible rows to advance an upgradeable privilege one tier at a time.",
            "Trial talent changes are applied to your clan values when you clear the row, while earned privileges remain unlocked for later battles.",
            "Recruitment Clan Rank uses the highest rank you have reached; rank values do not add together and do not drop when your displayed title changes.",
        ],
    },
    {
        id: "talents",
        title: "Clan talent requirements",
        body: "Negotiation, Aptitude, Teamwork, and Adaptability are clan values used as requirements for quests and trials. Trial clears can raise some talents and lower others, while General Training raises all four together.",
        bullets: [
            "General Training raises all four clan talents, while other trial families can raise some talents and lower others.",
            "Quest and trial entries list their required talent values when a talent gate applies.",
        ],
    },
];

export const CLAN_TALENTS: ClanTalentGuide[] = [
    {
        id: "negotiation",
        name: "Negotiation",
        summary: "A clan talent used as a requirement by quests and Clan Trials.",
        watchFor: "Compare your value with the Required Talents shown on the quest or trial.",
    },
    {
        id: "aptitude",
        name: "Aptitude",
        summary: "A clan talent used as a requirement by quests and Clan Trials.",
        watchFor: "Compare your value with the Required Talents shown on the quest or trial.",
    },
    {
        id: "teamwork",
        name: "Teamwork",
        summary: "A clan talent used as a requirement by quests and Clan Trials.",
        watchFor: "Compare your value with the Required Talents shown on the quest or trial.",
    },
    {
        id: "adaptability",
        name: "Adaptability",
        summary: "A clan talent used as a requirement by quests and Clan Trials.",
        watchFor: "Compare your value with the Required Talents shown on the quest or trial.",
    },
];

const CLAN_TRIAL_BASES: Array<Omit<ClanTrial, "members" | "unlock">> = [
    {
        id: "adaptability-i",
        name: "Adaptability I",
        law: "Fire, Ice, Lightning",
        rank: 10,
        location: "Camoa",
        days: 20,
        price: "10 CP",
        requiredTalents: "Adaptability 1",
        lawRequirement: "Must obey",
        challenge: "Use the Experiment command on Red Marshmallows. Watch the enemy's tell, then pick the matching command to make it flee. Clear every target before the round limit.",
        titles: [
            { title: "Scouts", talents: "Adaptability +4, Teamwork -3", privilege: "Empowered Moogles", discount: "None", objective: "Defeat 1 enemy in 4 rounds." },
            { title: "Observers", talents: "Adaptability +7, Teamwork -4", privilege: "None", discount: "None", objective: "Defeat 1 enemy in 3 rounds." },
            { title: "Surveyors", talents: "Adaptability +10, Teamwork -5", privilege: "Agility 2", discount: "None", objective: "Defeat 2 enemies in 4 rounds." },
            { title: "Imitators", talents: "Adaptability +13, Teamwork -6", privilege: "None", discount: "None", objective: "Defeat 2 enemies in 3 rounds." },
            { title: "Mimics", talents: "Adaptability +14, Teamwork -7", privilege: "Agility 3", discount: "None", objective: "Defeat 3 enemies in 3 rounds." },
        ],
        notes: [
            "Red Marshmallow tells: spinning = Stare Down; moving back and forth = Surprise; spinning and jumping = Threaten.",
        ],
        completionTips: [
            "After one flan leaves, the next one moves. Use that animation to identify the next answer immediately.",
        ],
    },
    {
        id: "adaptability-ii",
        name: "Adaptability II",
        law: "Fire, Ice, Lightning",
        rank: 20,
        location: "Moorabella",
        days: 20,
        price: "10 CP",
        requiredTalents: "Adaptability 20",
        lawRequirement: "Must obey",
        challenge: "Use Experiment tells against Red Marshmallows, Ice Flans, and Yellow Jellies. Each monster type has its own tells and commands.",
        titles: [
            { title: "Contrivers", talents: "Adaptability +19, Teamwork -8", privilege: "Libra", discount: "-2%", objective: "Defeat 1 enemy in 4 rounds." },
            { title: "Survivalists", talents: "Adaptability +22, Teamwork -9", privilege: "None", discount: "-4%", objective: "Defeat 1 enemy in 3 rounds." },
            { title: "Trailblazers", talents: "Adaptability +25, Teamwork -10", privilege: "Agility 4", discount: "-6%", objective: "Defeat 2 enemies in 3 rounds." },
            { title: "Executors", talents: "Adaptability +28, Teamwork -11", privilege: "None", discount: "-8%", objective: "Defeat 2 enemies in 2 rounds." },
            { title: "Master Improvisers", talents: "Adaptability +31, Teamwork -12", privilege: "Agility 5", discount: "-10%", objective: "Defeat 3 enemies in 2 rounds." },
        ],
        notes: [
            "Red Marshmallow tells: spinning = Stare Down; moving back and forth = Surprise; spinning and jumping = Threaten.",
            "Ice Flan tells: licking = Eat; sliding side to side = Insult; screaming = Slap.",
            "Yellow Jelly tells: leaning forward = Poke; jumping = Pat; falling into itself = Praise.",
        ],
        completionTips: [
        ],
    },
    {
        id: "adaptability-negotiation",
        name: "Adaptability-Negotiation",
        law: "Harming the Weak",
        rank: 15,
        location: "Graszton",
        days: 20,
        price: "10 CP",
        requiredTalents: "Negotiation 10, Adaptability 10",
        lawRequirement: "Must obey",
        challenge: "Survive the listed number of rounds against 4–6 Cockatrices while obeying the Harming the Weak law (fewer enemies actively press forward at full deployment).",
        titles: [
            { title: "Followers", talents: "Adaptability +7, Aptitude -3, Negotiation +5, Teamwork -4", privilege: "Bonus Gil 1", discount: "-1%", objective: "Survive 2 rounds against 4 Cockatrices." },
            { title: "Compromisers", talents: "Adaptability +13, Aptitude -4, Negotiation +11, Teamwork -6", privilege: "Bonus Gil 2", discount: "-2%", objective: "Survive 2 rounds against 6 Cockatrices." },
            { title: "Outriders", talents: "Adaptability +19, Aptitude -5, Negotiation +17, Teamwork -8", privilege: "Debuff Resistance 1-3 path", discount: "-3%", objective: "Survive 3 rounds against 6 Cockatrices." },
            { title: "Catalysts", talents: "Adaptability +25, Aptitude -6, Negotiation +23, Teamwork -10", privilege: "Bonus Gil 3", discount: "-4%", objective: "Survive 3 rounds against 6 Cockatrices." },
            { title: "Master Intercessors", talents: "Adaptability +31, Aptitude -7, Negotiation +29, Teamwork -12", privilege: "Non-Elemental Attacks", discount: "-5%", objective: "Survive 3 rounds against 6 Cockatrices." },
        ],
        notes: [
            "If your party can legally damage the Cockatrices, this can be played as a fast kill mission.",
            "If your party is too high-level, the law is the whole puzzle: harming weaker targets can fail the trial.",
        ],
        completionTips: [
            "When you cannot attack safely, block the two-tile entrances into the starting area with high-HP units.",
        ],
    },
    {
        id: "aptitude-i",
        name: "Aptitude I",
        law: "Attack",
        rank: 10,
        location: "Targ Wood",
        days: 20,
        price: "10 CP",
        requiredTalents: "Aptitude 1",
        lawRequirement: "Can break if needed",
        challenge: "The judge places barrels around the field. Examine the winning barrel before the round limit. You only have three units, so routing matters.",
        titles: [
            { title: "Grease Monkeys", talents: "Aptitude +4, Negotiation -3", privilege: "Empowered Bangaa", discount: "None", objective: "Find the winning barrel among 4 barrels in 3 rounds." },
            { title: "Apprentices", talents: "Aptitude +7, Negotiation -4", privilege: "None", discount: "None", objective: "Find the winning barrel among 4 barrels in 4 rounds." },
            { title: "Machinists", talents: "Aptitude +10, Negotiation -5", privilege: "Power 2", discount: "None", objective: "Find the winning barrel among 6 barrels in 3 rounds." },
            { title: "Technicians", talents: "Aptitude +13, Negotiation -6", privilege: "None", discount: "None", objective: "Find the winning barrel among 6 barrels in 4 rounds." },
            { title: "Dab Hands", talents: "Aptitude +16, Negotiation -7", privilege: "Power 3", discount: "None", objective: "Find the winning barrel among 6 barrels in 2 rounds." },
        ],
        notes: [
            "The winning barrel is random; there is no fixed answer to memorize.",
            "The Attack law means fighting is not the point. Examine barrels until the right one triggers the clear.",
            "Save first and reload bad barrel luck if you want to conserve CP.",
        ],
        completionTips: [
            "Use Speed 1 if you have it and are attempting Dab Hands early.",
        ],
    },
    {
        id: "aptitude-ii",
        name: "Aptitude II",
        law: "Ice",
        rank: 20,
        location: "Zedlei Forest",
        days: 20,
        price: "10 CP",
        requiredTalents: "Aptitude 20",
        lawRequirement: "Can break if needed",
        challenge: "Find the winning barrel while Bombs float around the map. The Bombs do not have to be defeated.",
        titles: [
            { title: "Craftsmen", talents: "Aptitude +19, Negotiation -8", privilege: "Empowered Seeq", discount: "-1%", objective: "Find the winning barrel among 4 barrels with 2 Bombs in 3 rounds." },
            { title: "Smiths", talents: "Aptitude +22, Negotiation -9", privilege: "None", discount: "-2%", objective: "Find the winning barrel among 4 barrels with 3 Bombs in 4 rounds." },
            { title: "Wrights", talents: "Aptitude +25, Negotiation -10", privilege: "Power 4", discount: "-3%", objective: "Find the winning barrel among 6 barrels with 4 Bombs in 3 rounds." },
            { title: "Artisans", talents: "Aptitude +28, Negotiation -11", privilege: "None", discount: "-4%", objective: "Find the winning barrel among 6 barrels with 4 Bombs in 4 rounds." },
            { title: "Master Artificers", talents: "Aptitude +31, Negotiation -12", privilege: "Power 5", discount: "-5%", objective: "Find the winning barrel among 6 barrels with 5 Bombs in 2 rounds." },
        ],
        notes: [
            "The Ice law exists because the enemies are Bombs; it does not mean you should spend turns fighting them.",
            "Like Aptitude I, the winning barrel is random and can justify save/reload if CP matters.",
        ],
        completionTips: [
            "Ignore Bombs unless they body-block an examine route or will KO a runner.",
        ],
    },
    {
        id: "aptitude-adaptability",
        name: "Aptitude-Adaptability",
        law: "Ranged Weapons",
        rank: 15,
        location: "The Galerria Deep",
        days: 20,
        price: "10 CP",
        requiredTalents: "Aptitude 10, Adaptability 10",
        lawRequirement: "Can break if needed",
        challenge: "Examine all shifting lights while enemies occupy the field. Each examined light moves the remaining lights, so map coverage matters more than kills.",
        titles: [
            { title: "Travelers", talents: "Adaptability +5, Aptitude +7, Negotiation -4, Teamwork -3", privilege: "Debuff Resistance 1", discount: "None", objective: "Examine 3 lights in 4 rounds with 3 enemies present." },
            { title: "Prospectors", talents: "Adaptability +11, Aptitude +13, Negotiation -6, Teamwork -4", privilege: "Smash Gauge Bonus 1", discount: "None", objective: "Examine 3 lights in 4 rounds with 3 enemies present." },
            { title: "Pioneers", talents: "Adaptability +17, Aptitude +19, Negotiation -8, Teamwork -5", privilege: "Smash Gauge Bonus 2", discount: "-1%", objective: "Examine 4 lights in 4 rounds with 4 enemies present." },
            { title: "Voyagers", talents: "Adaptability +23, Aptitude +25, Negotiation -10, Teamwork -6", privilege: "Smash Gauge Bonus 3", discount: "-3%", objective: "Examine 4 lights in 3 rounds with 4 enemies present." },
            { title: "Master Explorers", talents: "Adaptability +29, Aptitude +31, Negotiation -12, Teamwork -7", privilege: "MP Channeling", discount: "-5%", objective: "Examine 5 lights in 3 rounds with 5 enemies present." },
        ],
        notes: [
            "You do not need to defeat the enemies.",
            "Lights randomize after you collect one and also at round end, so the final light can appear almost anywhere.",
        ],
        completionTips: [
            "Leave bow/gun/card plans at home because ranged weapons are forbidden.",
        ],
    },
    {
        id: "general-training-i",
        name: "General Training I",
        law: "Missing with an action",
        rank: 15,
        location: "Baptiste Hill",
        days: 20,
        price: "10 CP",
        requiredTalents: "All talents 1",
        lawRequirement: "Can break if needed",
        challenge: "Defeat the listed number of Sprites within the title row's round limit. Missing with an action breaks the law, but does not fail this trial.",
        titles: [
            { title: "Novices", talents: "All +4", privilege: "Empowered Humes", discount: "None", objective: "Defeat 4 Sprites." },
            { title: "Trainees", talents: "All +8", privilege: "Bonus CP 1", discount: "None", objective: "Defeat 5 Sprites." },
            { title: "Journeymen", talents: "All +12", privilege: "Regen", discount: "None", objective: "Defeat 6 Sprites." },
            { title: "Professionals", talents: "All +16", privilege: "Bonus CP 2", discount: "None", objective: "Defeat 6 Sprites in 4 rounds." },
            { title: "Veterans", talents: "All +20", privilege: "Bonus CP 3", discount: "-5%", objective: "Defeat 6 Sprites in 3 rounds." },
        ],
        notes: [
            "Sprites pressure you with Slow and Meteorite; early parties can lose tempo or take heavy damage fast.",
        ],
        completionTips: [
            "Use area attacks such as Black Magick and Aurablast to clear clustered Sprites quickly.",
            "Hunters and Sidewinder are strong here because they provide accurate reach for low-HP Sprites.",
        ],
    },
    {
        id: "general-training-ii",
        name: "General Training II",
        law: "> 20 Damage",
        rank: 25,
        location: "Baptiste Hill",
        days: 20,
        price: "10 CP",
        requiredTalents: "All talents 40",
        lawRequirement: "Can break if needed",
        challenge: "Defeat all foes within the listed round limit. A Zaghnal starts on the field, with reinforcements appearing in later rounds.",
        titles: [
            { title: "Adepts", talents: "All +24", privilege: "Move 1", discount: "-8%", objective: "Defeat 2 enemies in 4 rounds." },
            { title: "Braves", talents: "All +28", privilege: "Regenra", discount: "-10%", objective: "Defeat 3 enemies in 4 rounds." },
            { title: "Heroes", talents: "All +32", privilege: "Regenga", discount: "-12%", objective: "Defeat 4 enemies in 4 rounds." },
            { title: "Legends", talents: "All +36", privilege: "Debuff Resistance 1-5 path", discount: "-14%", objective: "Defeat 3 enemies in 3 rounds." },
            { title: "Master Adventurers", talents: "All +40", privilege: "Move 2", discount: "-20%", objective: "Defeat 4 enemies in 3 rounds." },
        ],
        notes: [
            "Master Adventurers is the highest clan-rank target in the trial ladder.",
            "Its -20% fee discount is the eventual maximum, but General Training II is a late-game target. Until it is practical, keep the best discount from a title you can reliably clear.",
        ],
        completionTips: [
            "Burst the starting Zaghnal immediately; clearing it before reinforcements arrive is the cleanest win path.",
            "Use Mirror Items, Hunters, and other high-output tools even if they break the >20 damage law.",
        ],
    },
    {
        id: "negotiation-i",
        name: "Negotiation I",
        law: "Targeting Distant Units",
        rank: 10,
        location: "Camoa",
        days: 20,
        price: "10 CP",
        requiredTalents: "Negotiation 1",
        lawRequirement: "Must obey",
        challenge: "Defeat Dreamhares while respecting the distant-targeting law. Illude can Charm your units, so remove targets before they disrupt positioning.",
        titles: [
            { title: "Hagglers", talents: "Aptitude -3, Negotiation +3", privilege: "Empowered Nu Mou", discount: "-1%", objective: "Defeat 2 Dreamhares in 3 rounds." },
            { title: "Intermediaries", talents: "Aptitude -4, Negotiation +6", privilege: "None", discount: "-2%", objective: "Defeat 3 Dreamhares in 3 rounds." },
            { title: "Barterers", talents: "Aptitude -5, Negotiation +9", privilege: "Luck 2", discount: "-3%", objective: "Defeat 4 Dreamhares in 3 rounds." },
            { title: "Brokers", talents: "Aptitude -6, Negotiation +12", privilege: "None", discount: "-4%", objective: "Defeat 5 Dreamhares in 4 rounds." },
            { title: "Orators", talents: "Aptitude -7, Negotiation +15", privilege: "Luck 3", discount: "-5%", objective: "Defeat 6 Dreamhares in 3 rounds." },
        ],
        notes: [
            "The law only allows adjacent targeting; attacks aimed two or more tiles away fail the trial.",
            "Dreamhares are fire-weak but can Charm your units and attack at range while you cannot do the same.",
            "A high-resistance caster can use a self-targeted spell while adjacent enemies take the blast.",
        ],
        completionTips: [
            "Use fire damage when you can do it without violating the distance law.",
        ],
    },
    {
        id: "negotiation-ii",
        name: "Negotiation II",
        law: "Grouping",
        rank: 20,
        location: "Moorabella",
        days: 20,
        price: "10 CP",
        requiredTalents: "Negotiation 20",
        lawRequirement: "Must obey",
        challenge: "Defeat Deadly Nightshades without ending your turn next to any ally or enemy. Tomato Ketchup can Berserk units and ruin spacing.",
        titles: [
            { title: "Mediators", talents: "Aptitude -8, Negotiation +18", privilege: "Safe Keeping", discount: "-6%", objective: "Defeat 2 Deadly Nightshades in 3 rounds." },
            { title: "Counselors", talents: "Aptitude -9, Negotiation +21", privilege: "None", discount: "-7%", objective: "Defeat 3 Deadly Nightshades in 3 rounds." },
            { title: "Conciliators", talents: "Aptitude -10, Negotiation +24", privilege: "Luck 4", discount: "-8%", objective: "Defeat 4 Deadly Nightshades in 3 rounds." },
            { title: "Arbiters", talents: "Aptitude -11, Negotiation +27", privilege: "None", discount: "-9%", objective: "Defeat 5 Deadly Nightshades in 4 rounds." },
            { title: "Master Negotiators", talents: "Aptitude -12, Negotiation +30", privilege: "Luck 5", discount: "-10%", objective: "Defeat 6 Deadly Nightshades in 3 rounds." },
        ],
        notes: [
            "Ending next to any unit breaks the challenge. That includes allies and enemies.",
        ],
        completionTips: [
            "Use ranged units, magic users, and Hunters with Sidewinder so attackers do not have to end adjacent.",
            "Blink Counter can help, but relying on enemy misses is risky when the timer is tight.",
        ],
    },
    {
        id: "negotiation-teamwork",
        name: "Negotiation-Teamwork",
        law: "Using MP",
        rank: 15,
        location: "The Bisga Greenlands",
        days: 20,
        price: "10 CP",
        requiredTalents: "Negotiation 10, Teamwork 10",
        lawRequirement: "Must obey",
        challenge: "Defeat Tonberries without using MP. Ranged attacks and one- or two-hit kills help avoid Tonberry punishment.",
        titles: [
            { title: "Speakers", talents: "Adaptability -3, Aptitude -4, Negotiation +7, Teamwork +5", privilege: "Bonus AP 1", discount: "-2%", objective: "Defeat 2 Tonberries in 4 rounds." },
            { title: "Lectors", talents: "Adaptability -4, Aptitude -6, Negotiation +13, Teamwork +11", privilege: "Bonus AP 2", discount: "-4%", objective: "Defeat 3 Tonberries in 4 rounds." },
            { title: "Advocates", talents: "Adaptability -5, Aptitude -8, Negotiation +19, Teamwork +17", privilege: "Bonus AP 3", discount: "-6%", objective: "Defeat 2 Tonberries in 3 rounds." },
            { title: "Champions", talents: "Adaptability -6, Aptitude -10, Negotiation +25, Teamwork +23", privilege: "Debuff Resistance 1-4 path", discount: "-8%", objective: "Defeat 3 Tonberries in 3 rounds." },
            { title: "Master Judicers", talents: "Adaptability -7, Aptitude -12, Negotiation +31, Teamwork +29", privilege: "Always Counter", discount: "-10%", objective: "Defeat 2 Tonberries in 2 rounds." },
        ],
        notes: [
        ],
        completionTips: [
            "Focus fire from range, then send fast melee units in only when they can finish the kill.",
            "Avoid leaving Tonberries at critical HP; kill cleanly once you commit.",
        ],
    },
    {
        id: "teamwork-i",
        name: "Teamwork I",
        law: "Not Using MP",
        rank: 10,
        location: "Camoa",
        days: 20,
        price: "10 CP",
        requiredTalents: "Teamwork 1",
        lawRequirement: "Must obey",
        challenge: "Defeat Mimics. They are weak to every element, and the law expects MP use, so elemental magic is the intended clean answer.",
        titles: [
            { title: "Acquaintances", talents: "Adaptability -3, Teamwork +4", privilege: "Empowered Viera", discount: "None", objective: "Defeat 2 Mimics in 3 rounds." },
            { title: "Associates", talents: "Adaptability -4, Teamwork +7", privilege: "None", discount: "None", objective: "Defeat 3 Mimics in 3 rounds." },
            { title: "Relations", talents: "Adaptability -5, Teamwork +10", privilege: "Speed 2", discount: "None", objective: "Defeat 4 Mimics in 3 rounds." },
            { title: "Confidantes", talents: "Adaptability -6, Teamwork +13", privilege: "None", discount: "None", objective: "Defeat 5 Mimics in 4 rounds." },
            { title: "Old Friends", talents: "Adaptability -7, Teamwork +16", privilege: "Speed 3", discount: "None", objective: "Defeat 6 Mimics in 3 rounds." },
        ],
        notes: [
            "Speed 2 and Speed 3 come from this line.",
            "This trial is the opposite of Negotiation-Teamwork: here you need MP use for abilities.",
            "Mimics are weak to all eight elements, so they are excellent magic targets.",
        ],
        completionTips: [
        ],
    },
    {
        id: "teamwork-ii",
        name: "Teamwork II",
        law: "Smash Gauge >= 60%",
        rank: 20,
        location: "Moorabella",
        days: 20,
        price: "10 CP",
        requiredTalents: "Teamwork 20",
        lawRequirement: "Must obey",
        challenge: "Defeat Chocobos before your Smash Gauge reaches 60%. The objective is fast damage with as few waste actions as possible.",
        titles: [
            { title: "Comrades", talents: "Adaptability -8, Teamwork +19", privilege: "Empowered Gria", discount: "-2%", objective: "Defeat 2 Chocobos in 3 rounds." },
            { title: "Cohorts", talents: "Adaptability -9, Teamwork +22", privilege: "None", discount: "-4%", objective: "Defeat 3 Chocobos in 3 rounds." },
            { title: "Boon Companions", talents: "Adaptability -10, Teamwork +25", privilege: "Speed 4", discount: "-6%", objective: "Defeat 4 Chocobos in 3 rounds." },
            { title: "Countrymen", talents: "Adaptability -11, Teamwork +28", privilege: "None", discount: "-8%", objective: "Defeat 5 Chocobos in 4 rounds." },
            { title: "Master Allies", talents: "Adaptability -12, Teamwork +31", privilege: "Speed 5", discount: "-10%", objective: "Defeat 6 Chocobos in 3 rounds." },
        ],
        notes: [
            "The enemies are yellow Chocobos with Regenerate; chip damage can be erased if you take too long.",
            "This can double as a Chocobo Knight capture opportunity if you mount an HP-critical Chocobo.",
        ],
        completionTips: [
            "Use Water or monster-killer tools such as Sidewinder to punch through Regenerate.",
        ],
    },
    {
        id: "teamwork-aptitude",
        name: "Teamwork-Aptitude",
        law: "Ranged Weapons",
        rank: 15,
        location: "The Aldanna Range",
        days: 20,
        price: "10 CP",
        requiredTalents: "Teamwork 10, Aptitude 10",
        lawRequirement: "Can break if needed",
        challenge: "Examine the teleporting magick urn the required number of times while Ahrimans guard the field. Killing Ahrimans is optional.",
        titles: [
            { title: "Hands of Steel", talents: "Adaptability -4, Aptitude +5, Negotiation -3, Teamwork +7", privilege: "Bonus EXP 1", discount: "None", objective: "Examine the urn 4 times in 4 rounds with 4 Ahrimans present." },
            { title: "Hands of Silver", talents: "Adaptability -6, Aptitude +11, Negotiation -4, Teamwork +13", privilege: "Debuff Resistance 2", discount: "None", objective: "Examine the urn 5 times in 4 rounds with 4 Ahrimans present." },
            { title: "Hands of Gold", talents: "Adaptability -8, Aptitude +17, Negotiation -5, Teamwork +19", privilege: "Bonus EXP 2", discount: "-1%", objective: "Examine the urn 6 times in 4 rounds with 5 Ahrimans present." },
            { title: "Hands of Divinity", talents: "Adaptability -10, Aptitude +23, Negotiation -6, Teamwork +25", privilege: "Bonus EXP 3", discount: "-3%", objective: "Examine the urn 7 times in 3 rounds with 5 Ahrimans present." },
            { title: "Master Hands", talents: "Adaptability -12, Aptitude +29, Negotiation -7, Teamwork +31", privilege: "MP Efficiency", discount: "-5%", objective: "Examine the urn 8 times in 3 rounds with 5 Ahrimans present." },
        ],
        notes: [
            "The urn teleports after every examine action.",
            "Ahrimans can Confuse units and use Roulette, so random KOs can wreck a good route.",
            "Master Hands is the MP-cost reward, also labeled MP Efficiency or MP Preservation in different in-game data sets.",
        ],
        completionTips: [
            "Bring one or two White Mages or other reliable Raise users in case Roulette picks off a runner.",
            "Spread units across likely urn routes, then have idle units Wait so their next turns come faster.",
            "Chase the urn, not the Ahrimans; kill or disable enemies only when they block movement or threaten a wipe.",
            "Expect reset-worthy RNG on Hands of Divinity and Master Hands because urn relocation can be cruel.",
        ],
    },
];

const CLAN_TRIAL_CONTEXT: Readonly<
    Record<string, Pick<ClanTrial, "members" | "unlock">>
> = {
    "adaptability-i": {
        members: 6,
        unlock: "Complete The Yellow Wings.",
    },
    "adaptability-ii": {
        members: 6,
        unlock: "Complete Grounded!, then travel to Moorabella by airship.",
    },
    "adaptability-negotiation": {
        members: 6,
        unlock: "Complete Now That's a Fire!.",
    },
    "aptitude-i": {
        members: 3,
        unlock: "Complete The Yellow Wings.",
    },
    "aptitude-ii": {
        members: 4,
        unlock: "Complete Grounded!, then travel to Moorabella by airship.",
    },
    "aptitude-adaptability": {
        members: 6,
        unlock: "Complete Now That's a Fire!.",
    },
    "general-training-i": {
        members: 6,
        unlock: "Complete You Say Tomato.",
    },
    "general-training-ii": {
        members: 6,
        unlock: "Complete Now That's a Fire! and participate in the introductory auction (winning is not required).",
    },
    "negotiation-i": {
        members: 6,
        unlock: "Complete The Yellow Wings.",
    },
    "negotiation-ii": {
        members: 6,
        unlock: "Complete Grounded!, then travel to Moorabella by airship.",
    },
    "negotiation-teamwork": {
        members: 6,
        unlock: "Complete Now That's a Fire!.",
    },
    "teamwork-i": {
        members: 6,
        unlock: "Complete The Yellow Wings.",
    },
    "teamwork-ii": {
        members: 6,
        unlock: "Complete Grounded!, then travel to Moorabella by airship.",
    },
    "teamwork-aptitude": {
        members: 6,
        unlock: "Complete Now That's a Fire!.",
    },
};

const CLAN_RANK_LADDERS = {
    singleI: [6, 12, 18, 24, 30],
    singleII: [36, 42, 48, 54, 60],
    mixed: [12, 24, 36, 48, 60],
    generalI: [10, 20, 30, 40, 50],
    generalII: [60, 70, 80, 90, 100],
} as const;

const SINGLE_I_TRIALS = new Set([
    "adaptability-i",
    "aptitude-i",
    "negotiation-i",
    "teamwork-i",
]);
const SINGLE_II_TRIALS = new Set([
    "adaptability-ii",
    "aptitude-ii",
    "negotiation-ii",
    "teamwork-ii",
]);
const MIXED_TRIALS = new Set([
    "adaptability-negotiation",
    "aptitude-adaptability",
    "negotiation-teamwork",
    "teamwork-aptitude",
]);

export function getClanRankForTrialTitle(
    trialId: string,
    titleIndex: number,
): number {
    const ladder = SINGLE_I_TRIALS.has(trialId)
        ? CLAN_RANK_LADDERS.singleI
        : SINGLE_II_TRIALS.has(trialId)
          ? CLAN_RANK_LADDERS.singleII
          : MIXED_TRIALS.has(trialId)
            ? CLAN_RANK_LADDERS.mixed
            : trialId === "general-training-i"
              ? CLAN_RANK_LADDERS.generalI
              : trialId === "general-training-ii"
                ? CLAN_RANK_LADDERS.generalII
                : null;

    const clanRank = ladder?.[titleIndex];
    if (clanRank == null) {
        throw new Error(`Missing Clan Rank for ${trialId} title ${titleIndex + 1}.`);
    }
    return clanRank;
}

export const CLAN_TRIALS: ClanTrial[] = CLAN_TRIAL_BASES.map((trial) => {
    const context = CLAN_TRIAL_CONTEXT[trial.id];
    if (!context) {
        throw new Error(`Missing Clan Trial context for ${trial.id}.`);
    }

    return { ...trial, ...context };
});

export const CLAN_PRIVILEGE_ROADMAP: ClanPrivilegeRoadmapItem[] = [
    {
        id: "bonus-ap-1",
        privilege: "Bonus AP 1",
        effect: "Adds 20 AP after a quest.",
        trial: "Negotiation-Teamwork",
        title: "Speakers",
        objective: "Kill 2 Tonberries within 4 rounds without using MP.",
    },
    {
        id: "bonus-ap-2",
        privilege: "Bonus AP 2",
        effect: "Adds 40 AP after a quest.",
        trial: "Negotiation-Teamwork",
        title: "Lectors",
        objective: "Kill 3 Tonberries within 4 rounds without using MP.",
    },
    {
        id: "bonus-ap-3",
        privilege: "Bonus AP 3",
        effect: "Adds 60 AP after a quest.",
        trial: "Negotiation-Teamwork",
        title: "Advocates",
        objective: "Kill 2 Tonberries within 3 rounds without using MP.",
    },
    {
        id: "bonus-cp",
        privilege: "Bonus CP 1-3",
        effect: "Raises Clan Points earned from quests by about 10%, 20%, or 30%.",
        trial: "General Training I",
        title: "Trainees / Professionals / Veterans",
        objective: "Defeat enemy groups; higher titles add round limits.",
    },
    {
        id: "move",
        privilege: "Move +1/+2",
        effect: "Raises party movement during judge-led battles.",
        trial: "General Training II",
        title: "Adepts / Master Adventurers",
        objective: "Defeat enemies under round limits with reinforcements.",
    },
    {
        id: "speed",
        privilege: "Speed 2-5",
        effect: "Improves turn order by raising speed.",
        trial: "Teamwork I / II",
        title: "Relations / Old Friends / Boon Companions / Master Allies",
        objective: "Defeat mimics or chocobos quickly while respecting MP or Smash Gauge rules.",
    },
    {
        id: "power",
        privilege: "Power 2-5",
        effect: "Improves damage dealt and reduces damage taken.",
        trial: "Aptitude I / II",
        title: "Machinists / Dab Hands / Wrights / Master Artificers",
        objective: "Find the winning barrel under time pressure.",
    },
    {
        id: "agility",
        privilege: "Agility 2-5",
        effect: "Improves hit and evasion rates.",
        trial: "Adaptability I / II",
        title: "Surveyors / Mimics / Trailblazers / Master Improvisers",
        objective: "Use Experiment commands to defeat Red Marshmallows, Ice Flans, and Yellow Jellies under tight limits.",
    },
    {
        id: "mp-efficiency",
        privilege: "MP Efficiency",
        effect: "Halves MP costs.",
        trial: "Teamwork-Aptitude",
        title: "Master Hands",
        objective: "Examine the urn 8 times within 3 rounds while enemies interfere.",
    },
    {
        id: "mp-channeling",
        privilege: "MP Channeling",
        effect: "Raises MP regeneration to 20 per turn.",
        trial: "Aptitude-Adaptability",
        title: "Master Explorers",
        objective: "Gather 5 shining lights within 3 rounds while facing 5 enemies.",
    },
    {
        id: "safe-keeping",
        privilege: "Safe Keeping",
        effect: "Prevents items from being stolen or destroyed.",
        trial: "Negotiation II",
        title: "Mediators",
        objective: "Kill 2 Deadly Nightshades while upholding the grouping law.",
    },
    {
        id: "non-elemental",
        privilege: "Non-Elemental Attacks",
        effect: "Makes attacks non-elemental.",
        trial: "Adaptability-Negotiation",
        title: "Master Intercessors",
        objective: "Survive 3 rounds against 3 Cockatrices while obeying the law against harming weaker targets.",
    },
    {
        id: "debuff-resistance",
        privilege: "Debuff Resistance 1-5",
        effect: "Adds status immunities, with higher tiers covering more dangerous statuses.",
        trial: "Mixed families",
        title: "Travelers / Hands of Silver / Outriders / Champions / Legends",
        objective: "Earned across light, urn, survival, Tonberry, and General Training titles.",
    },
    {
        id: "race-empower",
        privilege: "Empowered races",
        effect: "Boosts a specific race's combat stats.",
        trial: "Single-talent families",
        title: "Scouts / Grease Monkeys / Novices / Hagglers / Craftsmen / Acquaintances / Comrades",
        objective: "Earned from Hume, Viera, Bangaa, Nu Mou, Moogle, Seeq, and Gria reward titles.",
    },
    {
        id: "bonus-exp-gil",
        privilege: "Bonus EXP / Bonus Gil",
        effect: "Raises battle EXP or gil rewards by 10%, 20%, or 30%, depending on the privilege level.",
        trial: "Teamwork-Aptitude / Adaptability-Negotiation",
        title: "Hands of Steel / Gold / Divinity; Followers / Compromisers / Catalysts",
        objective: "Urn examination for EXP; survival while obeying law for gil.",
    },
    {
        id: "always-counter",
        privilege: "Always Counter",
        effect: "Units without another reaction ability counter enemy attacks.",
        trial: "Negotiation-Teamwork",
        title: "Master Judicers",
        objective: "Kill 2 Tonberries within 2 rounds while avoiding MP use.",
    },
    {
        id: "libra",
        privilege: "Libra",
        effect: "Reveals traps on the battlefield.",
        trial: "Adaptability II",
        title: "Contrivers",
        objective: "Drive away 1 enemy within 4 rounds.",
    },
];
