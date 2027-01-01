// src/data/meta/systemsPanels.ts
import type { MetaPanel } from "../../types/ffta2";

export const SYSTEMS_PANELS: MetaPanel[] = [
    {
        id: "clan-privileges-ranks",
        title: "Clan Privileges, Titles & Rank",
        subtitle: "How trial rewards actually stack.",
        tone: "cyan",
        paragraphs: [
            "Clan privileges are battle bonuses you choose before judge-led fights. They keep working only while the Judge remains in the battle; breaking the law turns off the privilege, removes revival support, and costs the law bonus for that fight.",
            "Trials are the main source of new privileges and privilege upgrades, but the title row matters. Clearing a higher row does not grant every lower row beneath it. If you want every privilege tied to a trial family, you must earn those rows or repeat the upgrade rows until the privilege has advanced step by step.",
            "Your active clan title comes from your most recently completed trial row, and only that active title's shop and pub fee discount applies — title discounts never stack. Earning a smaller-discount title after a larger one replaces the active discount, so finish a round of trials on the highest-discount title you can reliably clear. Applied talent changes, unlocked privileges, and your highest reached Clan Rank remain permanent."
        ],
        bullets: [
            "Only the currently active Clan Title's shop and pub fee discount applies; discounts never stack across titles.",
            "Only one clan privilege can be active at a time in battle.",
            "Only the highest version of a privilege applies; you do not run Power 1, Power 2, and Power 3 at the same time.",
            "Different trial families place rewards differently: single-talent trials often have empty rows, while hybrid trials can offer meaningful privileges across every difficulty.",
            "A row printed with a higher numbered privilege should be read as an upgrade checkpoint, not a promise that one high clear finishes the whole ladder."
        ]
    },
    {
        id: "auctions-control",
        title: "Auctions & Area Control",
        subtitle: "What auctions are for and why CP matters.",
        tone: "orange",
        paragraphs: [
            "Auctions are how your clan controls regions. They unlock after the story reaches the auction system, then expand as later travel opens. Winning control is not just cosmetic: controlled areas can spawn rival clan fights, reduce shop and pub costs, improve sell value, and trigger citizen rewards.",
            "Auction season happens once per year in each major locale. Registering costs Clan Points, then bidding uses auction coins. Ties are dangerous because a defending clan wins tied bids automatically, so watch rival coin totals instead of throwing high-value coins away early.",
            "Once you win 1st place 5 times to unlock the Region Master title, sweeping every area in a city during a post-intro auction makes your clan Champions for Life and grants permanent control of that region. Starting the next year, future auctions there switch from area control to Treasure/Artifact Auctions."
        ],
        bullets: [
            "Auctions open after Now That's a Fire! and completing the introductory auction step.",
            "Your first auction is free. After that, entry costs 20 Clan Points (CP). To bid, use 1-, 2-, 3-, and 5-coin auction tokens instead of Gil.",
            "Winning territory can lead to rival clan battles, which are valuable for gil and Clan Points but can be rough if attempted too early.",
            "Auction records can add starting coins, unlock the Token Emporium, award CP, and unlock the Region Master title (5× 1st place), which enables sweeping a city's territories as Champions for Life."
        ]
    },
    {
        id: "auction-prizes-records",
        title: "Auction House Grand Prizes & 11 Auction Records",
        subtitle: "Regional artifact pools and permanent milestone rewards.",
        tone: "amber",
        paragraphs: [
            "Jylland is the region spanning two continents — Loar (Camoa, Graszton, Moorabella) and western Ordalia (Fluorgis, Goug). Winning 1st place 5 times unlocks the Region Master title, which enables sweeping every territory in a city during a post-intro auction to hold them as Champions for Life and open Treasure/Artifact Auctions the next year. Winning every lot in an artifact auction yields one of that city's eight Grand Prizes; saving before auction season opens lets you reload until the prize pool rolls the item you want.",
            "Across all five Auction Houses, eleven Auction Records permanently improve your bidding power or award rare bonuses such as a Ribbon, the Token Emporium (spend CP before bidding for extra tokens: 1-Coin for 5 CP, 2-Coin for 10 CP, 3-Coin for 20 CP, and 5-Coin for 70 CP), and the Region Master title (owning a region gives 20% off shop purchases, 20% more Gil when selling, and half-price pub fees)."
        ],
        bullets: [
            "Camoa Grand Prizes (Camoa, Targ Wood, Baptiste Hill): Black Hat, Ever Robe, Gleisburst, Judicer's Coat, Mjolnir, Ribbon, Veil of Wiyu, Zeus Mace.",
            "Graszton Grand Prizes (Graszton, Bisga Greenlands, Aldanna Range, Zedlei Forest): Genji Armor, Genji Gloves, Genji Helm, Genji Shield, Ninja Tabi, Ragetsu-denbu, Scarab Charm, Tome of Ending.",
            "Moorabella Grand Prizes (Moorabella, Galerria Deep, Rupie Mountains, Ruins of Delgantua): Diabolique, Estrella, Gaius Caligae, Red Robe, Sage's Robe, Seventh Heaven, Soulsaber, The Fallen Angel.",
            "Fluorgis Grand Prizes (Fluorgis, Tramdine Fens, Sant D'alsa Bluff, Nazan Mines): Galmia Frock, Galmia Shoes, Golden Skullcap, Kotetsu, Lordly Robe, Shield of the Four, Staff of the Magi, Tournesol.",
            "Goug Grand Prizes (Goug, Aisenfield, Kthili Sands, Neslowe Passage): Angel Ring, Bomb Arm, Dragon Whisker, Ensanguined Shield, Joker, Malbow, Rocket Punch, Tonberrian.",
            "11 Auction Records: Hold Region Master & sweep all areas in a city → Champions for Life (Treasure/Artifact Auctions next year); Played (20 lots) → Token Emporium opens; Bonuses (20 earned) → Ribbon; 1st Place (5) → Region Master title (enables Champions for Life); 2nd Place (5) → Ether; 3rd Place (5) → 10,000 Gil; 1-/2-/3-/5-Coin Tokens (10 played each) → +1 starting token of that denomination; Passes (20) → 200 CP."
        ]
    },
    {
        id: "dispatch-deep-dive",
        title: "Dispatch Missions",
        subtitle: "Why some units succeed and others fail.",
        tone: "indigo",
        paragraphs: [
            "Dispatch success combines unit strength, equipment-boosted stats, quest rank, required clan talents, leader suitability, member compatibility, MVP or leader value, and whether the job matches a recommended role.",
            "The practical takeaway is simpler than the math: send strong, well-equipped units; make the best-fitting unit the leader; respect recommended jobs; and do not ignore required clan talents. Hard mode also raises the target difficulty, so a setup that barely passes on normal can fail there.",
            "Many dispatch quests can be played manually instead. Manual play is often better early because you keep the experience and loot, and it avoids sending away a unit you still need for other missions."
        ],
        bullets: [
            "Recommended jobs help more when used as the leader, but still help as members.",
            "Non-recommended jobs are penalized; no-recommendation quests avoid that job multiplier entirely.",
            "The dispatch screen's body language is a useful quick read, but it is a display of underlying suitability, not pure luck.",
            "When a mission has steals, chests, sparkle points, or battle loot you care about, do it manually unless dispatch is truly the point."
        ]
    },
    {
        id: "recruitment-clan-mates",
        title: "Recruitment & Clan Mates",
        subtitle: "How new units are steered.",
        tone: "emerald",
        paragraphs: [
            "Recruitment is not purely random. Traveling recruits depend on the in-game month and region, so the race and job pool changes as the calendar turns. If you are hunting a specific race, check the right month first instead of wandering everywhere.",
            "Clan Mates is the directed recruitment quest in Targ Wood. It is a no-combat quest where the activation month determines the recruit's race and four answers steer the offered job. It appears after Now That's a Fire! and completion of an auction.",
            "A new recruit's level is based on the clan's average level, capped at level 30. Jobs must already be unlocked before they can be recruited, and some advanced jobs also require further story progress."
        ],
        bullets: [
            "Map recruits: month plus region controls the available race/job pool.",
            "Clan Mates: Targ Wood, 100 gil, 20 days, no combat, new clan member reward.",
            "Use Clan Mates when you need a specific roster role instead of waiting for a travel recruit.",
            "Do not dismiss trained units casually; recruitment is useful for filling gaps, not mandatory roster churn."
        ]
    },
    {
        id: "opportunity-turns",
        title: "Opportunity Turns",
        subtitle: "Random bonuses that depend on positioning.",
        tone: "yellow",
        paragraphs: [
            "Opportunity turns are occasional special actions or buffs. Luck privileges can raise the chance of seeing them, but they are still unreliable enough that you should treat them as bonuses rather than a plan.",
            "An Opportunity Command is random rather than triggered by the Smash Gauge. When one appears, the command depends on adjacent units: allies create buffs, while adjacent enemies create melee attack commands. You can move before using it to change the arrangement, but the opportunity does not carry over to the next turn.",
            "Positioning matters because the exact command depends on how many allies or enemies are next to the acting unit. An adjacent enemy takes priority over allies, while an even split of two enemies and two allies produces no command. Several missions also ban Opportunity Commands, so check the law before counting on one."
        ],
        bullets: [
            "No adjacent units: self Protect and Shell.",
            "Adjacent allies: buffs scale from Attack/Resilience through Hastega, Astra, and Curaga.",
            "Adjacent enemies: attack commands scale from two hits on one enemy to attacks against several adjacent enemies.",
            "Do not build strategy around opportunity turns; build strategy so they are a welcome extra."
        ]
    },
    {
        id: "scions-and-smash",
        title: "Scions & Smash Gauge",
        subtitle: "Powerful summons with strict timing.",
        tone: "purple",
        paragraphs: [
            "Scions are large summon effects tied to the Smash Gauge and specific accessories. The Smash Gauge fills with successful actions and turns orange (summonable) at roughly one-third full (~3 actions, or faster with Smash Gauge Bonus privileges); saving more gauge strengthens the effect.",
            "Scion abilities are not mastered through AP and are not permanently learned. If the unit removes the accessory, that Scion command is no longer available.",
            "Several missions and laws forbid summoning Scions, and gauge timing can be awkward, so use them as a powerful option rather than your only hard-fight plan. Smash Gauge Bonus privileges help if you want to build around them."
        ],
        bullets: [
            "Accessory equipped: required for the specific Scion command.",
            "Smash Gauge orange (~1/3 full, ~3 successful actions, or faster with Smash Gauge Bonus privileges): required before the summon can be used; saving more gauge strengthens its effect.",
            "Once per battle: a Scion cannot be summoned a second time in the same fight.",
            "No AP mastery: Scion commands come from the accessory, not permanent learning.",
            "When a mission law bans Scions, plan a normal damage route instead of treating the summon as backup."
        ]
    },
    {
        id: "chocobos",
        title: "Chocobos & Chocobo Knights",
        subtitle: "Where mounts come from.",
        tone: "lime",
        paragraphs: [
            "Chocobos matter because Chocobo Knights need mounts to be more than a novelty. Chocobo colors appear in region-specific random encounters, so finding one means checking the right map and waiting for encounters to spawn.",
            "A random encounter remains for 10 days if ignored and reappears 50 days from its initial appearance. If defeated, that location's encounter respawns 120 days after completion. Other events on the same tile can take priority and temporarily hide the encounter.",
            "For practical routing, treat chocobo hunting as a side project once the relevant class and regions are available. Do not stall main progression for it unless you specifically want a Chocobo Knight plan."
        ],
        bullets: [
            "Targ Wood: Yellow; Kthili Sands: Red; Galerria Deep: Black.",
            "Zedlei Forest: Green; Aldanna Range: Brown; Rupie Mountains: White.",
            "Goug can produce a random chocobo color.",
            "Random encounters follow location-specific timing, so clearing one starts that location's longer defeated-encounter respawn cycle."
        ]
    },
    {
        id: "abilities-jobs-races",
        title: "Abilities, Jobs & Race Locks",
        subtitle: "Why gear, AP, and race matter.",
        tone: "blue",
        paragraphs: [
            "FFTA2's ability system is equipment-driven. A unit can use abilities from its current gear, but those abilities disappear when the gear comes off unless the unit has earned enough AP to master them.",
            "Mastering an ability is not the last step. Secondary, reaction, and passive abilities still have to be equipped in the unit setup before they affect battle, and movement boosts come from special shoes or boots rather than a normal learned movement slot.",
            "Jobs are race-locked, and many advanced jobs require mastered action abilities in prerequisite jobs. A few jobs also require quest progress, so a missing job can mean either not enough mastered abilities or a job-unlock quest that has not been cleared yet."
        ],
        bullets: [
            "Keep ability-teaching gear equipped until the AP cost is mastered.",
            "After mastery, set the learned ability in the correct action, reaction, or passive slot.",
            "Use the race/job overview to confirm whether the unit's race can ever access the job you want.",
            "If a job still does not appear, check both ability prerequisites and quest unlocks."
        ]
    },
    {
        id: "advanced-mechanics",
        title: "Advanced Mechanics & Late-Game Prep",
        subtitle: "What to keep in mind once basic fights stop scaring you.",
        tone: "neutral",
        paragraphs: [
            "Once you’re deep into the story, fights stop being about raw levels and start being about how well your jobs and abilities mesh. Speed and turn order, reaction abilities, and positioning all matter a lot more when enemies can one-round squishier units.",
            "The core of FFTA2’s late-game power comes from stacking strong passives and reactions on jobs that can actually use them. Things like counter-style abilities, MP-efficient skills, and ways to ignore terrain or height let you control engagements instead of just trading hits.",
            "Gradually upgrade from simple early-game builds into more synergistic teams: units that act often, hit hard without draining all their MP, and can survive being focused for a turn or two while your healer recovers the line."
        ]
    },
    {
        id: "quest-chains",
        title: "Notable Quest Chains & Side Missions",
        subtitle: "Which optional lines are worth tracking.",
        tone: "emerald",
        paragraphs: [
            "Not every side mission is created equal. Some exist mostly for flavor or minor rewards, while others unlock powerful jobs, repeatable loot, or entire new segments of the game. Prioritize chains that expand what your clan can do or open new strategies.",
            "Examples include story-adjacent arcs that introduce important characters, mission lines that lead to rare weapons or accessories, and chains that deepen the Heritor, sky pirate, or clan storyline payoffs. When these show up, the notes will make it clear why they are worth your time.",
            "You do not need to juggle a spreadsheet of quest names. A highlighted chain is worth attention because finishing it now can make the upcoming story smoother or save tedious cleanup later."
        ]
    },
    {
        id: "brightmoon-tor",
        title: "Brightmoon Tor (All 3 Towers)",
        subtitle: "Endgame endurance towers, one-time Tears, and repeatable Moon Maidens.",
        tone: "indigo",
        paragraphs: [
            "Brightmoon Tor is a three-tower endurance dungeon unlocked by clearing its prerequisite quests and reading the corresponding pub Rumors in order: 'The Mysterious Tower', 'The Mysterious Tower, Part 2', and 'The Mysterious Tower, Part 3'. Every floor across all three Ascents shares the same unchanging Law: No Summoning Scions. HP and MP carry over between floors unless a unit levels up, and units with Invisible cannot activate exit crystals.",
            "Each tower hides one unique, one-time Tear accessory behind a gap that requires a Gria or a unit equipped with Faerie Shoes. If you miss a Tear, you can re-enter the tower to claim it; after clearing a tower once, a Floor 2 shortcut crystal lets repeat runs warp straight to that tower's Watch."
        ],
        bullets: [
            "Tower 1 — Graszton (Melby Point): Unlocks after The Star Seal (A1-15), The Moon Seal (A2-03), Bonga Bugle - Silversun (E1-02), The Sun Seal (A2-02), and reading the Rumor 'The Mysterious Tower' (re-enter Graszton if not visible). Bring a Thief with Steal Accessory (Jambiya) to steal Orb of Minwu from Blackwinds on Floors 1–3! Take Floor 2's right crystal, clear Floor 3, and send a Gria or Faerie Shoes unit across the gap to inspect the urn for the Crimson Tear (+20 Attack).",
            "Tower 2 — Aisenfield (Gaol's March): Unlocks after clearing Tower 1, completing Seeking the Stone (D4-06), and reading the Rumor 'The Mysterious Tower, Part 2' (Lv. 59–60 climb; Watch holds four Lv. 99 Evil Eyes and Lv. 99 Orthros). Take the post-clear crystal on Floor 1, clear Floor 3 to reveal the gap-isolated crystal, and send your Gria/Faerie Shoes unit through it last to reach the Floor 4 urn containing the Snowy Tear (+20 Magick).",
            "Tower 3 — Zellea, the Forbidden Land (Footfalls of Despair): Unlocks postgame (Game Complete) after clearing Tower 2 and reading the Rumor 'The Mysterious Tower, Part 3' (Lv. 69–76 climb; back-to-back Lv. 99 Third Watch and Final Watch with Cerayn). Use Floor 1's post-clear crystal and Floor 3's gap-isolated crystal (last unit) to reach the Floor 5 Azure Tear (+20 Evasion, +10 Speed).",
            "Repeatable Moon Maiden & Blackwind Orb of Minwu steals: Clearing Tower 3's Final Watch awards a repeatable Moon Maiden (+5 to Attack, Defense, Magick, Resistance, Evasion, and Speed) with no limit on copies. Inside Brightmoon Tor, Blackwind Cockatrices carry Orb of Minwu, making them a repeatable farming source via Thief's Steal Accessory."
        ]
    },
    {
        id: "difficulty-and-loot-rules",
        title: "Normal vs. Hard Mode & Battle Loot Rules",
        subtitle: "Difficulty scaling, Loot Lv. 1–4 steals, Law Bonuses, and missable cutoffs.",
        tone: "red",
        paragraphs: [
            "FFTA2 lets you select Normal or Hard Mode when starting a new save (it cannot be changed mid-playthrough). Hard Mode raises enemy combat threat and increases Dispatch mission difficulty thresholds, so borderline dispatch setups that pass on Normal can fail on Hard. Quest unlocks, Bazaar recipes, Auction pools, and unique item availability do not change between modes.",
            "In battle, enemies carry four rank-tiered Loot pools (matching Thief's Loot Lv. 1–4 skills), four consumable item slots, and Gil purses. Battle drops and hidden sparkle-tile pickups are chosen at random from that fight's loot pool, while obeying the active Law guarantees extra Law Bonus items after the battle."
        ],
        bullets: [
            "Hunter's Hunting passive grants an extra loot drop on a killing blow — huge for farming rare Bazaar ingredients.",
            "Thief's Steal Accessory farms repeatable Orbs of Minwu from Brightmoon Tor Blackwinds (starting on Tower 1 Floors 1–3), whereas Ribbons are indestructible and unstealable; in ME-23, defeating or mounting named Lv. 99 Redhawk awards Armlet of Whispers on clear.",
            "Breaking the Law forfeits the mission's Law Bonus items, disables your active Clan Privilege, and removes Judge revival.",
            "Unique & missable loot: Strawood (1 per save from D4-01 Making Music) and Flutegrass (permanently missable — visit Sant D'alsa Bluff for ME-08 inside Making Music before turning in Strawood in Fluorgis or crafting Hurdy's Request)."
        ]
    },
    {
        id: "postgame",
        title: "Postgame & Cleanup Route",
        subtitle: "A structure for exploring the endgame without burning out.",
        tone: "blue",
        paragraphs: [
            "After the final story missions, FFTA2 opens up into a long tail of high-rank marks, leftover quests, and optimization projects. The danger is not that the content is impossible, but that it can feel directionless if you just accept missions at random.",
            "A good postgame loop alternates between: clearing remaining story-adjacent chains, tackling tougher marks to scoop up top-tier loot, and experimenting with late-game job combinations that you didn’t have the space to try during the main arcs.",
            "Use the mission lists and notes to build small goal sets: finish a specific chain, unlock a certain class, or grab gear that pushes a favorite build to its final form. Treat postgame as a series of short, focused projects instead of one giant checklist."
        ],
        bullets: [
            "The Final Quest (After All 300 Quests): Read \"An Invitation to Combat\" at any pub and visit Sant D’alsa Bluff during Blackfrost for five consecutive Lv. 99 clan bouts (Cinquleur, Florgiston, Carnivale, Thrill Hunters, and Ultima Masters). Bring Angel Rings, Evade Magick, multiple revivers (Phoenix/Arise/Elpe), and Blue Mage's Roar — and flee in Bout 5 if you want to keep your 99 EXP per bout and stolen items, because winning rolls the credits without saving. See the Tor & Final Quest tab under Bestiary & More for the full 5-bout breakdown."
        ]
    },
    {
        id: "closing",
        title: "Final Notes & Closing Thoughts",
        subtitle: "Set your own endgame goals.",
        tone: "purple",
        paragraphs: [
            "FFTA2 is built to reward tinkering. The suggested route covers efficient trials, marks, chains, and the systems that matter most, but there is still plenty of room to customize along the way.",
            "If you followed the suggested arcs and dipped into optional content when recommended, you should now have a clan that can handle anything Ivalice throws at it: story rematches, remaining quests, and your own challenge runs.",
            "From here, feel free to bend the rules. Try jobs you skipped, chase 100% completion, or replay arcs with different clan compositions. Use the mission and systems panels as reference when you need them, and ignore them when you already know exactly how you want to break the game."
        ]
    }
];
