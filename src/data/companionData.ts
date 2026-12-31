import type { CheckedMap } from "../lib/progressSync";
import type { CheckedPickups, PlaystyleMode } from "../lib/companionStore";
import type { RecoveryStatus } from "../types/ffta2";
import { ALL_MISSIONS } from "./missions/allMissions";
import { STORY_MAIN_MISSIONS } from "./missions/storyMain";
import { GLOBAL_RETRO_ACHIEVEMENTS } from "./retroAchievements";
import { BAZAAR_RECIPES } from "./bazaarRecipes";
import { EQUIPMENT } from "./equipment/equipment";
import { CLAN_TRIALS } from "./meta/clanTrials";
import {
    NAMED_RECRUIT_ABILITY_TARGETS,
    RACE_ABILITY_TARGETS,
    namedRecruitAbilityProgressKey,
    raceAbilityProgressKey,
    uniqueAbilitiesForTarget,
} from "./abilityTracking";

export interface PlaystyleModeOption {
    id: PlaystyleMode;
    label: string;
    shortLabel: string;
    tagline: string;
}

export const PLAYSTYLE_OPTIONS: readonly PlaystyleModeOption[] = [
    {
        id: "story",
        label: "Story / Casual · Zero Missables",
        shortLabel: "Story / Casual",
        tagline:
            "Follow all 22 story missions and get a warning before either permanent cutoff.",
    },
    {
        id: "platinum",
        label: "RetroAchievements (185)",
        shortLabel: "RetroAchievements",
        tagline:
            "Follow the story and track all 185 RetroAchievements, including the 40 you can miss.",
    },
    {
        id: "100%",
        label: "True 100%",
        shortLabel: "True 100%",
        tagline:
            "Track all 347 missions, 185 achievements, 70 Clan Trial titles, 355 recipes, 404 pieces of gear, plus abilities and pickups.",
    },
];

export const PERMANENT_STORY_CUTOFF_MISSION_IDS: readonly string[] = [
    "ME-08",
    "D4-07",
];

export interface RecoveryMeta {
    status: RecoveryStatus;
    label: "Permanent — Gone Forever" | "Recoverable Later" | "First attempt recommended";
    method: string;
}

export const RECOVERY_LABELS: Readonly<Record<RecoveryStatus, RecoveryMeta["label"]>> = {
    permanent: "Permanent — Gone Forever",
    recoverable: "Recoverable Later",
};

export const MISSION_RECOVERY_META: Readonly<Record<string, RecoveryMeta>> = {
    "ME-08": {
        status: "permanent",
        label: "Permanent — Gone Forever",
        method:
            "Take Making Music (D4-01) and check Sant D'alsa Bluff for the Flutegrass fight. If it isn’t there, win at Aisenfield and go straight to the bluff. Don’t return to Hurdy in Fluorgis or make his instrument until you have Flutegrass.",
    },
    "D4-01": {
        status: "permanent",
        label: "Permanent — Gone Forever",
        method:
            "Get Flutegrass in ME-08 before turning Making Music in to Hurdy in Fluorgis (that turn-in permanently locks ME-08) or spending your sole Strawood. You can still win the other instrument later: Shining Lute from D1-07, or Brilliant Theorbo from E1-04 (rounds 1–3, or 0–2 stopwatch ticks on the turn bar, award Nirvana; wait until the 3rd stopwatch tick passes for rounds 4–5 and aim for round 4 — exact upper cutoff past round 5 is not confirmed) or ME-44 (Special Rank A backup).",
    },
    "D4-07": {
        status: "recoverable",
        label: "Recoverable Later",
        method:
            "Get Ezel’s card by clearing D4-07 before you enter The Ritual (E5-16), then obey Harming Males to earn My Judge! D4-07 stays available later, but The Ritual can’t be repeated.",
    },
    "D4-16": {
        status: "permanent",
        label: "Permanent — Gone Forever",
        method:
            "Trigger 4 magickal cannon firings (charging each set of currently lit purple points) before defeating Neukhia Pod to earn the one-shot Fire The Cannon! challenge.",
    },
    "E5-16": {
        status: "permanent",
        label: "Permanent — Gone Forever",
        method:
            "First-clear window for My Judge!: enter with Ezel's card from D4-07 AND uphold Harming Males (leave the male Time Mage and Arcanist alone).",
    },
    "EX-01": {
        status: "recoverable",
        label: "Recoverable Later",
        method:
            "Keep a save from before the Zellea finale. On your first clear, open the battlefield chest and obey Forbidden: Buffs before defeating the boss.",
    },
    "EX-02": {
        status: "recoverable",
        label: "Recoverable Later",
        method:
            "Keep a save from before the Zellea finale. Unequip Reaction Abilities and destroy both side parts before the core on your first clear.",
    },
    "A2-01": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeats yearly in Silversun — play manually (dispatching forfeits that run's Gigas Pendant, but the Cup can be repeated manually next year).",
    },
    "A2-05": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeats yearly in Ashleaf — play manually (dispatching forfeits that run's Corsage of Corruption, but the Cup repeats manually next year).",
    },
    "A2-09": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeats yearly in Mistleaf — play manually (dispatching forfeits that run's Raging Brooch, but the Cup repeats manually next year).",
    },
    "A2-13": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeats yearly in Emberleaf — play manually (dispatching forfeits that run's Pin of Order, but the Cup repeats manually next year).",
    },
    "A3-01": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeats yearly in Plumfrost — play manually (dispatching forfeits that run's Ewer of Darkness, but the Cup repeats manually next year).",
    },
    "A3-05": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeats yearly in Skyfrost — play manually (dispatching forfeits that run's Ring of the Wheel, but the Cup repeats manually next year).",
    },
    "A3-09": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeats yearly in Bloodfire — play manually (dispatching forfeits that run's Tainted Cufflink, but the Cup repeats manually next year).",
    },
    "A3-13": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeats yearly in Coppersun — play manually (dispatching forfeits that run's Gift of the Judge-Sal, but the Cup repeats manually next year).",
    },
    "B5-03": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Available through postgame; awards High Seraph's Plume (Ultima Scion).",
    },
    "B5-07": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Available through postgame; Orb of Minwu chest is also repeatable via Bazaar or Brightmoon Tor Blackwind steals.",
    },
    "D1-07": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Alternate quest source for Shining Lute if you crafted Brilliant Theorbo with Strawood.",
    },
    "E1-04": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Alternate Brilliant Theorbo source: rounds 1–3 (0–2 stopwatch ticks on the turn bar) award Nirvana; wait until the 3rd stopwatch tick passes and finish in rounds 4–5 (aim for round 4; exact upper cutoff past round 5 is not confirmed), or use ME-44 Special Rank A as a backup.",
    },
    "ME-44": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeatable Fluorgis Special Rank A can award Brilliant Theorbo.",
    },
    "ME-23": {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Repeatable postgame Goug random encounter for Lv. 99 Redhawk & Armlet of Whispers (Shemhazai).",
    },
};

export const BAZAAR_RECOVERY_META: Readonly<Record<string, RecoveryMeta>> = {
    "hurdys-request-rank-a-shining-lute": {
        status: "permanent",
        label: "Permanent — Gone Forever",
        method:
            "Flutegrass (ME-08, Sant D'alsa Bluff) is permanently missable if skipped before turning in Strawood / crafting Hurdy's Request. Shining Lute itself is also winnable via D1-07 The Rivalry of the Rupies.",
    },
    "hurdys-request-rank-b-brilliant-theorbo": {
        status: "recoverable",
        label: "Recoverable Later",
        method:
            "Uses the sole Strawood (mutually exclusive in the Bazaar with Shining Lute), but Brilliant Theorbo remains recoverable via E1-04 Bonga Bugle - Mistleaf (rounds 1–3, or 0–2 stopwatch ticks on the turn bar, award Nirvana; wait until the 3rd stopwatch tick passes for rounds 4–5 and aim for round 4 — exact upper cutoff past round 5 is not confirmed) or ME-44 Special Rank A as a backup.",
    },
};

export function getMissionRecoveryMeta(
    missionId: string,
    isMissable?: boolean,
): RecoveryMeta | null {
    if (Object.hasOwn(MISSION_RECOVERY_META, missionId)) {
        return MISSION_RECOVERY_META[missionId]!;
    }
    if (isMissable) {
        return {
            status: "permanent",
            label: "Permanent — Gone Forever",
            method: "One-time mission cutoff — complete before advancing past its unlock window.",
        };
    }
    return null;
}

export function getRetroRecoveryMeta(
    achievementId: string,
    isMissable?: boolean,
): RecoveryMeta | null {
    if (achievementId === "ra-my-judge") {
        return {
            status: "permanent",
            label: "Permanent — Gone Forever",
            method: "Enter E5-16 with Ezel's card from D4-07 AND uphold Harming Males on your first clear (E5-16 is non-repeatable).",
        };
    }
    if (achievementId === "ra-fire-the-cannon") {
        return {
            status: "permanent",
            label: "Permanent — Gone Forever",
            method: "Trigger 4 magickal cannon firings (charging each set of currently lit purple points) in D4-16 Phase 2 before defeating Neukhia Pod.",
        };
    }
    if (achievementId === "ra-the-end" || achievementId === "ra-all-or-nothing") {
        return {
            status: "permanent",
            label: "First attempt recommended",
            method: "Aim to earn the achievement on your first clear. Keep a save from before the Zellea finale so you can try again if you miss it.",
        };
    }
    if (isMissable) {
        return {
            status: "permanent",
            label: "Permanent — Gone Forever",
            method: "One-shot challenge during a non-repeatable encounter — save before entering.",
        };
    }
    return {
        status: "recoverable",
        label: "Recoverable Later",
        method: "Can be completed anytime, including postgame cleanup.",
    };
}

export function getBazaarRecoveryMeta(recipeId: string): RecoveryMeta | null {
    return Object.hasOwn(BAZAAR_RECOVERY_META, recipeId)
        ? BAZAAR_RECOVERY_META[recipeId]!
        : null;
}

/* -------------------------------------------------------------------------- */
/*  Compact Story Boss & Scion Quick-Cards                                    */
/* -------------------------------------------------------------------------- */

export interface BossQuickCard {
    missionId: string;
    bossName: string;
    roleLabel: "Story Boss" | "Scion Encounter" | "Cutoff Boss" | "Finale Boss";
    spoilerSafeName?: string;
    weakness: string;
    immuneOrAbsorb: string;
    mustStealOrLoot: string;
    strategy: string;
    killMoveAndLawWarning: string;
    recovery: RecoveryStatus;
    recoveryNote: string;
}

export const BOSS_QUICK_CARDS_BY_MISSION_ID: Readonly<
    Record<string, BossQuickCard>
> = {
    "A1-01": {
        missionId: "A1-01",
        bossName: "Klesta (Crushatrice) + 2× Cockatrice",
        roleLabel: "Story Boss",
        weakness: "Klesta: Neutral · Cockatrices: Water",
        immuneOrAbsorb: "None",
        mustStealOrLoot: "Keep the Gikhet Lead ×2 and Faren Pollen ×2 you earn here.",
        strategy: "Spread out around Klesta and focus your attacks on it. Keep Cid from getting knocked out to earn It Starts.",
        killMoveAndLawWarning: "Territorial Marking can hit several allies at once. Use swords and spells, not bows, greatbows, guns, hand-cannons, or cards.",
        recovery: "permanent",
        recoveryNote: "If Cid falls, you miss It Starts on RetroAchievements. Keep a save from before this fight.",
    },
    "A1-11": {
        missionId: "A1-11",
        bossName: "Kidd (Thief) & The Yellow Wings",
        roleLabel: "Story Boss",
        weakness: "Neutral (humanoid clan)",
        immuneOrAbsorb: "Kidd has Safeguard (gear immune to Steal/Break)",
        mustStealOrLoot: "You earn Lamia Scale ×2 and Sanative Needle ×3. Use them to make Stinger, which teaches Thunder to Red Mages.",
        strategy: "Defeat the White Monk and Black Mage before the Animist uses 100% Wool to give them Protect and Shell. Then surround Kidd.",
        killMoveAndLawWarning: "Kidd can use Steal Gil, and the Black Mage can hit several units at once. The Law forbids ice weapons and spells.",
        recovery: "permanent",
        recoveryNote: "Win without any clan member getting knocked out to earn United We Stand.",
    },
    "A1-16": {
        missionId: "A1-16",
        bossName: "Alraune + 4× Deadly Nightshade",
        roleLabel: "Story Boss",
        weakness: "Alraune: Air · Deadly Nightshade: Water",
        immuneOrAbsorb: "None",
        mustStealOrLoot: "Open the chest in the lower right. For Tomato Paste, defeat all four Deadly Nightshades before the Alraune.",
        strategy: "Send a fast unit to open the chest while Adelle helps fight the Deadly Nightshades.",
        killMoveAndLawWarning: "Bring Eye Drops and Echo Herbs for Blind and Silence (45 Gil each with the starting discount). Avoid lightning attacks.",
        recovery: "permanent",
        recoveryNote: "This fight is your only chance to open the chest and earn Tomato Paste.",
    },
    "B2-01": {
        missionId: "B2-01",
        bossName: "Ugohr (Great Tortoise)",
        roleLabel: "Story Boss",
        weakness: "Air (Cockatrices: Water)",
        immuneOrAbsorb: "Absorbs Earth · Very high physical Defense",
        mustStealOrLoot: "For Turtle Power, defeat the Wolves and Cockatrices before Ugohr. You earn Healing Water ×4 and Holy Stone ×3.",
        strategy: "Finish the Cockatrices before they get a turn from Quicken at low HP. Attack Ugohr from behind or use air magick.",
        killMoveAndLawWarning: "Ugohr may Counter melee attacks. The Law forbids restoring MP, including using Ethers.",
        recovery: "permanent",
        recoveryNote: "You miss Turtle Power if Ugohr falls before the other enemies.",
    },
    "B2-06": {
        missionId: "B2-06",
        bossName: "Gilmunto (Asp) + Thunder Drake & Yellow Jelly",
        roleLabel: "Story Boss",
        weakness: "Gilmunto: Holy · Thunder Drake: Water",
        immuneOrAbsorb: "Gilmunto: Absorbs Dark, Halves Fire/Ice/Lightning · Drake & Jelly: Absorb Lightning",
        mustStealOrLoot: "Defeat all other enemies before Gilmunto for Dragon Force. You earn Storm Stone ×5.",
        strategy: "Defeat the Worgens first, then use water, ice, or physical attacks on the Thunder Drake and Yellow Jelly. Keep Protect and Shell up as you finish Gilmunto.",
        killMoveAndLawWarning: "Gilmunto and the Thunder Drake can each hit several allies at once. The Law forbids fire weapons and spells.",
        recovery: "permanent",
        recoveryNote: "This is your only chance to earn Dragon Force. Leave Gilmunto until last.",
    },
    "B2-11": {
        missionId: "B2-11",
        bossName: "3× Bomb + 1× Red Marshmallow + 2× Floating Eye",
        roleLabel: "Story Boss",
        weakness: "Bombs & Red Marshmallow: Ice",
        immuneOrAbsorb: "Bombs & Red Marshmallow: Absorb Fire",
        mustStealOrLoot: "Win without anyone getting Poisoned for Sleeping Death. The Red Marshmallow can teach Unction (Oil), and the fight awards Platinum ×5.",
        strategy: "Spread out and finish Bombs before they reach critical HP. Use ice or water against the Red Marshmallow.",
        killMoveAndLawWarning: "Critical: Quicken can let one Bomb use Self-Destruct right away. Fire heals the Bombs and the Red Marshmallow; watch out for Oil from Unction and Poison from Gnaw. Don’t restore MP.",
        recovery: "permanent",
        recoveryNote: "This fight is your only chance to earn Sleeping Death.",
    },
    "B2-16": {
        missionId: "B2-16",
        bossName: "Lord of the Flowsand (Yowie), Antlions, and Pit Beasts",
        roleLabel: "Story Boss",
        weakness: "Air (Yowie & Antlions)",
        immuneOrAbsorb: "Yowie: Immune Earth · Antlions: Absorb Earth",
        mustStealOrLoot: "You earn Zingu Pearl ×8 for crafting White Robe, which teaches Turbo MP. Check Sandstorm’s attack restriction before the fight.",
        strategy: "Hold the starting ledge and pick off advancing Antlions with ranged attacks or a Bishop’s Aero.",
        killMoveAndLawWarning: "Draw In pulls units into the pit and drains their HP to heal the Lord. The Law forbids Nu Mou from acting.",
        recovery: "permanent",
        recoveryNote: "This fight is your only chance to earn Sandstorm.",
    },
    "C3-01": {
        missionId: "C3-01",
        bossName: "Ewen (Nightfall) + Assassin / Ninja / Sniper / Time Mage",
        roleLabel: "Story Boss",
        weakness: "Neutral",
        immuneOrAbsorb: "Judge banished at battle start (no privileges or KO revival!)",
        mustStealOrLoot: "You earn Gemsteel ×3 and Spiral Incisor ×3 for crafting Cinquedea (Loot Lv. 4) and Jambiya (Steal Accessory).",
        strategy: "Protect your healers, since you can’t revive allies. Go straight for Ewen, or stop the Assassin first if it blocks your way.",
        killMoveAndLawWarning: "Ewen fights with Dual Wield and removes buffs with Unspell. Without the Judge, Phoenix Down won’t revive allies. The listed Law forbids ice.",
        recovery: "permanent",
        recoveryNote: "Defeat Ewen before he gets a second turn to earn Equivalent Exchange.",
    },
    "C3-06": {
        missionId: "C3-06",
        bossName: "Genius Ed (Sage) + White Mage / Time Mage / Fusilier / Berserker",
        roleLabel: "Story Boss",
        weakness: "Neutral",
        immuneOrAbsorb: "None",
        mustStealOrLoot: "Obey the Law for Law Abiding Citizen. You earn Aqua Galac ×2 and Red Geeps ×2.",
        strategy: "Check levels before attacking. Take out the White Mage and Time Mage with units at or below their levels, then defeat Genius Ed.",
        killMoveAndLawWarning: "Watch for Genius Ed’s area spells and the Time Mage’s Slow. Under Harming the Weak, higher-level units can’t damage lower-level foes.",
        recovery: "permanent",
        recoveryNote: "This is your only chance to earn Law Abiding Citizen.",
    },
    "C3-11": {
        missionId: "C3-11",
        bossName: "Wraith + 2× Ghost + Zombie + 2× Floating Eye",
        roleLabel: "Story Boss",
        weakness: "Wraith, Ghost, Zombie: Holy (healing spells/items damage undead)",
        immuneOrAbsorb: "Wraith & Ghosts: Absorb Dark",
        mustStealOrLoot: "Win without using Phoenix Downs for Evil Dead. You earn Rainbow Thread ×1 and Pink Tail ×2.",
        strategy: "Finish the Wraith with a strong hit so it doesn’t survive at critical HP. Use a different command from the unit that just acted.",
        killMoveAndLawWarning: "At critical HP, the Wraith turns invisible and can summon more undead. Under Copycat, repeating the previous unit’s action breaks the Law.",
        recovery: "permanent",
        recoveryNote: "This is your only chance to earn Evil Dead.",
    },
    "C3-16": {
        missionId: "C3-16",
        bossName: "Oversoul + 2× Wraith + Zombie + Bloody Orb",
        roleLabel: "Story Boss",
        weakness: "Oversoul, Wraiths, Zombie: Holy",
        immuneOrAbsorb: "Oversoul & Wraiths: Absorb Dark",
        mustStealOrLoot: "Win without spending MP for Nightmares. You earn Crusader Tonic ×3 for making Orb of Minwu with Rainbow Thread and Low Arcana.",
        strategy: "Defeat the Bloody Orb, then use Holy, Cure, or Exorcise on the undead. For Nightmares, use items or skills that cost no MP instead.",
        killMoveAndLawWarning: "Watch for strong Dark attacks and undead getting back up. Don’t use attacks or weapons that inflict harmful status effects.",
        recovery: "permanent",
        recoveryNote: "This is your only chance to earn Nightmares.",
    },
    "D4-01": {
        missionId: "D4-01",
        bossName: "Alchemist + Ranger + 2× Headless + Protected Raptor",
        roleLabel: "Cutoff Boss",
        weakness: "Headless: Air · Alchemist/Ranger: Neutral",
        immuneOrAbsorb: "Raptor is protected by Harming Females law",
        mustStealOrLoot: "Get Flutegrass (ME-08) at Sant D'alsa Bluff before taking Strawood back to Hurdy or crafting his instrument. You only get one Strawood.",
        strategy: "Defeat the Alchemist to win. Avoid the Ranger’s traps and keep all attacks, including area attacks, away from the Gria Raptor.",
        killMoveAndLawWarning: "Mirror Items can turn healing items into damage, and the Alchemist controls the Headless. Don’t damage the Gria Raptor under Harming Females.",
        recovery: "permanent",
        recoveryNote: "Keep a save from before this fight until you have Flutegrass.",
    },
    "ME-08": {
        missionId: "ME-08",
        bossName: "Flutegrass Pack (Lilith + Banshee + 2× Sprite + 2× Dreamhare)",
        roleLabel: "Cutoff Boss",
        weakness: "Focus Banshee & Lilith first; ranged/magick against Counter Sprite",
        immuneOrAbsorb: "One Sprite carries Counter",
        mustStealOrLoot: "Win the fight for Flutegrass, used only for Shining Lute. Do it before you return to Hurdy or make his instrument.",
        strategy: "Take out the Banshee and Lilith first with spells or ranged skills. Use Esuna, Cura, or gear that blocks harmful effects: the Law bans Items.",
        killMoveAndLawWarning: "The Banshee has Petrifying Rattle (Stone) and Lv. ? Holy. Lilith uses Night and Twister, which halves HP.",
        recovery: "permanent",
        recoveryNote: "You can’t get Flutegrass if you miss this fight during Making Music.",
    },
    "D4-06": {
        missionId: "D4-06",
        bossName: "Narph (Scholar) + Paladin / Dragoon / Ranger / 2× Hunter",
        roleLabel: "Story Boss",
        weakness: "Neutral",
        immuneOrAbsorb: "Paladin Cover intercepts adjacent hits",
        mustStealOrLoot: "Rewards Einherjarium ×2 & Adamantite ×5 · Unlocks ME-07 (Hurdy returns) & Brightmoon Tor Tower 2",
        strategy: "Watch Ranger Silence Gas & Hunter Rend MP; isolate Paladin from Narph so Cover cannot soak your burst.",
        killMoveAndLawWarning: "Narph's Earth/Rime/Thunder Tomes & Gria Hunter Vitals Shot · Law bans Targeting All Units.",
        recovery: "permanent",
        recoveryNote: "For Slow & Steady, move each unit at most two tiles per turn.",
    },
    "D4-07": {
        missionId: "D4-07",
        bossName: "Nezzel the Alchemist + Time Mage / Green Mage / Black Mage",
        roleLabel: "Cutoff Boss",
        weakness: "Neutral",
        immuneOrAbsorb: "None",
        mustStealOrLoot: "Win Ezel’s card before starting The Ritual (E5-16). It keeps the Judge in the fight so you can obey Harming Males and earn My Judge!",
        strategy: "Go straight for Nezzel, the only enemy you have to defeat. Watch for Slow and Stop from the Time Mage or Sleep, Blind, and Silence from the Green Mage.",
        killMoveAndLawWarning: "Watch for Flare and Toad. Choose destinations below height 10; you can cross taller tiles without stopping on them.",
        recovery: "recoverable",
        recoveryNote: "This quest stays available later, but you won’t be able to save the Judge if you’ve already entered The Ritual.",
    },
    "D4-11": {
        missionId: "D4-11",
        bossName: "House Beltorey Squad (Gladiator / Lanista / Ranger / Bishop / Berserker)",
        roleLabel: "Story Boss",
        weakness: "Neutral",
        immuneOrAbsorb: "None",
        mustStealOrLoot: "Land at most one hit per turn for One on One. You earn Stormsoul Crystal ×2 and Gemsteel ×4.",
        strategy: "Protect Vaan and Penelo from the Gladiator and Ranger. Then defeat the Bishop to stop its healing.",
        killMoveAndLawWarning: "Thunder Assault can deal over 200 damage, and the Ranger uses Mirror Items. Move each unit exactly one tile on its turn.",
        recovery: "permanent",
        recoveryNote: "This is your only chance to earn One on One.",
    },
    "D4-16": {
        missionId: "D4-16",
        bossName: "Phase 1: Illua (Nightshade) & Ewen · Phase 2: Neukhia Pod",
        roleLabel: "Story Boss",
        weakness: "Phase 2 Plagues: Holy · Illua & Pod: Neutral",
        immuneOrAbsorb: "Illua: Status-immune, Reflex evades basic attacks · Plagues: Absorb Dark",
        mustStealOrLoot: "For Fire The Cannon!, use Charge on every lit purple spot to fire the cannon. Repeat at the new spots until it fires four times, then defeat the Pod.",
        strategy: "In the first fight, bring Reraise to prepare for losing the Judge, and use skills or spells to bypass Reflex. In the second fight, spread fast units out to reach lit spots quickly.",
        killMoveAndLawWarning: "Illua sends away the Judge as the first fight begins. Dimensional Rift cuts HP by 75%. The Judge comes back for the second fight; don’t use Opportunity Commands, but you can use Charge.",
        recovery: "permanent",
        recoveryNote: "The second fight in A Request is your only chance to earn Fire The Cannon!",
    },
    "E5-01": {
        missionId: "E5-01",
        bossName: "4× Mooglebane + Red Chocobo + Black Chocobo",
        roleLabel: "Story Boss",
        weakness: "Mooglebane: Fire (BANNED by law!) · Chocobos: Water, Holy, Lightning (Lightning BANNED!)",
        immuneOrAbsorb: "Mooglebane: Absorbs Holy",
        mustStealOrLoot: "Avoid fire, ice, and lightning for Elemental Block. You earn Orichalcum ×1 and Hurdy-gurdy ×1.",
        strategy: "Use non-elemental weapons or water, wind, or earth skills. Defeat the Red Chocobo before it casts Choco Meteor.",
        killMoveAndLawWarning: "Watch for Choco Meteor and hard hits from the four Mooglebane. The Law forbids fire, ice, and lightning.",
        recovery: "permanent",
        recoveryNote: "This is your only chance to earn Elemental Block.",
    },
    "E5-06": {
        missionId: "E5-06",
        bossName: "Adelle (Heritor) + Thunder Drake + 2× Zaghnal + 2× Pit Beast",
        roleLabel: "Story Boss",
        weakness: "Thunder Drake: Water · Pit Beasts: Air",
        immuneOrAbsorb: "Thunder Drake: Absorbs Lightning · Pit Beasts: Absorb Earth",
        mustStealOrLoot: "You earn Orichalcum ×1 and open the next quests for Adelle’s Heritor job (ME-01, then EX-03) and Frimelda (B5-07).",
        strategy: "Move Luso next to Adelle and choose Talk on three turns. A Juggler’s Smile Toss can speed this up. You can also KO Adelle to win; either way, she rejoins you.",
        killMoveAndLawWarning: "Don’t clump up near the Thunder Drake’s lightning attacks. The Law forbids ranged weapons such as bows, guns, and cards.",
        recovery: "permanent",
        recoveryNote: "This is your only chance to earn So Close, Yet So Far Away.",
    },
    "E5-11": {
        missionId: "E5-11",
        bossName: "Van (Impostor Sky Pirate) + Penelo + Bangaa Cannoneer",
        roleLabel: "Story Boss",
        weakness: "Neutral",
        immuneOrAbsorb: "Bangaa Cannoneer protected by Harming Bangaa law",
        mustStealOrLoot: "Earn Scarletite ×1 and open Penelo and Vaan’s recruitment quests (ME-02, then ME-04). Get Ezel’s card (D4-07) before starting The Ritual.",
        strategy: "Leave the Bangaa Cannoneer alone and go straight for Van. Defeat him in three hits or fewer for Imposter Domination.",
        killMoveAndLawWarning: "The Sniper can break weapons. Under Harming Bangaa, even a counterattack against the Cannoneer breaks the Law.",
        recovery: "permanent",
        recoveryNote: "This is your only chance to earn Imposter Domination.",
    },
    "E5-16": {
        missionId: "E5-16",
        bossName: "Illua (Nightshade) + Red Mage / Summoner / Male Time Mage & Arcanist",
        roleLabel: "Cutoff Boss",
        weakness: "Neutral",
        immuneOrAbsorb: "Illua: Immune to debuffs & traps · Very high Speed",
        mustStealOrLoot: "Bring Ezel’s card from D4-07 before you start The Ritual. It keeps your Judge for My Judge! You earn Prime Pelt ×1.",
        strategy: "Use accurate skills, Dual Wield, or Doublecast against Illua. Don’t damage the male Time Mage or Arcanist.",
        killMoveAndLawWarning: "Without Ezel’s card, Illua sends the Judge away before anyone acts. With the Judge present, keep obeying Harming Males until you win.",
        recovery: "permanent",
        recoveryNote: "Permanent — Gone Forever for 'My Judge!' if E5-16 starts before D4-07.",
    },
    "EX-01": {
        missionId: "EX-01",
        bossName: "Illua (Grimoire-Empowered Nightshade) + 2× Behemoth",
        spoilerSafeName: "Zellea Finale Primary Target + 2× Heavy Escorts",
        roleLabel: "Finale Boss",
        weakness: "Primary Target: Neutral · Behemoths: Ice",
        immuneOrAbsorb: "Primary Target: Status-immune, high Speed & mobility",
        mustStealOrLoot: "First-attempt challenge: open the battlefield treasure chest AND uphold Forbidden: Buffs before winning (RetroAchievements 'The End?')!",
        strategy: "Prep for BOTH EX-01 and EX-02 before entering Zellea. Use Jump 5 / flight / Faerie Shoes for the high shortcut (Ninja Tabi for Move), grab the chest, and focus direct damage on the boss.",
        killMoveAndLawWarning: "Sheol mass status swing + finite crystal spawns · Law bans Buffs (no Haste/Protect/Shell/Reraise casts!).",
        recovery: "recoverable",
        recoveryNote: "Keep a save from before the Zellea finale and aim to earn the achievement on your first clear.",
    },
    "EX-02": {
        missionId: "EX-02",
        bossName: "Neukhia (Wisp · Pod · Core — Concurrent Components)",
        spoilerSafeName: "Rift Final Entity (3 Concurrent Components)",
        roleLabel: "Finale Boss",
        weakness: "Holy & Non-elemental bypass resistances",
        immuneOrAbsorb: "Absorbs Dark · Halves Air, Earth, Fire, Ice, Lightning, Water",
        mustStealOrLoot: "First-attempt challenge: destroy BOTH auxiliary components before the central core for RetroAchievements 'All or Nothing'!",
        strategy: "Split mobile units across left/center/right stone rings for the teleporting Wisp (lifts Core protection); kill Pod first or in parallel to open right-side access; interact with Rewind-lit stones before Grand Cross.",
        killMoveAndLawWarning: "Pod's Syphonja/Telega + Core's Rewind/Grand Cross near lit stones · Law bans Reaction Abilities (UNEQUIP ALL!).",
        recovery: "recoverable",
        recoveryNote: "Keep a save from before the Zellea finale and aim to earn the achievement on your first clear.",
    },
    // Scion & Endgame Boss Quick-Cards
    "A2-01": {
        missionId: "A2-01",
        bossName: "Camoa Cup (Belias Scion Tournament)",
        roleLabel: "Scion Encounter",
        weakness: "Varies by bracket clan",
        immuneOrAbsorb: "3-round tournament (Silversun)",
        mustStealOrLoot: "PLAY MANUALLY (DO NOT DISPATCH): Awards Gigas Pendant (Belias — Fire AoE Scion)",
        strategy: "Accept in Camoa during Silversun and fight manually; dispatching forfeits that run's Scion accessory (though the Cup repeats annually if you need to win it manually later).",
        killMoveAndLawWarning: "Dispatching forfeits that run's Gigas Pendant! Check each round's law.",
        recovery: "recoverable",
        recoveryNote: "Cup returns yearly in Silversun — play manually on a run to claim Gigas Pendant.",
    },
    "A2-05": {
        missionId: "A2-05",
        bossName: "Graszton Cup (Mateus Scion Tournament)",
        roleLabel: "Scion Encounter",
        weakness: "Varies by bracket clan",
        immuneOrAbsorb: "4-unit max party (Ashleaf)",
        mustStealOrLoot: "PLAY MANUALLY: Awards Corsage of Corruption (Mateus — Ice AoE Scion)",
        strategy: "Bring a compact 4-unit core (healer + 3 burst DPS) in Graszton during Ashleaf.",
        killMoveAndLawWarning: "4-unit cap magnifies any KO; never dispatch or Corsage of Corruption is forfeited.",
        recovery: "recoverable",
        recoveryNote: "Cup repeats yearly in Ashleaf if not yet won.",
    },
    "A2-09": {
        missionId: "A2-09",
        bossName: "Moorabella Cup (Adrammelech Scion Tournament)",
        roleLabel: "Scion Encounter",
        weakness: "Varies by bracket clan",
        immuneOrAbsorb: "3-bout cup (Mistleaf)",
        mustStealOrLoot: "PLAY MANUALLY: Awards Raging Brooch (Adrammelech — Lightning AoE Scion)",
        strategy: "Build around White Mage/Bishop/Red Mage healing rather than potions across all 3 bouts.",
        killMoveAndLawWarning: "Items are forbidden across all 3 bouts! Never dispatch.",
        recovery: "recoverable",
        recoveryNote: "Cup repeats yearly in Mistleaf if not yet won.",
    },
    "A2-13": {
        missionId: "A2-13",
        bossName: "Fluorgis Cup (Hashmal Scion Solo Tournament)",
        roleLabel: "Scion Encounter",
        weakness: "Varies by rival",
        immuneOrAbsorb: "1v1 solo bracket (Emberleaf)",
        mustStealOrLoot: "PLAY MANUALLY: Awards Pin of Order (Hashmal — Earth AoE Scion); required for E5-12 Montblanc",
        strategy: "Deploy your strongest self-sustaining duelist (Paladin/Parivir/Heritor/Red Mage with Ribbon or Angel Ring).",
        killMoveAndLawWarning: "1v1 status lock (Stone/Stop/Sleep) ends the cup instantly — wear status immunity.",
        recovery: "recoverable",
        recoveryNote: "Cup repeats yearly in Emberleaf if not yet won.",
    },
    "A3-01": {
        missionId: "A3-01",
        bossName: "Goug Cup (Famfrit Scion Tournament)",
        roleLabel: "Scion Encounter",
        weakness: "Varies by bracket clan",
        immuneOrAbsorb: "Plumfrost tournament",
        mustStealOrLoot: "PLAY MANUALLY: Awards Ewer of Darkness (Famfrit — Water AoE Scion)",
        strategy: "Spread formation on every turn end using ranged/mobile units.",
        killMoveAndLawWarning: "Law forbids Grouping (ending turn adjacent to allies) — watch tight Goug corridors.",
        recovery: "recoverable",
        recoveryNote: "Cup repeats yearly in Plumfrost.",
    },
    "A3-05": {
        missionId: "A3-05",
        bossName: "Loar Cup (Chaos Scion 5-Bout Endurance)",
        roleLabel: "Scion Encounter",
        weakness: "Varies across 5 clans",
        immuneOrAbsorb: "5 consecutive bouts (Skyfrost)",
        mustStealOrLoot: "PLAY MANUALLY: Awards Ring of the Wheel (Chaos — Wind AoE Scion)",
        strategy: "Bring sustainable MP-efficient damage (Parivir/Illusionist Blood Price/Seer Magick Frenzy) + reliable Esuna.",
        killMoveAndLawWarning: "5-round endurance fatigue — never dispatch or Ring of the Wheel is forfeited.",
        recovery: "recoverable",
        recoveryNote: "Cup repeats yearly in Skyfrost.",
    },
    "A3-09": {
        missionId: "A3-09",
        bossName: "Ordalia Cup (Cúchulainn Scion 5-Bout Endurance)",
        roleLabel: "Scion Encounter",
        weakness: "Varies across 5 clans",
        immuneOrAbsorb: "5 consecutive bouts (Bloodfire)",
        mustStealOrLoot: "PLAY MANUALLY: Awards Tainted Cufflink (Cúchulainn — Poison AoE Scion)",
        strategy: "Prepare versatile elemental coverage and Ribbons/Orb of Minwu for Fluorgis's 5-round gauntlet.",
        killMoveAndLawWarning: "Late-round rival clans bring high-tier status and AoE — never dispatch.",
        recovery: "recoverable",
        recoveryNote: "Cup repeats yearly in Bloodfire.",
    },
    "A3-13": {
        missionId: "A3-13",
        bossName: "Jylland Cup (Exodus Scion 7-Bout Championship)",
        roleLabel: "Scion Encounter",
        weakness: "Varies across 7 clans",
        immuneOrAbsorb: "7 consecutive championship bouts (Coppersun)",
        mustStealOrLoot: "PLAY MANUALLY: Awards Gift of the Judge-Sal (Exodus — 999 fixed damage Scion)",
        strategy: "Bring endgame Ribbons, Ninja Tabi, Doublecast/Dual Wield, and Reraise for the longest tournament in Jylland.",
        killMoveAndLawWarning: "7-bout endurance gauntlet — verify laws before every round and never dispatch.",
        recovery: "recoverable",
        recoveryNote: "Cup repeats yearly in Coppersun.",
    },
    "B5-03": {
        missionId: "B5-03",
        bossName: "Sir Luc Sardarc (Hunted — Ultima Scion)",
        roleLabel: "Scion Encounter",
        weakness: "Neutral",
        immuneOrAbsorb: "Protect guest Frimelda",
        mustStealOrLoot: "Awards High Seraph's Plume (Ultima Scion — full-party heal + Holy nuke) & The Fallen Angel",
        strategy: "Intercept Sir Luc's frontline immediately so Frimelda stays healthy while your attackers drop Luc.",
        killMoveAndLawWarning: "Guest Frimelda KO fails the mission — heal/Reraise her early.",
        recovery: "recoverable",
        recoveryNote: "Available through postgame; required before B5-07 Frimelda recruitment.",
    },
    "A5-14": {
        missionId: "A5-14",
        bossName: "Cinquleur — The Five Kings (Lv. 99 Zeromus Scion)",
        roleLabel: "Scion Encounter",
        weakness: "Bypass Verre's Reflect & Nware's Fire/Ice/Lightning absorb with physicals/Holy/non-elemental",
        immuneOrAbsorb: "Ruuj/Verre: Ribbon · Verre: Mirror Mail (Auto-Reflect) · Nware: Absorbs Fire/Ice/Lightning, Reflex",
        mustStealOrLoot: "Awards Condemner's Choker (Zeromus — missing-HP nuke Scion) · Ribbons cannot be stolen",
        strategy: "Kill White King Blanch FIRST (stops Scathe/Gigaflare/Full Heal), then Nware/Verre with skills/physicals/Illusionist.",
        killMoveAndLawWarning: "Blanch's Blood Price Scathe/Gigaflare + Verre's Tranq/Last Breath + Bliu's Magick Frenzy Quake.",
        recovery: "recoverable",
        recoveryNote: "Postgame (GAME COMPLETE) challenge after clearing all 5 solo king quests.",
    },
    "C5-13": {
        missionId: "C5-13",
        bossName: "Duelhorn Epilogue (Zodiark Scion)",
        roleLabel: "Scion Encounter",
        weakness: "Neutral",
        immuneOrAbsorb: "Postgame Duelhorn finale",
        mustStealOrLoot: "Awards Ring of Precepts (Zodiark — Final Eclipse 999 AoE Scion)",
        strategy: "Bring full endgame healing and Ribbons; note Zodiark's Final Eclipse has ~50% chance to hit allies too!",
        killMoveAndLawWarning: "Requires Adaptability 54 & One Last Memory cleared; watch friendly-fire when using Zodiark later.",
        recovery: "recoverable",
        recoveryNote: "Available postgame anytime once prerequisites are met.",
    },
    "ME-23": {
        missionId: "ME-23",
        bossName: "Redhawk (Lv. 99 Red Chocobo — Shemhazai Scion)",
        roleLabel: "Scion Encounter",
        weakness: "Lightning, Holy, Water",
        immuneOrAbsorb: "Rare Lv. 99 Goug postgame encounter spawn",
        mustStealOrLoot: "REWARD ON CLEAR: Defeat or mount named Lv. 99 Redhawk (and clear the herd) for Armlet of Whispers (Shemhazai) — defeat preferred for RetroAchievements 'The Red Demon'!",
        strategy: "Inspect the red bird's name/level first; spread out against Choco Meteor and use Water/Lightning/Holy spells (Ranged Weapons banned). Optional Angel Ring loot farm: Redhawk Mythril (Lv. 3) / Lightwing Crystal (Lv. 4).",
        killMoveAndLawWarning: "Lv. 99 Choco Meteor deals heavy non-elemental AoE while support Chocobos heal · Law bans Ranged Weapons.",
        recovery: "recoverable",
        recoveryNote: "Repeatable postgame (GAME COMPLETE) Goug encounter — cycle days until named Lv. 99 Redhawk spawns.",
    },
};

/* -------------------------------------------------------------------------- */
/*  Inline Story-Arc Bazaar / Town Shop / Regional Auction Unlocks            */
/* -------------------------------------------------------------------------- */

export interface InlineShopRecipeBuy {
    recipeId: string;
    highlight: string;
    priority: "Essential" | "Recommended" | "Cutoff Choice";
    recovery?: RecoveryMeta;
}

export interface InlineShopConsumableBuy {
    itemName: string;
    priceGil: number;
    note: string;
}

export interface StoryShopWindow {
    missionId: string;
    title: string;
    townOrRegion: string;
    summary: string;
    auctionNote?: string;
    consumables?: readonly InlineShopConsumableBuy[];
    recommendedRecipes: readonly InlineShopRecipeBuy[];
}

export const STORY_SHOP_WINDOWS_BY_MISSION_ID: Readonly<
    Record<string, StoryShopWindow>
> = {
    "A1-06": {
        missionId: "A1-06",
        title: "First Broadsword and Early Gear",
        townOrRegion: "Wood Village",
        summary:
            "Visit the Wood Village Shop before the fight. Use Gikhet Lead and Faren Pollen from Stranger in the Woods to make a Broadsword available to buy. After A Paw Full of Feathers, use your Gikhet Lead, Snake Skin, and Tiny Mushrooms to unlock a Jackknife. Shops share the gear you unlock; some recipes stock only one copy at a time, and some, like Battle Boots, can be made again.",
        consumables: [
            { itemName: "Potion", priceGil: 27, note: "30 Gil before the starting 10% discount" },
            { itemName: "Phoenix Down", priceGil: 180, note: "Buy a few when you can afford them to revive fallen allies." },
            { itemName: "Antidote", priceGil: 45, note: "Cures Poison." },
        ],
        recommendedRecipes: [
            {
                recipeId: "apprentice-weapons-rank-e-broadsword",
                highlight: "Use Gikhet Lead and Faren Pollen to unlock it. It teaches First Aid to Soldiers and Warriors, and Oil Blade to Spellblades.",
                priority: "Essential",
            },
            {
                recipeId: "bronze-armor-rank-e-bronze-armor",
                highlight: "Use Cactus Fruit once you find some to make this Rank E Defense upgrade.",
                priority: "Recommended",
            },
            {
                recipeId: "survival-set-rank-e-jackknife",
                highlight: "Use the loot from the first two battles. It teaches Thieves Steal Gil and Jugglers Gil Toss.",
                priority: "Essential",
            },
            {
                recipeId: "smallswords-rank-e-scramasax",
                highlight: "Unlocks Thief Loot Lv. 1 as soon as Xergis Tin + Pointed Horn + Ball Moss arrive.",
                priority: "Essential",
            },
            {
                recipeId: "smallswords-rank-e-kard",
                highlight: "Teaches Thief Steal Items & Ranger Silence Gas.",
                priority: "Recommended",
            },
        ],
    },
    "A1-11": {
        missionId: "A1-11",
        title: "Weapons for Red Mages, Fencers & Fighters",
        townOrRegion: "Camoa Bazaar",
        summary:
            "You earn Lamia Scale ×2, Sanative Needle ×3, and Earth Stone ×3 from The Yellow Wings. Save them and the Fresh Water from A Paw Full of Feathers for these weapons.",
        recommendedRecipes: [
            {
                recipeId: "ornamented-blades-rank-e-stinger",
                highlight: "Craft directly from A1-06 + A1-11 story loot → teaches Red Mage Thunder & Fencer Swarmstrike.",
                priority: "Essential",
            },
            {
                recipeId: "fencing-foils-rank-e-estoc",
                highlight: "Teaches Elementalist Boulder Crush & Fencer Featherblow.",
                priority: "Recommended",
            },
            {
                recipeId: "thunders-cry-rank-e-atomos-blade",
                highlight: "Teaches Fighter Air Render & Moogle Knight Moogle Lance once Soul Ceffyl drops.",
                priority: "Recommended",
            },
        ],
    },
    "A1-16": {
        missionId: "A1-16",
        title: "Pre-Baptiste Hill Status Cures & Mobility Boots",
        townOrRegion: "Camoa Shop & Bazaar",
        summary:
            "Stock Eye Drops & Echo Herbs before facing the Blind/Silence-heavy Nightshades, and check repeat-craftable Battle Boots + Loot Lv. 2 dagger unlocks.",
        consumables: [
            { itemName: "Eye Drops", priceGil: 45, note: "Counters Nightshade/Alraune Blind" },
            { itemName: "Echo Herbs", priceGil: 45, note: "Counters Silence on your White/Black Mages" },
            { itemName: "Hi-Potion", priceGil: 90, note: "Upgrade emergency heals as party HP passes 100" },
        ],
        recommendedRecipes: [
            {
                recipeId: "light-blades-rank-e-rondel",
                highlight: "Teaches Thief Loot Lv. 2 & Ranger Leech for mid-early material farming.",
                priority: "Essential",
            },
            {
                recipeId: "ornamented-bows-rank-e-longbow",
                highlight: "Cheap 120 Gil Archer Focus unlock.",
                priority: "Recommended",
            },
            {
                recipeId: "battle-gear-rank-e-battle-boots",
                highlight: "Repeat-craftable early footwear (+Move/stats).",
                priority: "Recommended",
            },
        ],
    },
    "B2-01": {
        missionId: "B2-01",
        title: "Graszton Route Window & Healer Cura Unlock",
        townOrRegion: "Camoa → Graszton (Loar)",
        summary:
            "Baptiste Hill opens the road toward Graszton and awards Healing Water ×4 + Holy Stone ×3 — your exact ingredients (with Waltwood) for Healing Staff (Cura).",
        recommendedRecipes: [
            {
                recipeId: "hallowed-arms-rank-d-healing-staff",
                highlight: "Uses B2-01's Holy Stone + Healing Water → teaches White Mage & Bishop Cura + Summoner Kirin.",
                priority: "Essential",
            },
            {
                recipeId: "colossal-sword-rank-e-samson-sword",
                highlight: "Strong early greatsword teaching Warrior Rend Power & Raptor Power Crush.",
                priority: "Recommended",
            },
        ],
    },
    "B2-06": {
        missionId: "B2-06",
        title: "Aldanna Range — Rank D Elemental & Dragoon Bazaar",
        townOrRegion: "Graszton Bazaar",
        summary:
            "Gilmunto awards Storm Stone ×5 — unlock mid-tier Thunder magick, Reflect, and Dragoon's Thunder Breath right before the Bomb forest.",
        recommendedRecipes: [
            {
                recipeId: "storm-forged-armaments-rank-d-thunder-rod",
                highlight: "Uses B2-06 Storm Stone → teaches Black Mage Thundara, Time Mage Reflect, Illusionist Tempest.",
                priority: "Essential",
            },
            {
                recipeId: "thunders-cry-rank-d-gae-bolg",
                highlight: "Uses B2-06 Storm Stone → teaches Dragoon Thunder Breath.",
                priority: "Recommended",
            },
            {
                recipeId: "smallswords-rank-d-kris",
                highlight: "Teaches Juggler Weapon Toss.",
                priority: "Recommended",
            },
        ],
    },
    "B2-11": {
        missionId: "B2-11",
        title: "Your First Auction and Platinum Gear",
        townOrRegion: "Camoa or Graszton",
        summary:
            "Now That’s a Fire! awards Platinum ×5 for Silver-sheened Armor. Once you finish the fight, visit the Auction House in Camoa or Graszton. You don’t have to win to open the next story quest.",
        auctionNote:
            "The first auction is free. Later auctions cost 20 Clan Points to enter. Take first place in five rounds to earn Region Master. Winning a town gives you 20% off shop purchases, 20% more Gil when selling, and half-price pub fees. With Region Master, win every area in a town after the first auction for Champions for Life. This keeps the territory for good and lets you bid on rare gear there from the next year. Save the day before the season opens if you want to reload for different prizes.",
        recommendedRecipes: [
            {
                recipeId: "silver-sheened-armor-rank-b-platinum-armor",
                highlight: "Uses B2-11 Platinum → teaches Tank (Defender/Lanista/Ravager).",
                priority: "Recommended",
            },
            {
                recipeId: "silver-sheened-armor-rank-c-platinum-shield",
                highlight: "Uses B2-11 Platinum → teaches Shieldbearer (Raptor/Viking).",
                priority: "Recommended",
            },
            {
                recipeId: "silver-sheened-armor-rank-d-platinum-helm",
                highlight: "Uses B2-11 Platinum → solid mid-early heavy helm.",
                priority: "Recommended",
            },
        ],
    },
    "B2-16": {
        missionId: "B2-16",
        title: "First Auction Route Dividends & Galerria Bazaar",
        townOrRegion: "Camoa / Graszton Auctions & Bazaar",
        summary:
            "Finish your first auction to open Pearls in the Deep. After the battle, use the Zingu Pearl ×8 reward to unlock White Robe, which teaches Turbo MP.",
        auctionNote:
            "Camoa Artifact Lots: Cinquedea, Faerie Shoes · Sweep Grand Prize: Ribbon. Graszton Artifact Lot: Masamune · Sweep Grand Prizes: Ninja Tabi (+2 Move), Genji Set.",
        recommendedRecipes: [
            {
                recipeId: "white-vestments-rank-c-white-robe",
                highlight: "Uses B2-16's Zingu Pearl ×8 → teaches White Mage Turbo MP.",
                priority: "Essential",
            },
        ],
    },
    "C3-01": {
        missionId: "C3-01",
        title: "Thief Endgame Steal Unlocks (Cinquedea & Jambiya)",
        townOrRegion: "Moorabella Approach Bazaar",
        summary:
            "C3-01 rewards Gemsteel ×3 + Spiral Incisor ×3 — the core ingredients for Thief's Loot Lv. 4 (Cinquedea) and Steal Accessory (Jambiya, essential for Orb of Minwu and Shemhazai steals!).",
        recommendedRecipes: [
            {
                recipeId: "smallswords-rank-c-cinquedea",
                highlight: "Uses Spiral Incisor → teaches Thief Loot Lv. 4 (rare Bazaar loot farming).",
                priority: "Essential",
            },
            {
                recipeId: "smallswords-rank-b-jambiya",
                highlight: "Uses Spiral Incisor → teaches Thief Steal Accessory (steal Orb of Minwu from Brightmoon Tor Blackwinds on Floors 1–3).",
                priority: "Essential",
            },
        ],
    },
    "C3-06": {
        missionId: "C3-06",
        title: "Moorabella Shop, Curaga Staff & Auction Pool",
        townOrRegion: "Moorabella (Loar)",
        summary:
            "Moorabella opens airship travel toward Fluorgis. Remember: Moorabella's shop does NOT carry a separate city tier — stock depends strictly on your Bazaar unlocks, while controlling the region grants 20% off shop purchases, +20% sell value, and 50% pub fee adjustments.",
        auctionNote:
            "Moorabella Auction highlights: 1st-place Orb of Minwu, Madu (Red Mage Doublecast), Save the Queen · Champion Grand Prizes: Seventh Heaven, Sage's Robe, The Fallen Angel.",
        recommendedRecipes: [
            {
                recipeId: "the-drowned-rank-c-spring-staff",
                highlight: "Teaches White Mage Curaga & Bishop Water — major midgame healing jump.",
                priority: "Essential",
            },
        ],
    },
    "C3-16": {
        missionId: "C3-16",
        title: "Nazan Mines / Fluorgis Status-Defense Bazaar",
        townOrRegion: "Fluorgis (Ordalia)",
        summary:
            "C3-16 awards Crusader Tonic ×3 (pair with C3-11's Rainbow Thread + Low Arcana for Orb of Minwu). Also stock Gold Needles (90 Gil) & Maiden's Kiss (90 Gil) for Ordalia status traps.",
        consumables: [
            { itemName: "Gold Needle", priceGil: 90, note: "Cures Stone (Banshee/Cockatrice)" },
            { itemName: "Bandage", priceGil: 90, note: "Cures Disable & Immobilize" },
            { itemName: "Holy Water", priceGil: 72, note: "Boosts status Resilience" },
        ],
        recommendedRecipes: [
            {
                recipeId: "ounce-of-prevention-rank-b-orb-of-minwu",
                highlight: "Uses C3-16 Crusader Tonic + C3-11 Rainbow Thread → teaches Ribbon-Bearer & prevents debuffs.",
                priority: "Essential",
            },
            {
                recipeId: "mark-of-the-goddess-rank-d-save-the-queen",
                highlight: "Teaches Paladin Cover, Templar Astra, Defender Bulwark.",
                priority: "Recommended",
            },
        ],
    },
    "D4-01": {
        missionId: "D4-01",
        title: "Get Flutegrass Before Making Hurdy’s Instrument",
        townOrRegion: "Sant D'alsa Bluff and Fluorgis",
        summary:
            "Check Sant D'alsa Bluff for the Flutegrass fight as soon as you take Making Music. If it isn’t there, win at Aisenfield and go straight to the bluff. Get Flutegrass before you return to Hurdy in Fluorgis or make his instrument. You get one Strawood, so you can make either Shining Lute with Flutegrass or Brilliant Theorbo with Spiral Vine, not both.",
        recommendedRecipes: [
            {
                recipeId: "hurdys-request-rank-a-shining-lute",
                highlight: "Flutegrass + Strawood (2,500 Gil) → Bard Magick Ballad. Alternate Shining Lute source: D1-07 The Rivalry of the Rupies.",
                priority: "Cutoff Choice",
                recovery: BAZAAR_RECOVERY_META["hurdys-request-rank-a-shining-lute"],
            },
            {
                recipeId: "hurdys-request-rank-b-brilliant-theorbo",
                highlight: "Spiral Vine + Strawood (2,500 Gil) → Bard Soul Etude. Alternate source: E1-04 Bonga Bugle - Mistleaf (wait until the 3rd stopwatch tick passes for rounds 4–5 and aim for round 4; rounds 1–3 award Nirvana) or ME-44 Special Rank A backup.",
                priority: "Cutoff Choice",
                recovery: BAZAAR_RECOVERY_META["hurdys-request-rank-b-brilliant-theorbo"],
            },
        ],
    },
    "D4-06": {
        missionId: "D4-06",
        title: "Midgame Fluorgis Auction & Doublecast / Hastega Bazaar",
        townOrRegion: "Fluorgis (Ordalia)",
        summary:
            "Before the D4-11 → D4-16 difficulty spike, unlock Doublecast (Madu), Hastega (Flame Rod), and Quicken (Thor Rod) from Bazaar or Fluorgis Auctions.",
        auctionNote:
            "Fluorgis Auction House (fast 6–17s timers!): 1st-place Cheer Staff (Reraise), Fortune Ring, Templar Shield · Grand Prizes: Tournesol, Staff of the Magi, Lordly Robe, Shield of the Four.",
        recommendedRecipes: [
            {
                recipeId: "fencing-foils-rank-b-madu",
                highlight: "Teaches Red Mage Doublecast — top caster force-multiplier in FFTA2.",
                priority: "Essential",
            },
            {
                recipeId: "arms-of-the-firelord-rank-c-flame-rod",
                highlight: "Teaches Time Mage Hastega & Black Mage Firaga.",
                priority: "Recommended",
            },
            {
                recipeId: "storm-forged-armaments-rank-b-thor-rod",
                highlight: "Teaches Time Mage Quicken & Black Mage Thundaga.",
                priority: "Recommended",
            },
        ],
    },
    "D4-11": {
        missionId: "D4-11",
        title: "Pre-Delgantua Reraise & Emergency Recovery Check",
        townOrRegion: "Fluorgis / Moorabella Bazaar",
        summary:
            "D4-16 Phase 1 banishes the Judge on Turn 0 (disabling Phoenix Down revival!). Unlock Cheer Staff for White Mage Reraise and stock X-Potions before entering the Ruins of Delgantua.",
        consumables: [
            { itemName: "X-Potion", priceGil: 270, note: "200 HP burst heal (300 Gil list)" },
            { itemName: "Remedy", priceGil: 720, note: "Cures 13 standard debuffs when unlocked" },
        ],
        recommendedRecipes: [
            {
                recipeId: "battle-hardened-staves-rank-a-cheer-staff",
                highlight: "Teaches White Mage Reraise — lifesaver during D4-16's Turn-0 Judge banish!",
                priority: "Essential",
            },
        ],
    },
    "E5-01": {
        missionId: "E5-01",
        title: "Goug Shop, Regional Discount & Mobility / Endgame Auctions",
        townOrRegion: "Goug (Ordalia)",
        summary:
            "Goug opens the final Ordalia auction house and rewards Orichalcum + Hurdy-gurdy. Lock in Ninja Tabi (+2 Move for EX-01) and Faerie Shoes (for Brightmoon Tor's gap-isolated Tear urns!).",
        auctionNote:
            "Goug Auction House has sparse starting coins (Neslowe Passage starts at 0!) — bring CP for the Token Emporium. Artifact Lots: Elixir, Dark Matter, Ayvuir Red · Sweep Grand Prizes: Angel Ring (Auto-Reraise), Dragon Whisker, Ensanguined Shield. Regional control grants 20% off shop purchases, +20% sell price, and 50% pub fee adjustments.",
        recommendedRecipes: [
            {
                recipeId: "stealth-set-rank-b-ninja-tabi",
                highlight: "+2 Move footwear — makes chasing Illua and grabbing the EX-01 chest trivial.",
                priority: "Essential",
            },
            {
                recipeId: "faerie-set-rank-a-faerie-shoes",
                highlight: "Teleport footwear — required (or a Gria) to claim all 3 Brightmoon Tor Tear accessories.",
                priority: "Essential",
            },
            {
                recipeId: "mystic-arms-rank-a-angel-ring",
                highlight: "Auto-Reraise accessory — huge safety net for E5-16, EX-01, EX-02, and Cinquleur.",
                priority: "Recommended",
            },
        ],
    },
    "E5-16": {
        missionId: "E5-16",
        title: "Gear to Bring Into the Finale",
        townOrRegion: "All Jylland Shops, Bazaar & Auctions",
        summary:
            "Master build-critical endgame gear before the finale chain. Remember: clearing EX-02 opens GAME COMPLETE postgame so all recoverable Bazaar recipes, Auctions, Scions, and Brightmoon Tor Towers 1–3 stay accessible afterward.",
        recommendedRecipes: [
            {
                recipeId: "flower-of-the-sun-rank-a-tournesol",
                highlight: "Top greatsword teaching Lanista Dragonheart (also Fluorgis Grand Prize).",
                priority: "Recommended",
            },
            {
                recipeId: "sages-bequest-rank-b-staff-of-the-magi",
                highlight: "Teaches White Mage Refresh & Dancer Jitterbug (also Fluorgis Grand Prize).",
                priority: "Recommended",
            },
            {
                recipeId: "greatbows-rank-a-seventh-heaven",
                highlight: "Teaches Hunter Ultima Shot (also Moorabella Grand Prize).",
                priority: "Recommended",
            },
            {
                recipeId: "sages-bequest-rank-a-sages-robe",
                highlight: "Teaches Black Mage Geomancy (ignores elemental resists; Moorabella Grand Prize).",
                priority: "Recommended",
            },
        ],
    },
};

/* -------------------------------------------------------------------------- */
/*  Live Pre-Cutoff Gates & Gate Release Invariant                            */
/* -------------------------------------------------------------------------- */

export interface PreCutoffGateItem {
    id: string;
    kind: "mission" | "retro" | "pickup";
    progressKey: string;
    label: string;
    detail: string;
    modes: readonly PlaystyleMode[];
    recovery: RecoveryStatus;
    recoveryNote: string;
}

export interface PreCutoffGate {
    id: string;
    afterMissionId: string;
    beforeMissionId: string;
    title: string;
    cutoffSummary: string;
    items: readonly PreCutoffGateItem[];
}

export const PRE_CUTOFF_GATES: readonly PreCutoffGate[] = [
    {
        id: "gate-before-b2-16",
        afterMissionId: "B2-11",
        beforeMissionId: "B2-16",
        title: "Before Pearls in the Deep",
        cutoffSummary:
            "Finish your first auction to open the next story quest. Check that you opened the chest in You Say Tomato and earned Sleeping Death if you’re going for the achievement.",
        items: [
            {
                id: "mission:A1-16",
                kind: "mission",
                progressKey: "mission:A1-16",
                label: "Clear A1-16: You Say Tomato",
                detail: "Completes the Camoa opening arc and recruits guest support.",
                modes: ["story", "platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "Required story progression before B2-16.",
            },
            {
                id: "mission:B2-11",
                kind: "mission",
                progressKey: "mission:B2-11",
                label: "Clear B2-11: Now That's a Fire!",
                detail: "Opens the Auction House in Camoa and Graszton.",
                modes: ["story", "platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "Required story progression before B2-16.",
            },
            {
                id: "retro:ra-sleeping-death",
                kind: "retro",
                progressKey: "retro:ra-sleeping-death",
                label: "RetroAchievements: Sleeping Death (B2-11)",
                detail: "Clear B2-11 without any clan member getting Poisoned.",
                modes: ["platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "One-shot story mission RetroAchievement.",
            },
            {
                id: "pickup-a1-16-chest",
                kind: "pickup",
                progressKey: "pickup-a1-16-chest",
                label: "Route Pickup: A1-16 Lower-Right Battlefield Chest",
                detail: "Grabbed the battlefield chest in You Say Tomato before defeating the Alraune.",
                modes: ["100%"],
                recovery: "permanent",
                recoveryNote: "Battlefield chest only appears during A1-16.",
            },
            {
                id: "pickup-camoa-first-auction",
                kind: "pickup",
                progressKey: "pickup-camoa-first-auction",
                label: "Finish your first auction",
                detail: "Finish the first auction in Camoa or Graszton to unlock Pearls in the Deep. Winning is optional.",
                modes: ["100%"],
                recovery: "recoverable",
                recoveryNote: "Auction Season returns every 240 days.",
            },
        ],
    },
    {
        id: "gate-flutegrass-ponr",
        afterMissionId: "D4-01",
        beforeMissionId: "D4-06",
        title: "Making Music Cutoff: Get Flutegrass (ME-08)",
        cutoffSummary:
            "Go to Sant D'alsa Bluff as soon as you take Making Music, or go straight there after the battle in Aisenfield. Win the fight for Flutegrass before you return to Hurdy in Fluorgis or make his instrument.",
        items: [
            {
                id: "mission:ME-08",
                kind: "mission",
                progressKey: "mission:ME-08",
                label: "Clear ME-08: Making Music (Flutegrass Battle)",
                detail: "Visit Sant D'alsa Bluff before turning in Strawood in Fluorgis or crafting Hurdy's Request.",
                modes: ["story", "platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "Permanent — Gone Forever once Making Music is turned in / Hurdy's Request is crafted.",
            },
            {
                id: "retro:ra-trap-card",
                kind: "retro",
                progressKey: "retro:ra-trap-card",
                label: "RetroAchievements: I Activate My Trap Card! (D4-01)",
                detail: "Clear D4-01 before the enemy Ranger places 2 traps.",
                modes: ["platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "One-shot story mission RetroAchievement.",
            },
            {
                id: "pickup-d4-01-flutegrass-verified",
                kind: "pickup",
                progressKey: "pickup-d4-01-flutegrass-verified",
                label: "Get Flutegrass and choose an instrument",
                detail: "Check that you have Flutegrass before spending your only Strawood. You can also win Shining Lute from D1-07, or Brilliant Theorbo from E1-04 (wait until the 3rd stopwatch tick passes for rounds 4–5 and aim for round 4; rounds 1–3 award Nirvana) or ME-44 (Special Rank A backup).",
                modes: ["100%"],
                recovery: "permanent",
                recoveryNote: "Strawood is 1 per save; Flutegrass cannot be recovered once ME-08 locks.",
            },
        ],
    },
    {
        id: "gate-before-d4-16",
        afterMissionId: "D4-11",
        beforeMissionId: "D4-16",
        title: "Before Entering Delgantua (Pre-D4-16 2-Part Boss Gate)",
        cutoffSummary:
            "D4-16 is a 2-battle sequence: Phase 1 banishes the Judge on Turn 0 (no revival!) and Phase 2 contains the one-shot Fire The Cannon! challenge.",
        items: [
            {
                id: "mission:ME-08",
                kind: "mission",
                progressKey: "mission:ME-08",
                label: "Confirm ME-08 (Flutegrass Battle) Already Cleared",
                detail: "Double-check Flutegrass was claimed before leaving midgame.",
                modes: ["story", "platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "Permanent — Gone Forever once Hurdy's Request is crafted.",
            },
            {
                id: "retro:ra-one-on-one",
                kind: "retro",
                progressKey: "retro:ra-one-on-one",
                label: "RetroAchievements: One on One (D4-11)",
                detail: "During Wanted: Sky Pirate Vaan, never hit more than once in a single turn.",
                modes: ["platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "One-shot story mission RetroAchievement.",
            },
            {
                id: "mission:ME-07",
                kind: "mission",
                progressKey: "mission:ME-07",
                label: "Clear ME-07: I'm Back, Kupo! (Fluorgis)",
                detail: "Trigger Hurdy's Fluorgis return map event after D4-06.",
                modes: ["100%"],
                recovery: "recoverable",
                recoveryNote: "Remains triggerable in Fluorgis.",
            },
            {
                id: "pickup-d4-16-reraise-prep",
                kind: "pickup",
                progressKey: "pickup-d4-16-reraise-prep",
                label: "Route Pickup: D4-16 Judge-Banish & 4× Cannon Prep Ready",
                detail: "Equipped Reraise/skills (bypassing Illua's Reflex) and planned 4 purple Charge cannon firings before killing Neukhia Pod.",
                modes: ["platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "Protects one-shot Fire The Cannon! RetroAchievement.",
            },
        ],
    },
    {
        id: "gate-before-e5-16",
        afterMissionId: "E5-11",
        beforeMissionId: "E5-16",
        title: "The Ritual Cutoff: Get Ezel’s Card (D4-07)",
        cutoffSummary:
            "Clear D4-07 before entering The Ritual (E5-16) to keep the Judge. Don’t harm the Time Mage or Arcanist during the fight if you want My Judge! You can do D4-07 later, but you can’t repeat The Ritual.",
        items: [
            {
                id: "mission:D4-07",
                kind: "mission",
                progressKey: "mission:D4-07",
                label: "Clear D4-07: I've Been Had, Kupo! (Bisga Greenlands)",
                detail: "Awards Ezel's card so Illua cannot banish the Judge on Turn 0 of E5-16 (then uphold Harming Males).",
                modes: ["story", "platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "D4-07 stays available later, but E5-16's My Judge! window requires Ezel's card before entering.",
            },
            {
                id: "mission:ME-08",
                kind: "mission",
                progressKey: "mission:ME-08",
                label: "Confirm ME-08: Flutegrass Battle Cleared",
                detail: "Final safety verification that Flutegrass was claimed.",
                modes: ["story", "platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "Permanent — Gone Forever if missed during D4-01.",
            },
            {
                id: "retro:ra-fire-the-cannon",
                kind: "retro",
                progressKey: "retro:ra-fire-the-cannon",
                label: "RetroAchievements: Fire The Cannon! (D4-16)",
                detail: "Triggered 4 magickal cannon firings (charging each randomized set of lit purple points) before defeating Neukhia Pod.",
                modes: ["platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "One-shot story challenge during D4-16.",
            },
            {
                id: "mission:EX-03",
                kind: "mission",
                progressKey: "mission:EX-03",
                label: "Clear EX-03: Gifted (Adelle's Heritor Job via ME-01)",
                detail: "Unlocks Adelle's exclusive Heritor class before the finale.",
                modes: ["platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "Still available postgame, but strongly recommended pre-finale.",
            },
            {
                id: "mission:ME-02",
                kind: "mission",
                progressKey: "mission:ME-02",
                label: "Clear ME-02: An Elegant Encounter (Recruit Penelo)",
                detail: "Visit Fluorgis after E5-11 to recruit Penelo (Dancer).",
                modes: ["platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "Available postgame as well.",
            },
            {
                id: "mission:ME-04",
                kind: "mission",
                progressKey: "mission:ME-04",
                label: "Clear ME-04: Where Could He Be? (Recruit Vaan)",
                detail: "Protect Vaan in Fluorgis to recruit Sky Pirate Vaan.",
                modes: ["platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "Available postgame as well.",
            },
            {
                id: "mission:B5-03",
                kind: "mission",
                progressKey: "mission:B5-03",
                label: "Clear B5-03: Hunted (Ultima Scion — High Seraph's Plume)",
                detail: "Protects Frimelda and unlocks Ultima the High Seraph.",
                modes: ["100%"],
                recovery: "recoverable",
                recoveryNote: "Available postgame as well.",
            },
            {
                id: "mission:B5-07",
                kind: "mission",
                progressKey: "mission:B5-07",
                label: "Clear B5-07: Memories Forged (Recruit Frimelda)",
                detail: "Recruits Paladin Frimelda with Dual Wield.",
                modes: ["platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "Available postgame as well.",
            },
            {
                id: "pickup-b5-07-orb-of-minwu-chest",
                kind: "pickup",
                progressKey: "pickup-b5-07-orb-of-minwu-chest",
                label: "Route Pickup: B5-07 Kthili Sands High-Ledge Chest (Orb of Minwu)",
                detail: "Looted the high-ledge chest during Memories Forged before ending the battle.",
                modes: ["100%"],
                recovery: "recoverable",
                recoveryNote: "Also craftable in Bazaar or stolen from Brightmoon Tor Blackwinds.",
            },
            {
                id: "pickup-e5-16-finale-gear-check",
                kind: "pickup",
                progressKey: "pickup-e5-16-finale-gear-check",
                label: "Prepare gear for both finale battles",
                detail: "Verified Ninja Tabi for EX-01 mobility, direct heals for No-Buffs, and plan to unequip Reactions for EX-02.",
                modes: ["100%"],
                recovery: "permanent",
                recoveryNote: "Prevents failing EX-01 / EX-02 one-shot finale challenges.",
            },
        ],
    },
    {
        id: "gate-before-ex-01",
        afterMissionId: "E5-16",
        beforeMissionId: "EX-01",
        title: "Before Entering the Zellea Finale Sequence (EX-01 → EX-02)",
        cutoffSummary:
            "Save in Zellea before entering (you can still leave via the west gate crystal). EX-01 runs straight into EX-02 with no town break — prep both builds and first-attempt challenges now.",
        items: [
            {
                id: "mission:D4-07",
                kind: "mission",
                progressKey: "mission:D4-07",
                label: "Confirm D4-07 Cleared (Judge Preserved in E5-16)",
                detail: "Verified Ezel's card prevented Turn-0 Judge banish in E5-16.",
                modes: ["story", "platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "D4-07 stays available later, though E5-16's first-clear My Judge! window required it beforehand.",
            },
            {
                id: "mission:E5-16",
                kind: "mission",
                progressKey: "mission:E5-16",
                label: "Clear E5-16: The Ritual",
                detail: "Transports the clan to Zellea and unlocks the finale marker.",
                modes: ["story", "platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "Required story progression.",
            },
            {
                id: "retro:ra-my-judge",
                kind: "retro",
                progressKey: "retro:ra-my-judge",
                label: "RetroAchievements: My Judge! (E5-16)",
                detail: "Cleared E5-16 with Ezel's card while upholding Harming Males.",
                modes: ["platinum", "100%"],
                recovery: "permanent",
                recoveryNote: "One-shot story mission RetroAchievement.",
            },
            {
                id: "pickup-ex-01-chest-no-buffs",
                kind: "pickup",
                progressKey: "pickup-ex-01-chest-no-buffs",
                label: "Route Pickup: EX-01 Chest + No-Buffs Setup Confirmed",
                detail: "Ready to open the Zellea battlefield treasure chest and win without casting Buffs (RetroAchievements 'The End?').",
                modes: ["platinum", "100%"],
                recovery: "recoverable",
                recoveryNote: "Keep a save from before the Zellea finale and aim to earn the achievement on your first clear.",
            },
            {
                id: "pickup-ex-02-unequip-reactions",
                kind: "pickup",
                progressKey: "pickup-ex-02-unequip-reactions",
                label: "Route Pickup: EX-02 All Reaction Abilities Unequipped + Component Plan Set",
                detail: "Removed every Counter/Reflex/MP Shield and planned destroying BOTH Wisp and Pod before Core (RetroAchievements 'All or Nothing').",
                modes: ["100%"],
                recovery: "recoverable",
                recoveryNote: "Keep a save from before the Zellea finale and aim to earn the achievement on your first clear.",
            },
        ],
    },
];

export const PRE_CUTOFF_GATE_BY_AFTER_MISSION_ID: Readonly<
    Record<string, PreCutoffGate>
> = Object.fromEntries(
    PRE_CUTOFF_GATES.map((gate) => [gate.afterMissionId, gate]),
);

export const ALL_ROUTE_PICKUP_IDS: readonly string[] = Array.from(
    new Set(
        PRE_CUTOFF_GATES.flatMap((gate) =>
            gate.items
                .filter((item) => item.kind === "pickup")
                .map((item) => item.id),
        ),
    ),
);

export interface GateEvaluation {
    gate: PreCutoffGate;
    applicable: readonly PreCutoffGateItem[];
    remaining: readonly PreCutoffGateItem[];
    completed: readonly PreCutoffGateItem[];
    safeToAdvance: boolean;
}

/**
 * Evaluates a Pre-Cutoff Gate for the active playstyle.
 *
 * Gate Release Invariant:
 * `safeToAdvance` is `true` ONLY when `remaining.length === 0`.
 * In `100%` mode, all local route pickups (`kind === "pickup"`) are enforced;
 * skipping even a single mission, achievement, or local route pickup keeps
 * `safeToAdvance === false`.
 */
export function evaluatePreCutoffGate(
    gate: PreCutoffGate,
    playstyle: PlaystyleMode,
    checked: CheckedMap,
    checkedPickups: CheckedPickups,
): GateEvaluation {
    const applicable = gate.items.filter((item) =>
        item.modes.includes(playstyle),
    );
    const remaining: PreCutoffGateItem[] = [];
    const completed: PreCutoffGateItem[] = [];

    for (const item of applicable) {
        const isDone =
            item.kind === "pickup"
                ? checkedPickups[item.id] === true
                : checked[item.progressKey] === true;
        if (isDone) {
            completed.push(item);
        } else {
            remaining.push(item);
        }
    }

    return {
        gate,
        applicable,
        remaining,
        completed,
        safeToAdvance: remaining.length === 0,
    };
}

/* -------------------------------------------------------------------------- */
/*  Active-Run Telemetry (`currentLabel` & `nextCutoff`)                      */
/* -------------------------------------------------------------------------- */

export interface NextCutoffInfo {
    id: string;
    shortLabel: string;
    detail: string;
    targetMissionId: string;
    checkpointAnchorId?: string;
    recovery: RecoveryStatus;
    allCleared: boolean;
}

export function getNextMissableCutoff(
    checked: CheckedMap,
    playstyle: PlaystyleMode,
): NextCutoffInfo {
    if (checked["mission:ME-08"] !== true) {
        return {
            id: "cutoff-me-08",
            shortLabel: "ME-08: Get Flutegrass during Making Music",
            detail:
                "Visit Sant D'alsa Bluff after taking Making Music (D4-01). If the fight isn’t there, win at Aisenfield and go straight to the bluff. Get Flutegrass before returning to Hurdy in Fluorgis or making his instrument.",
            targetMissionId: "D4-01",
            checkpointAnchorId: "checkpoint-flutegrass-ponr",
            recovery: "permanent",
            allCleared: false,
        };
    }

    if (
        playstyle !== "story" &&
        checked["mission:D4-16"] !== true &&
        checked["retro:ra-fire-the-cannon"] !== true
    ) {
        return {
            id: "cutoff-d4-16-cannon",
            shortLabel: "D4-16 · Fire The Cannon! (4 Firings)",
            detail:
                "In D4-16 Phase 2, charge each randomized set of lit purple points for 4 cannon explosions before defeating Neukhia Pod.",
            targetMissionId: "D4-16",
            recovery: "permanent",
            allCleared: false,
        };
    }

    if (
        checked["mission:D4-07"] !== true &&
        checked["mission:E5-16"] !== true
    ) {
        return {
            id: "cutoff-d4-07-judge",
            shortLabel: "D4-07: Get Ezel’s card before The Ritual",
            detail:
                "After A Request (D4-16), clear I’ve Been Had, Kupo! (D4-07) before entering The Ritual (E5-16). To earn My Judge!, bring Ezel’s card and don’t harm the Time Mage or Arcanist.",
            targetMissionId:
                checked["mission:D4-16"] === true &&
                checked["mission:E5-11"] !== true
                    ? "D4-16"
                    : "E5-11",
            checkpointAnchorId:
                checked["mission:D4-16"] === true &&
                checked["mission:E5-11"] !== true
                    ? "checkpoint-d4-07-ezel-card"
                    : "checkpoint-judge-cutoff",
            recovery: "permanent",
            allCleared: false,
        };
    }

    if (
        playstyle !== "story" &&
        (checked["mission:EX-01"] !== true ||
            checked["mission:EX-02"] !== true)
    ) {
        return {
            id: "cutoff-finale",
            shortLabel: "EX-01 / EX-02 Finale First-Attempt Prep",
            detail:
                "Prep both fights before entering Zellea: EX-01 open chest & uphold No-Buffs; EX-02 unequip Reaction Abilities & defeat both Wisp and Pod before Core.",
            targetMissionId:
                checked["mission:EX-01"] !== true ? "EX-01" : "EX-02",
            recovery: "recoverable",
            allCleared: false,
        };
    }

    if (checked["mission:D4-07"] !== true) {
        return {
            id: "cutoff-d4-07-passed",
            shortLabel: "The Ritual is checked off; D4-07 isn’t",
            detail:
                "If you fought The Ritual without Ezel’s card, it’s too late to earn My Judge! on this save. You can still play D4-07 for other side quests, including B4-03.",
            targetMissionId: "E5-11",
            checkpointAnchorId: "checkpoint-judge-cutoff",
            recovery: "recoverable",
            allCleared: false,
        };
    }

    return {
        id: "cutoff-all-clear",
        shortLabel: "Story Cutoffs Checked",
        detail:
            "ME-08 Flutegrass and D4-07 Ezel's card are checked — postgame cleanup, Auctions, Scions, and Brightmoon Tor remain open.",
        targetMissionId: "EX-02",
        recovery: "recoverable",
        allCleared: true,
    };
}

export function getCurrentRunLabel(checked: CheckedMap): string {
    if (checked["mission:D4-01"] === true && checked["mission:ME-08"] !== true) {
        return "CUTOFF · ME-08 Flutegrass Battle";
    }
    if (
        checked["mission:E5-11"] === true &&
        checked["mission:D4-07"] !== true &&
        checked["mission:E5-16"] !== true
    ) {
        return "Cutoff: Get Ezel’s card (D4-07)";
    }
    const total = STORY_MAIN_MISSIONS.length;
    const nextIndex = STORY_MAIN_MISSIONS.findIndex(
        (mission) => checked[`mission:${mission.id}`] !== true,
    );
    if (nextIndex === -1) {
        return `Postgame · ${total}/${total} Story Clear`;
    }
    const nextMission = STORY_MAIN_MISSIONS[nextIndex]!;
    return `Step ${nextIndex + 1}/${total} · ${nextMission.id} ${nextMission.name}`;
}

/* -------------------------------------------------------------------------- */
/*  Playstyle-Aware Dynamic Completion `%` Calculator                         */
/* -------------------------------------------------------------------------- */

const STORY_MISSION_KEYS: readonly string[] = [
    ...STORY_MAIN_MISSIONS.map((mission) => `mission:${mission.id}`),
    ...PERMANENT_STORY_CUTOFF_MISSION_IDS.map((id) => `mission:${id}`),
];

const ALL_MISSION_KEYS: readonly string[] = ALL_MISSIONS.map(
    (mission) => `mission:${mission.id}`,
);

const ALL_RETRO_KEYS: readonly string[] = GLOBAL_RETRO_ACHIEVEMENTS.map(
    (achievement) => `retro:${achievement.id}`,
);

const ALL_CLAN_TRIAL_KEYS: readonly string[] = CLAN_TRIALS.flatMap((trial) =>
    trial.titles.map((title) => `trial:${trial.id}:${title.title}`),
);

const ALL_BAZAAR_KEYS: readonly string[] = BAZAAR_RECIPES.map(
    (recipe) => `bazaar:${recipe.id}`,
);

const ALL_EQUIPMENT_KEYS: readonly string[] = Object.keys(EQUIPMENT).map(
    (id) => `equipment:${id}`,
);

const ALL_RACE_ABILITY_KEYS: readonly string[] = RACE_ABILITY_TARGETS.flatMap(
    (target) =>
        uniqueAbilitiesForTarget(target).map((ability) =>
            raceAbilityProgressKey(target.id, ability.id),
        ),
);

const ALL_RECRUIT_ABILITY_KEYS: readonly string[] =
    NAMED_RECRUIT_ABILITY_TARGETS.flatMap((target) =>
        uniqueAbilitiesForTarget(target).map((ability) =>
            namedRecruitAbilityProgressKey(target.id, ability.id),
        ),
    );

export interface PlaystyleCompletionSummary {
    playstyle: PlaystyleMode;
    completed: number;
    total: number;
    percent: number;
    percentLabel: string;
    breakdown: string;
    storyMissionsCompleted: number;
    storyMissionsTotal: number;
    retroCompleted: number;
    retroTotal: number;
    pickupsCompleted: number;
    pickupsTotal: number;
}

function countCheckedKeys(keys: readonly string[], checked: CheckedMap): number {
    let count = 0;
    for (const key of keys) {
        if (checked[key] === true) count += 1;
    }
    return count;
}

export function computePlaystyleCompletion(
    playstyle: PlaystyleMode,
    checked: CheckedMap,
    checkedPickups: CheckedPickups = {},
): PlaystyleCompletionSummary {
    const storyMissionsCompleted = countCheckedKeys(STORY_MISSION_KEYS, checked);
    const storyMissionsTotal = STORY_MISSION_KEYS.length;
    const retroCompleted = countCheckedKeys(ALL_RETRO_KEYS, checked);
    const retroTotal = ALL_RETRO_KEYS.length;
    const pickupsCompleted = ALL_ROUTE_PICKUP_IDS.filter(
        (id) => checkedPickups[id] === true,
    ).length;
    const pickupsTotal = ALL_ROUTE_PICKUP_IDS.length;

    let completed = 0;
    let total = 0;
    let breakdown = "";

    if (playstyle === "story") {
        completed = storyMissionsCompleted;
        total = storyMissionsTotal;
        breakdown = `${STORY_MAIN_MISSIONS.length} Story + ${PERMANENT_STORY_CUTOFF_MISSION_IDS.length} Permanent Cutoffs`;
    } else if (playstyle === "platinum") {
        completed = storyMissionsCompleted + retroCompleted;
        total = storyMissionsTotal + retroTotal;
        breakdown = `Story & Cutoffs ${storyMissionsCompleted}/${storyMissionsTotal} · RetroAchievements ${retroCompleted}/${retroTotal}`;
    } else {
        const allMissionsCompleted = countCheckedKeys(ALL_MISSION_KEYS, checked);
        const trialsCompleted = countCheckedKeys(ALL_CLAN_TRIAL_KEYS, checked);
        const bazaarCompleted = countCheckedKeys(ALL_BAZAAR_KEYS, checked);
        const equipCompleted = countCheckedKeys(ALL_EQUIPMENT_KEYS, checked);
        const raceAbilityCompleted = countCheckedKeys(
            ALL_RACE_ABILITY_KEYS,
            checked,
        );
        const recruitAbilityCompleted = countCheckedKeys(
            ALL_RECRUIT_ABILITY_KEYS,
            checked,
        );

        completed =
            allMissionsCompleted +
            retroCompleted +
            trialsCompleted +
            bazaarCompleted +
            equipCompleted +
            raceAbilityCompleted +
            recruitAbilityCompleted +
            pickupsCompleted;
        total =
            ALL_MISSION_KEYS.length +
            ALL_RETRO_KEYS.length +
            ALL_CLAN_TRIAL_KEYS.length +
            ALL_BAZAAR_KEYS.length +
            ALL_EQUIPMENT_KEYS.length +
            ALL_RACE_ABILITY_KEYS.length +
            ALL_RECRUIT_ABILITY_KEYS.length +
            pickupsTotal;
        breakdown = `Missions ${allMissionsCompleted}/${ALL_MISSION_KEYS.length} · RetroAchievements ${retroCompleted}/${retroTotal} · Bazaar ${bazaarCompleted}/${ALL_BAZAAR_KEYS.length} · Pickups ${pickupsCompleted}/${pickupsTotal}`;
    }

    const percent =
        total === 0 ? 0 : Math.round((completed / total) * 1000) / 10;
    const percentLabel = Number.isInteger(percent)
        ? `${percent}%`
        : `${percent.toFixed(1)}%`;

    return {
        playstyle,
        completed,
        total,
        percent,
        percentLabel,
        breakdown,
        storyMissionsCompleted,
        storyMissionsTotal,
        retroCompleted,
        retroTotal,
        pickupsCompleted,
        pickupsTotal,
    };
}
