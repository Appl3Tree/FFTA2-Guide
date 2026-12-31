import type { Mission } from "../../types/ffta2";
/*
    Enemy example for copy/paste:
    enemies: [
        {
            name: "",
            job: ""
            abilities: {
                A1: {
                    setId: "lowercase",
                    abilityIds: [
                        "",
                    ]
                },
                A2: {
                    setId: "lowercase",
                    abilityIds: [
                        "hyphen-name",
                    ]
                },
                R: null,
                P: null
            },
            equipment: [
                {slot: 1, itemId: "snakeCase" },
            ]
        },
    ],
*/

export const STORY_MAIN_MISSIONS: Mission[] = [
    {
        id: "A1-01",
        arc: "A1",
        name: "Stranger in the Woods",
        description: "Monster in Targ Wood! We hunters of the village tried to stop 'im, to no avail. Somebody do somethin', please! You don't need to kill 'im, just drivin' 'im off will do. -Heriward, Wood Village Hunter",
        rank: 1,
        questType: "Story Battle",
        region: "Targ Wood",
        objective: "Defeat Klesta!",
        law: "Ranged Weapons: Attacks with bows, greatbows, guns, hand-cannons, and cards are forbidden.",
        enemies: [
            {
                name: "Klesta",
                job: "Crushatrice",
                notes: "Territorial Marking can hit several allies at once. Spread out when you close in on Klesta.",
                abilities: {
                    A1: {
                        setId: "territorialism",
                        abilityIds: [
                            "peck",
                            "territorial-marking",
                        ],
                    },
                },
                equipment: [
                ],
            },
            {
                name: "Randomized Name",
                job: "Cockatrice",
                quantity: 2,
                notes: "Fight these smaller birds only if they threaten your healer or block the way to Klesta.",
                abilities: {
                    A1: {
                        setId: "territorialism",
                        abilityIds: [
                            "peck",
                        ],
                    },
                },
                equipment: [],
            },
        ],
        strategy: [
            "Follow the tutorial as your White Mage shows you how to move and your Black Mage shows you how to cast a spell. Cid is on your side, but chooses his own moves.",
            "Use swords and spells, not ranged weapons such as bows. Spread out around Klesta and have the White Mage patch up anyone who gets hurt. Keep Cid standing to earn It Starts on RetroAchievements.",
            "Focus on Klesta. The big bird flies away when its HP drops to about a third, ending the battle. Head east to Wood Village and visit the pub after the fight.",
        ],
        rewards: {
            gil: 250,
            cp: 2,
            loot: "Gikhet Lead ×2, Faren Pollen ×2"
        },
        tags: ["story", "boss", "early-game"]
    },
    {
        id: "A1-06",
        arc: "A1",
        name: "A Paw Full of Feathers",
        description: "What's in the woods? Wolves, that's what! And my chocobos are so put out, they're molting early. Somebody, rid us of these horrible howlers! -Chocobo Corral \"Sasasha\"",
        rank: 2,
        questType: "Story Battle",
        fee: 100,
        region: "Targ Wood",
        objective: "Defeat all foes.",
        law: "Fire: Weapons and abilities that use fire are forbidden.",
        enemies: [
            {
                name: "Randomized Name",
                job: "Wolf",
                quantity: 2,
                notes: "These Wolves move fast and attack with Fangs. Put a fighter between them and your mages.",
                abilities: {
                    A1: {
                        setId: "maw",
                        abilityIds: [
                            "fangs"
                        ]
                    },
                    A2: null,
                    R: null,
                    P: null
                },
                equipment: null
            },
            {
                name: "Randomized Name",
                job: "Baknamy",
                notes: "This goblin has Geomancy. Deal with the Wolves first unless the Baknamy blocks your way.",
                abilities: {
                    A1: {
                        setId: "taktak",
                        abilityIds: [
                            "goblin-attack"
                        ]
                    },
                    A2: null,
                    R: null,
                    P: "geomancy"
                },
                equipment: [
                    {slot: 1, itemId: "leatherClothing" },
                ]
            }
        ],
        strategy: [
            "Return to the Wood Village pub, pay 100 Gil to accept A Paw Full of Feathers, and visit the shop before leaving. Trade the Gikhet Lead and Faren Pollen from the first battle at the Bazaar, then buy the Broadsword and equip it on Luso.",
            "Follow the blue marker on the map and pick your Clan Privilege. Use normal attacks or spells like Blizzard if you have them; the Law forbids fire.",
            "Take out the two Wolves one at a time, then finish the Baknamy. Heal allies with Cure or Potions if they get surrounded. After you win, go back to Wood Village and check the pub for The Yellow Wings.",
        ],
        rewards: {
            gil: 1050,
            cp: 4,
            loot: "Snake Skin ×2, Tiny Mushrooms ×2, Fresh Water ×4"
        },
        tags: ["story", "beasts"]
    },
    {
        id: "A1-11",
        arc: "A1",
        name: "The Yellow Wings",
        description: "Drive off those brigands, the Yellow Wings, before I lose what little business I got left! They've been squatting the highroad, demanding gil from all what pass by. If I can't use that highroad, I can't get to Camoa; and if I can't get to Camoa, I'm finished! -Kagran, Merchant",
        rank: 3,
        fee: 100,
        questType: "Story Battle",
        canDispatch: false,
        canCancel: false,
        members: 5,
        days: undefined,
        region: "Targ Wood",
        requiredTalents: {
            negotiation: 0,
            aptitude: 0,
            teamwork: 0,
            adaptability: 0,
        },
        objective: "Defeat all Foes!",
        law: "Forbidden: Ice – Weapons and abilities that use ice are forbidden.",
        enemies: [
            {
                name: "Kidd",
                job: "Thief",
                notes: "Bandit leader. Steals gil and carries Safeguard so his gear cannot be stolen or broken.",
                abilities: {
                    A1: {
                        setId: "thievery",
                        abilityIds: [
                            "steal-gil"
                        ]
                    },
                    A2: null,
                    R: null,
                    P: "safeguard"
                },
                equipment: [
                    {slot: 1, itemId: "jackknife" },
                    {slot: 2, itemId: "adamantVest" },
                ]
            },
            {
                name: "Yellow Wings",
                job: "Animist",
                notes: "Uses 100% Wool to apply Protect and Shell if you give it time to act.",
                abilities: {
                    A1: {
                        setId: "calling",
                        abilityIds: [
                            "100%-wool"
                        ]
                    },
                    A2: null,
                    R: null,
                    P: null,
                },
                equipment: [
                    {slot: 1, itemId: "demonBell" },
                    {slot: 2, itemId: "leatherClothing" },
                ]
            },
            {
                name: "Yellow Wings",
                job: "White Monk",
                notes: "Hits hard up close. Take the White Monk out early.",
                abilities: {
                    A1: {
                        setId: "discipline",
                        abilityIds: [
                            
                        ]
                    },
                    A2: null,
                    R: null,
                    P: null
                },
                equipment: [
                    {slot: 1, itemId: "leatherKnuckles" },
                    {slot: 2, itemId: "leatherClothing" },
                ]
            },
            {
                name: "Yellow Wings",
                job: "Black Mage",
                notes: "Spread out so its spells don’t hit several allies at once.",
                abilities: {
                    A1: {
                        setId: "black-magick",
                        abilityIds: [
                            "fire",
                            "blizzard",
                            "thunder",
                        ]
                    },
                    A2: null,
                    R: null,
                    P: null
                },
                equipment: [
                    {slot: 1, itemId: "rod" },
                    {slot: 2, itemId: "hempenRobe" },
                ]
            },
            {
                name: "Yellow Wings",
                job: "Archer",
                notes: "Uses Focus to boost ranged damage from the back line.",
                abilities: {
                    A1: {
                        setId: "precision",
                        abilityIds: [
                            "focus"
                        ]
                    },
                    A2: null,
                    R: null,
                    P: null
                },
                equipment: [
                    {slot: 1, itemId: "shortbow" },
                    {slot: 2, itemId: "leatherClothing" },
                ]
            },
        ],
        strategy: [
            "Take The Yellow Wings at the Wood Village pub and head to the quest marker. Defeat the White Monk and Black Mage early to protect your healers and other spellcasters.",
            "Avoid ice weapons and spells. Cast Fire or Thunder, or have your mages help allies instead.",
            "Once the other bandits are down, focus on Kidd and watch out for Steal Gil. After you win, follow the blue arrow sign out of Targ Wood and head to Camoa.",
        ],
        rewards: {
            gil: 1750,
            cp: 6,
            loot: "Lamia Scale ×2, Sanative Needle ×3, Earth Stone ×3"
        },
        tags: ["story", "clan-fight"]
    },
    {
        id: "A1-16",
        arc: "A1",
        name: "You Say Tomato",
        description: "You say tomato, I say kill them all! Why kill vegetables, you ask? Har! Did I mention quivering stalks, or slavering fangs? I was out for a stroll the other day and one bit clean through me britches! I doubt me or me britches are the only victims here. Help! -Gusah, Greengrocer",
        rank: 5,
        fee: 100,
        questType: "Story Battle",
        canDispatch: false,
        canCancel: false,
        members: 5,
        days: undefined,
        region: "Camoa",
        prerequisite: "The Yellow Wings; visit Camoa",
        requiredTalents: {
            negotiation: 0,
            aptitude: 0,
            teamwork: 0,
            adaptability: 0,
        },
        objective: "Defeat all Foes!",
        law: "Forbidden: Lightning – Weapons and abilities that use lightning are forbidden.",
        enemies: [
            {
                name: "Randomized Name",
                job: "Deadly Nightshade",
                quantity: 4,
                notes: "The 'tomatoes' — weak plant foes that can inflict Blind and Silence; three start on the right side of the map.",
            },
            {
                name: "Randomized Name",
                job: "Alraune",
                quantity: 1,
                notes: "Hits harder than the Deadly Nightshades and can inflict Blind and Silence. Leave it for last.",
            },
        ],
        strategy: [
            "After talking to Ribs, take You Say Tomato at the Camoa pub. Adelle and Cid fight alongside you as guests.",
            "Take out all four Deadly Nightshades first; three start on the right. Send a fast unit to open the chest in the lower right before the fight ends.",
            "Use Esuna, Eye Drops, or Echo Herbs if the plants inflict Blind or Silence. Finish the Alraune last, avoiding all lightning weapons and abilities.",
            "Go back to Camoa and talk to Ribs. Then look for Wanted: Ugohr at the pub.",
        ],
        rewards: {
            gil: 560,
            cp: 10,
            loot: "Fury Fragments ×2, Silk Thread ×2, Rabbit Pelt ×2"
        },
        tags: ["story", "escort-adjacent"]
    },
    {
        id: "B2-01",
        arc: "B2",
        name: "Wanted: Ugohr",
        description: "-WANTED!- Wanted: Ugohr, a green-colored shelling, last spotted on Baptiste Hill. One reported case of injury arising from contact with said beast. Payment to be made by injured party. -Jylland Defenders of the Peace",
        rank: 8,
        fee: 200,
        questType: "Story Battle",
        canDispatch: false,
        canCancel: false,
        members: 6,
        days: undefined,
        region: "Baptiste Hill",
        prerequisite: "You Say Tomato; visit Camoa",
        requiredTalents: {
            negotiation: 0,
            aptitude: 0,
            teamwork: 0,
            adaptability: 0,
        },
        objective: "Defeat Ugohr!",
        law: "Forbidden: Restoring MP – Actions that restore MP are forbidden.",
        enemies: [
            {
                name: "Ugohr",
                job: "Great Tortoise",
                quantity: 1,
                notes: "Ugohr has high physical Defense and can Counter melee attacks. Attack from behind or use spells.",
            },
            {
                name: "Randomized Name",
                job: "Wolf",
                quantity: 2,
                notes: "Intercept the Wolves before they reach your healer.",
            },
            {
                name: "Randomized Name",
                job: "Cockatrice",
                quantity: 2,
                notes: "Peck hits hard. Finish each Cockatrice before it reaches critical HP and gets a quick turn from Quicken.",
            },
        ],
        strategy: [
            "Go to Baptiste Hill after accepting the hunt. Defeat the Wolves and Cockatrices first for extra Loot and EXP, or defeat Ugohr right away to end the fight quickly.",
            "Finish the Cockatrices with strong hits so Quicken doesn’t give them an extra turn at critical HP. Save MP for the spells you need most. The Law forbids restoring MP, so don’t use Ethers.",
            "Surround Ugohr with fighters, then attack from behind or use ranged attacks and spells from safety. Return to Camoa after the fight, then follow the new road through the Bisga Greenlands to Graszton.",
        ],
        rewards: {
            gil: 1650,
            cp: 16,
            loot: "Healing Water ×4, Holy Stone ×3, Moonwood ×3"
        },
        tags: ["story", "mark", "boss"]
    },
    {
        id: "B2-06",
        arc: "B2",
        name: "Wanted: Gilmunto",
        description: "-WANTED!- Wanted: Gilmunto, possibly a variant strain of nidhogg, known to lurk in the foothills of the Aldanna Range. Vicious and violent, should be considered dangerous in the extreme! Those without faith in their sword arm, give this one wide berth. -Jylland Defenders of the Peace",
        rank: 12,
        fee: 300,
        questType: "Story Battle",
        canDispatch: false,
        canCancel: false,
        members: 6,
        days: undefined,
        region: "The Aldanna Range",
        prerequisite: "Wanted: Ugohr; visit Graszton",
        requiredTalents: {
            negotiation: 0,
            aptitude: 0,
            teamwork: 0,
            adaptability: 0,
        },
        objective: "Defeat Gilmunto!",
        law: "Forbidden: Fire – Weapons and abilities that deal fire damage are forbidden.",
        enemies: [
            {
                name: "Gilmunto",
                job: "Asp",
                quantity: 1,
                notes: "Gilmunto can hurt several units at once. Keep the clan spread out and heal wounded allies before it acts.",
            },
            {
                name: "Randomized Name",
                job: "Worgen",
                quantity: 2,
                notes: "These fast enemies can reach your mages early. Defeat them first.",
            },
            {
                name: "Randomized Name",
                job: "Yellow Jelly",
                quantity: 1,
                notes: "Absorbs Lightning; remove after the Worgens with non-lightning attacks.",
            },
            {
                name: "Randomized Name",
                job: "Thunder Drake",
                quantity: 1,
                notes: "Absorbs Lightning and punishes clustered allies with lightning area attacks. Clear before Gilmunto.",
            },
        ],
        strategy: [
            "Accept Wanted: Gilmunto at the Graszton pub and travel through the Galerria Deep to the Aldanna Range. Take out the Worgens first so they can’t reach your mages.",
            "The Yellow Jelly and Thunder Drake absorb lightning, and the Law forbids fire. Use ice, water, or physical attacks instead.",
            "Spread out and use Protect, Shell, and healing to survive the Thunder Drake’s and Gilmunto’s wide attacks. When the other enemies are gone, focus on Gilmunto to end the fight. Visit Cid in Graszton afterward.",
        ],
        rewards: {
            gil: 1330,
            cp: 24,
            loot: "Succulent Fruit ×3, Storm Stone ×5, Quality Pelt ×2"
        },
        tags: ["story", "mark", "difficulty-spike"]
    },
    {
        id: "B2-11",
        arc: "B2",
        name: "Now That's a Fire!",
        description: "Zedlei Forest has been bombed! Looking for a clan to rid our woods of an infestation of bombs! With auction season upon us, who doesn't want a few more clan points in the bank? -Society for Woodland Preservation",
        rank: 14,
        fee: 300,
        questType: "Story Battle",
        canDispatch: false,
        canCancel: false,
        members: 6,
        days: undefined,
        region: "Zedlei Forest",
        prerequisite: "Wanted: Gilmunto",
        requiredTalents: {
            negotiation: 0,
            aptitude: 0,
            teamwork: 0,
            adaptability: 0,
        },
        objective: "Defeat all Foes!",
        law: "Forbidden: Restoring MP – Actions that restore MP are forbidden.",
        enemies: [
            {
                name: "Randomized Name",
                job: "Bomb",
                quantity: 3,
                notes: "Bombs are weak to ice. One has Critical: Quicken, which can give it an immediate turn to use Self-Destruct when low on HP.",
            },
            {
                name: "Randomized Name",
                job: "Red Marshmallow",
                quantity: 1,
                abilities: { A1: { setId: "metamorphosis", abilityIds: ["unction"] } },
                notes: "This Flan absorbs fire and can inflict Oil with Unction. Use ice or water spells instead.",
            },
            {
                name: "Randomized Name",
                job: "Floating Eye",
                quantity: 2,
                notes: "Gnaw can inflict Poison (watch out for the Sleeping Death challenge); Death Dive is dangerous at critical HP.",
            },
        ],
        strategy: [
            "Take Now That’s a Fire! at the Graszton pub and go to Zedlei Forest. Spread out and finish the Bombs with Blizzard or Blizzara before they get low enough to use Self-Destruct.",
            "Hit the Red Marshmallow with ice or water; fire heals it and the Bombs. If you want to learn Unction, let the Red Marshmallow inflict Oil on a Hume with Learn set.",
            "Use ranged attacks or Poison protection to stop the Floating Eyes from poisoning any clan members for Sleeping Death. Finish them quickly when low on HP so they can’t use Death Dive.",
            "Don’t use Ethers or other ways to restore MP. Use physical attacks between spells. When you win, head to the Auction House in Camoa or Graszton and finish your first auction.",
        ],
        rewards: {
            gil: 2870,
            cp: 28,
            loot: "Platinum ×5, Agathis ×3, Suspect Mushroom ×1"
        },
        tags: ["story", "elemental"]
    },
    {
        id: "B2-16",
        arc: "B2",
        name: "Pearls in the Deep",
        description: "Tis the season: zingu pearl season in the Galerria Deep! All those who wish to go pearl hunting must register by accepting this quest. WARNING: Unregistered pearl hunters will be caught and tried as poachers. -Galerria Jewelers",
        rank: 17,
        fee: 300,
        questType: "Story Battle",
        canDispatch: false,
        canCancel: false,
        members: 6,
        days: undefined,
        region: "The Galerria Deep",
        prerequisite: "Now That's a Fire!; complete an auction",
        requiredTalents: {
            negotiation: 0,
            aptitude: 0,
            teamwork: 0,
            adaptability: 0,
        },
        objective: "Defeat the Lord of the Flowsand!",
        law: "Forbidden: Actions by Nu Mou – Actions by Nu Mou units are forbidden.",
        enemies: [
            {
                name: "Lord of the Flowsand",
                job: "Yowie",
                quantity: 1,
                notes: "The mark — high HP and dangerous Draw In attacks that pull allies into the pit and heal itself. You start with high ground.",
            },
            {
                name: "Randomized Name",
                job: "Antlion",
                quantity: 2,
                notes: "2 initial Antlions (Lv. 13 and Lv. 12) open the fight; KO'ing smaller Antlions triggers reinforcements (Lv. 18 Sandpit / Pit Beast, Lv. 13 & Lv. 11 Antlions).",
            },
        ],
        strategy: [
            "After your first auction, take Pearls in the Deep from the pub and head into the Galerria Deep. Leave Nu Mou out of your team (or have them wait), since the Law forbids them from acting.",
            "The battle opens with 2 Antlions (Lv. 13 and Lv. 12) alongside the Lv. 16 Lord of the Flowsand, and knocking out smaller Antlions triggers reinforcements (including Pit Beasts / Sandpits). Use the starting ledge to control advancing Antlions and focus the Lord with non-Nu Mou ranged attacks such as Aero.",
            "The Lord of the Flowsand uses Draw In to pull allies into the pit, drain their HP, and heal itself. Once you have room to attack safely, focus on the Lord to end the fight.",
        ],
        rewards: {
            gil: 3490,
            cp: 34,
            loot: "Zingu Pearl ×8"
        },
        tags: ["story", "law-gimmick"]
    },
    {
        id: "C3-01",
        arc: "C3",
        name: "Mountain Watch",
        description: "Kuknir Travel is looking for guards to escort touring groups headed for the Rupie Mountains. The Marsa Wayfarers Association has been gaining on them of late. Kuknir want safety as a selling point, most like. -Shink, Pub Patron",
        rank: 20,
        questType: "Story Battle",
        fee: 300,
        region: "The Rupie Mountains",
        objective: "Defeat Ewen!",
        law: "Ice: weapons and abilities that use ice are forbidden.",
        enemies: [
            {
                name: "Ewen",
                job: "Nightfall",
                quantity: 1,
                notes: "Unique unobtainable class (advanced Ninja variant). Removes the judge from the battlefield — no clan privilege, no unit revival."
            },
            {
                name: "Randomized Name",
                job: "Ninja",
                quantity: 1,
                notes: "Fast physical/status attacker. Dangerous if left free after Ewen removes revival.",
            },
            {
                name: "Randomized Name",
                job: "Assassin",
                quantity: 1,
                notes: "Instant-KO/status threat. Keep away from healers and disable or defeat early.",
            },
            {
                name: "Randomized Name",
                job: "Sniper",
                quantity: 1,
                notes: "Long-range backline threat. Break line of sight or eliminate before it picks off fragile units.",
            },
            {
                name: "Randomized Name",
                job: "Time Mage",
                quantity: 1,
                notes: "Haste/Slow support. Remove if it starts controlling the turn economy.",
            },
        ],
        strategy: [
            "Visit Cid in Graszton, then take Mountain Watch at the pub and go to the Rupie Mountains. Get your healing ready before the fight: Ewen sends the Judge away, so you can’t revive fallen allies in this battle.",
            "Stop the Assassin from reaching your healers and take out the Time Mage before it can cast Haste. Watch out for Throw from Ewen or the Ninja and stay out of the Sniper’s range.",
            "Defeat Ewen to win the fight. Return to Graszton, speak with Cid, then head to Moorabella to have the jewelry appraised.",
        ],
        rewards: {
            gil: 2450,
            cp: 40,
            loot: "Gemsteel ×3, Spiral Incisor ×3"
        },
        tags: ["story", "mountain"]
    },
    {
        id: "C3-06",
        arc: "C3",
        name: "Grounded!",
        description: "Airship malfunction due to mechanical sabotage and inspections resulting from same have grounded our regular flight to Fluorgis. The party or parties responsible have yet to be apprehended. Calling all clans to aid us! -Moorabella Aerodrome Security",
        rank: 21,
        questType: "Story Battle",
        fee: 400,
        region: "Moorabella",
        objective: "Defeat Genius Ed!",
        law: "Harming the Weak: actions that damage a lower-level unit are forbidden.",
        enemies: [
            {
                name: "Genius Ed",
                job: "Sage",
                quantity: 1,
                notes: "Mark target. Sage magick is dangerous, but support units can make him much harder to finish.",
            },
            {
                name: "Randomized Name",
                job: "Time Mage",
                quantity: 1,
                notes: "Uses time magick to slow your party or speed enemy turns. High priority.",
            },
            {
                name: "Randomized Name",
                job: "Berserker",
                quantity: 1,
                notes: "Melee bruiser. Isolate it so it cannot rampage through healers.",
            },
            {
                name: "Randomized Name",
                job: "Fusilier",
                quantity: 1,
                notes: "Gun user with long reach. Close distance quickly or counter with your own ranged unit.",
            },
            {
                name: "Randomized Name",
                job: "White Mage",
                quantity: 1,
                notes: "Healer. Defeat early so Genius Ed and the frontline cannot recover.",
            },
        ],
        strategy: [
            "Accept Grounded! at the Moorabella pub and head to the Aerodrome. Vaan fights on your side as a guest.",
            "Check the targets’ levels before you attack. To obey Harming the Weak, your attacker has to be the same level as or lower than anyone they damage.",
            "Defeat the White Mage early to stop enemy healing and the Time Mage to stop Slow and Haste. Then go after Genius Ed, the only enemy you have to defeat. You can take the airship to Fluorgis after the fight.",
        ],
        rewards: {
            gil: 4780,
            cp: 42,
            loot: "Aqua Galac ×2, Red Geeps ×2"
        },
        tags: ["story", "law-gimmick", "city"]
    },
    {
        id: "C3-11",
        arc: "C3",
        name: "Rumors Abound",
        description: "Rumors whisper of an unimaginable treasure sleeping deep within Tramdine Fens. Some say it is the Dozen-and-One Knights of Aisen's hoard, others that it is a cache of Rozarrian wealth... Whets the palate, does it not? Well? In the mood for a treasure hunt? -Kanaq, Pub Regular *No evidence has been found to support above rumors. -The Management",
        rank: 22,
        questType: "Story Battle",
        fee: 400,
        region: "Tramdine Fens",
        objective: "Defeat all Foes!",
        law: "Copycat: using the same action as the preceding unit is forbidden.",
        enemies: [
            {
                name: "Randomized Name",
                job: "Wraith",
                quantity: 1,
                notes: "Has Critical: Vanish — if brought to critical HP rather than killed outright, it turns invisible and can summon more undead to the battlefield."
            },
            {
                name: "Randomized Name",
                job: "Ghost",
                quantity: 2,
                notes: "Ghosts have Sleep Touch and Silence Touch and may summon more undead if left unchecked."
            },
            {
                name: "Randomized Name",
                job: "Floating Eye",
                quantity: 2,
                notes: "Confusion and nuisance pressure. Clear before they create friendly-fire problems under Copycat.",
            },
            {
                name: "Randomized Name",
                job: "Zombie",
                quantity: 1,
                notes: "Undead support. Can drain HP to heal itself; finish with Phoenix Down or Exorcise to stop it from returning.",
            },
        ],
        strategy: [
            "Take Rumors Abound at the Fluorgis pub and head into Tramdine Fens. Under Copycat, don’t use the same command as the unit that just acted. Moving or waiting doesn’t reset the last command.",
            "Take out the Wraith with a strong hit before Critical: Vanish lets it hide and summon more undead. Keep your allies spread out and go after the Floating Eyes before they can cause Confuse.",
            "Finish off the Ghosts and Zombie with healing magick or Holy attacks. Use Exorcise on tombstones to stop the undead from getting back up. Skip Phoenix Downs if you’re going for Evil Dead.",
        ],
        rewards: {
            gil: 2770,
            cp: 44,
            loot: "Rainbow Thread ×1, Pink Tail ×2"
        },
        tags: ["story", "swamp", "law-gimmick"]
    },
    {
        id: "C3-16",
        arc: "C3",
        name: "Sleepless Nights",
        description: "My dreams have been troubled of late. It started the night after my visit to Nazan Mines. I cannot sleep, my arms and legs are leaden, and even plump Bisga game- hen tastes like ash. They say a creature within the mines weaves ill-omened dreams. I fear...I fear I may be a victim. Please, stop it before I go mad. -Dabool, Geologist",
        rank: 24,
        questType: "Story Battle",
        fee: 400,
        region: "Nazan Mines",
        objective: "Defeat the Oversoul!",
        law: "Debuffs: actions that inflict debuffs are forbidden.",
        enemies: [
            {
                name: "Oversoul",
                job: "Oversoul",
                quantity: 1,
                notes: "Mark target. Save burst damage for it after the undead escorts are controlled.",
            },
            {
                name: "Randomized Name",
                job: "Wraith",
                quantity: 2,
                notes: "Undead support. Can prolong the fight if not permanently finished with anti-undead tools.",
            },
            {
                name: "Randomized Name",
                job: "Bloody Orb",
                quantity: 1,
                notes: "Fast, fragile escort. Clear first to reduce immediate pressure.",
            },
            {
                name: "Randomized Name",
                job: "Zombie",
                quantity: 1,
                notes: "Undead support. Use Cure damage and Phoenix Down or Exorcise to keep it down.",
            },
        ],
        strategy: [
            "Take Sleepless Nights at the pub and go to Nazan Mines. Defeat the Bloody Orb first, then deal with the Wraiths and Zombie if they block your way to the Oversoul.",
            "Use Holy, healing magick, or Exorcise against the undead. The Law forbids debuffs, so don’t use attacks that inflict harmful status effects. Use items and abilities that cost no MP if you want the Nightmares achievement.",
            "Defeat the Oversoul to finish the mission. Head back to Fluorgis to look for Making Music.",
        ],
        rewards: {
            gil: 3780,
            cp: 48,
            loot: "Crusader Tonic ×3"
        },
        tags: ["story", "undead", "boss"]
    },
    {
        id: "D4-01",
        arc: "D4",
        name: "Making Music",
        description: "The timber of the strawood trees growing near Fluorgis makes the best instruments, kupo! You'll get some for me, won't you, kupo? Oh, thank you! Thank you! -Hurdy, Itinerant Bard *Oh, if you find some flutegrass too, that'd be awful nifty, kupo!",
        rank: 27,
        questType: "Story Battle",
        fee: 400,
        region: "Aisenfield",
        objective: "Defeat the Alchemist!",
        law: "Harming Females: actions that harm viera or gria are forbidden.",
        enemies: [
            {
                name: "Randomized Name",
                job: "Alchemist",
                quantity: 1,
                notes: "Has Astra, Rasp, and the Beastmaster ability to control the Headless golems on the field."
            },
            {
                name: "Randomized Name",
                job: "Raptor",
                quantity: 1,
                notes: "The only female enemy on the field — cannot be harmed under the active law. Uses Power Crush, Mind Crush, and Speed Crush."
            },
            {
                name: "Randomized Name",
                job: "Ranger",
                quantity: 1,
                notes: "Uses Sten Needle, Leech (drains HP and MP), and Mirror Items (reverses an item's effect, e.g. turning healing items into damage)."
            },
            {
                name: "Randomized Name",
                job: "Headless",
                quantity: 2,
                notes: "Golem-type enemies (Mark 8/9) that the Alchemist can control via Beastmaster; weak to Wind."
            },
        ],
        strategy: [
            "Save before you start Making Music. After accepting it, check Sant D'alsa Bluff in the Zegrots Stones for the Flutegrass battle (ME-08). If it isn’t there yet, win the Aisenfield fight and go straight to Sant D'alsa Bluff before crafting his instrument. Turning Making Music in to Hurdy in Fluorgis permanently locks out ME-08 and Flutegrass (and crafting Brilliant Theorbo with your sole Strawood also blocks making Shining Lute).",
            "In Aisenfield, you only need to defeat the Alchemist. Don’t damage the Gria Raptor, even with attacks aimed at nearby enemies: that breaks Harming Females. Watch for the Ranger’s traps and Mirror Items, which reverses item effects. Finish the Alchemist before the Ranger sets two traps to earn I Activate My Trap Card!",
            "Hurdy’s Request has two recipes, but you only get one Strawood. Shining Lute uses Flutegrass and teaches Magick Ballad; Brilliant Theorbo uses Spiral Vine. You can also win Shining Lute from The Rivalry of the Rupies (D1-07), or Brilliant Theorbo from Bonga Bugle - Mistleaf (E1-04: rounds 1–3, or 0–2 stopwatch ticks on the turn bar, award Nirvana; wait until the 3rd stopwatch tick passes and finish in rounds 4–5 — aim for round 4, as the exact upper cutoff past round 5 is not confirmed) or as a backup by drawing Special Rank A at the Luck-Stick Trader (ME-44) in Fluorgis.",
        ],
        rewards: {
            gil: 4730,
            cp: 54,
            loot: "Emperor Scale ×2, Star Fragments ×3"
        },
        notes: "Keep your save from before Aisenfield until you have Flutegrass. The ME-08 battle is your only chance to get it.",
        tags: ["story", "law-gimmick"]
    },
    {
        id: "D4-06",
        arc: "D4",
        name: "Seeking the Stone",
        description: "I search for a piece of magicite the color of silver. I'm sure it was in my laboratory just the other day... Please, if you know something-anything at all-let me know. My laboratory is in the Bisga Greenlands. -Narph, Magick Akademy Scholar",
        rank: 29,
        questType: "Story Battle",
        fee: 400,
        region: "The Bisga Greenlands",
        objective: "Defeat all Foes!",
        law: "Targeting All Units: actions that hit all units at once are forbidden.",
        enemies: [
            {
                name: "Narph",
                job: "Scholar",
                quantity: 1,
                notes: "Armed with Earth, Rime (ice), and Thunder Tomes for versatile elemental damage."
            },
            {
                name: "Randomized Name",
                job: "Paladin",
                quantity: 1,
                notes: "Uses Cover to protect adjacent allies — position carefully to avoid wasted damage."
            },
            {
                name: "Randomized Name",
                job: "Dragoon",
                quantity: 1,
                notes: "Uses Jump, Lancet, and Thunder Breath."
            },
            {
                name: "Randomized Name",
                job: "Ranger",
                quantity: 1,
                notes: "Uses Sten Needle, Love Potion, and Silence Gas — can silence your casters."
            },
            {
                name: "Randomized Name",
                job: "Hunter",
                quantity: 1,
                notes: "Hume Hunter with Sonic Boom and Rend MP — can drain your MP pool."
            },
            {
                name: "Randomized Name",
                job: "Hunter",
                quantity: 1,
                notes: "Gria Hunter with Vitals Shot — can deal disproportionate burst damage."
            },
        ],
        strategy: [
            "Take Seeking the Stone at the pub, then head to Narph’s laboratory in the Bisga Greenlands. Bring abilities that hit one target or a small area; the Law only forbids attacks that target every unit at once.",
            "Separate Narph from the Paladin so Cover can’t block your attacks. Watch for Silence Gas from the Ranger and Rend MP and Vitals Shot from the Hunters.",
            "Defeat the entire group. Afterward, visit any town, then head back to Fluorgis to see Hurdy again.",
        ],
        rewards: {
            gil: 5480,
            cp: 58,
            loot: "Einherjarium ×2, Adamantite ×5"
        },
        tags: ["story", "aoe-restriction"]
    },
    {
        id: "D4-11",
        arc: "D4",
        name: "Wanted: Sky Pirate Vaan",
        description: "Apprehend the sky pirates Vaan and Penelo! Those scurvy scum of the skies infiltrated the Beltorey Manse and made an attempt on the baron's life. A commensurate reward is promised the one who can bring them in. -House Beltorey",
        rank: 32,
        questType: "Story Battle",
        fee: 500,
        region: "The Rupie Mountains",
        objective: "Defeat all Foes while Defending the Sky Pirates!",
        law: "Not Moving 1 Tile: each unit must move exactly one tile before ending its turn.",
        enemies: [
            {
                name: "Randomized Name",
                job: "Lanista",
                quantity: 1,
                notes: "Uses Souleater and Charge! — high-damage abilities."
            },
            {
                name: "Randomized Name",
                job: "Berserker",
                quantity: 1,
                notes: "Uses Hone Senses, Furore, and Smite of Rage."
            },
            {
                name: "Randomized Name",
                job: "Ranger",
                quantity: 1,
                notes: "Uses Mirror Items, Sten Needle, and Leech — Mirror Items is especially dangerous."
            },
            {
                name: "Randomized Name",
                job: "Gladiator",
                quantity: 1,
                notes: "The primary threat — uses Rush and Thunder Assault. Can deal 200+ damage in a single attack."
            },
            {
                name: "Randomized Name",
                job: "Bishop",
                quantity: 1,
                notes: "Uses Cure, Water, and Dispel — sustains the enemy team."
            },
        ],
        strategy: [   ],
        rewards: {
            gil: 5040,
            cp: 64,
            loot: "Stormsoul Crystal ×2, Gemsteel ×4"
        },
        tags: ["story", "guest-fight", "law-gimmick"]
    },
    {
        id: "D4-16",
        arc: "D4",
        name: "A Request",
        description: "For Clan Gully, a request. I must speak with you. I await in the Ruins of Delgantua. P.S. I trust you enjoyed my gift?",
        rank: 34,
        questType: "Story Battle",
        fee: 500,
        region: "The Ruins of Delgantua",
        objective: "Phase 1: Defeat Illua! Phase 2: Defeat the Neukhia!",
        law: "Phase 1: Being Robbed (Judge banished at battle start). Phase 2: Opportunity Commands.",
        enemies: [
            {
                name: "Illua",
                job: "Nightshade",
                quantity: 1,
                notes: "Phase 1 — Ruins of Delgantua boss. Banishes the Judge at Turn 0 (no clan privilege or unit revival), uses Dimensional Rift (cuts HP by 75%), and has Reflex to evade basic attacks."
            },
            {
                name: "Ewen",
                job: "Nightfall",
                quantity: 1,
                notes: "Phase 1 — Uses Throw, Unspell, and Dual Wield for devastating physical combos."
            },
            {
                name: "Randomized Name",
                job: "Elementalist",
                quantity: 1,
                notes: "Phase 1 — Uses Fire Whip, Boulder Crush, and Sliprain for wide elemental coverage."
            },
            {
                name: "Randomized Name",
                job: "Spellblade",
                quantity: 1,
                notes: "Phase 1 — Viera Spellblade with Poison Blade, Sleep Blade, and debilitating status weapon attacks."
            },
            {
                name: "Randomized Name",
                job: "Seer",
                quantity: 1,
                notes: "Phase 1 — Support caster adding healing and Magick Frenzy pressure."
            },
            {
                name: "Randomized Name",
                job: "Illusionist",
                quantity: 1,
                notes: "Phase 1 — Party-wide elemental magick threat across the ruins."
            },
            {
                name: "Neukhia Pod",
                job: "Neukhia Pod",
                quantity: 1,
                notes: "Phase 2 — Zellea / The Rift boss. Uses Consumption, White Hole, Syphonja, Apocalypse, and Catastrophe."
            },
            {
                name: "Randomized Name",
                job: "Plague",
                quantity: 2,
                notes: "Phase 2 — Initial Rift escorts; defeated monsters are replaced by Behemoths or Sprites, so contain/disable rather than grinding."
            },
        ],
        strategy: [
            "Phase 1 (Delgantua): Prepare for both fights before leaving town. Illua banishes the Judge before anyone acts. Phoenix Down and Raise won’t work, but Reraise will. Use skills or spells to get around Reflex, and spread out your healers so Dimensional Rift doesn’t cut all their HP by 75% at once. Watch for Ewen’s Dual Wield.",
            "Phase 2 (Zellea): The Judge returns and the Law bans Opportunity Commands, but you can still use Charge. Charge every lit purple spot to fire the cannon. When new spots light up, charge those too. Fire the cannon four times before defeating Neukhia Pod for Fire The Cannon! Otherwise, you can defeat the Pod right away to win.",
            "After the second fight, use the east gate crystal to return to Lezaford’s cottage. Visit any town and check the pub for I’ve Been Had, Kupo! (D4-07), which gives you Ezel’s card, and Hunted (B5-03).",
        ],
        rewards: {
            gil: 6550,
            cp: 68,
            loot: "Crusader Tonic ×1"
        },
        tags: ["story", "multi-battle", "boss", "law-gimmick"]
    },
    {
        id: "E5-01",
        arc: "E5",
        name: "The Dig",
        description: "It's the 410th Goug Mines Salvage Run! Ancient machineries lie in the dark depths below Goug, and we're going to dig 'em up, kupo! You never know what you might find, kupo! -Goug Machinists Alliance",
        rank: 37,
        questType: "Story Battle",
        fee: 500,
        region: "Goug",
        objective: "Defeat all Foes!",
        law: "Fire, Ice, Lightning: actions and weapons that use fire, ice, or lightning are forbidden.",
        enemies: [
            {
                name: "Randomized Name",
                job: "Mooglebane",
                quantity: 4,
                notes: "Powerful beast-type enemies with high attack. Despite the name, they damage all races equally."
            },
            {
                name: "Randomized Name",
                job: "Red Chocobo",
                quantity: 1,
                notes: "Uses Choco Meteor — a powerful non-elemental spell."
            },
            {
                name: "Randomized Name",
                job: "Black Chocobo",
                quantity: 1,
                notes: "Uses Choco Flame — a fire-elemental attack (note: law bans your fire use, not theirs)."
            },
        ],
        strategy: [    ],
        rewards: {
            gil: 7580,
            cp: 74,
            loot: "Orichalcum ×1, Hurdy-gurdy ×1"
        },
        tags: ["story", "elemental-ban"]
    },
    {
        id: "E5-06",
        arc: "E5",
        name: "Through Another’s Eyes",
        description: "Monsters have settled in to the area around the ancient stone heads of Kthili Sands. Not only are our surveys being delayed, I fear there may be nothing left to survey if those monsters have their way with the ruins! Please, somebody, rid us of them! -Rothwall, Archaeologikal Survey Team",
        rank: 40,
        questType: "Story Battle",
        fee: 500,
        region: "Kthili Sands",
        objective: "Bring Adelle Back to her Senses!",
        law: "Ranged Weapons: attacks with bows, greatbows, guns, hand-cannons, and cards are forbidden.",
        enemies: [
            {
                name: "Adelle",
                job: "Heritor",
                quantity: 1,
                notes: "Unique class available only to Adelle. Move Luso adjacent and Talk on 3 turns, OR KO Adelle directly — both clear the battle with no permanent party loss."
            },
            {
                name: "Randomized Name",
                job: "Thunder Drake",
                quantity: 1,
                notes: "Priority monster target; elemental attacks with Geomancy hit hard."
            },
            {
                name: "Randomized Name",
                job: "Zaghnal",
                quantity: 2,
                notes: "Monster pressure while Luso moves into talk range."
            },
            {
                name: "Randomized Name",
                job: "Pit Beast",
                quantity: 2,
                notes: "Monster pressure while Luso talks Adelle back to her senses."
            },
        ],
        strategy: [    ],
        rewards: {
            gil: 9100,
            cp: 80,
            loot: "Orichalcum ×1"
        },
        tags: ["story", "desert", "ranged-ban"]
    },
    {
        id: "E5-11",
        arc: "E5",
        name: "Pirate Problems",
        description: "\"Lord Eden, was it? Heard you're in possession of that rarest of treasures, the 'Black Cat,' and we're coming to Camoa for it! See you soon! Swiftest of the Sky Pirates, Vaan & Penelo\" Wanted: Someone to deal with sky pirates. -Fohgginus Eden",
        rank: 46,
        questType: "Story Battle",
        fee: 500,
        region: "Camoa",
        objective: "Defeat Vaan...!?",
        law: "Harming Bangaa: actions that harm bangaa are forbidden.",
        enemies: [
            {
                name: "Van",
                job: "Sky Pirate",
                quantity: 1,
                notes: "The mark — an impostor posing as Vaan. Despite the law name, Van himself is not Bangaa."
            },
            {
                name: "Randomized Name",
                job: "Cannoneer",
                race: "Bangaa",
                quantity: 1,
                notes: "Do not harm if preserving the law; otherwise the Harming Bangaa law fails."
            },
            {
                name: "Randomized Name",
                job: "Fighter",
                quantity: 1,
                notes: "Near the starting position; remove early to prevent flank pressure."
            },
            {
                name: "Randomized Name",
                job: "Ravager",
                quantity: 1,
                notes: "Early flank pressure near the starting side."
            },
            {
                name: "Randomized Name",
                job: "Sniper",
                quantity: 1,
                notes: "Can break weapons; high priority if not rushing Van."
            },
            {
                name: "Penelo",
                job: "Dancer",
                quantity: 1,
                notes: "Impostor companion; can be ignored if rushing the mark."
            },
        ],
        strategy: [
            "Take Pirate Problems at the Camoa pub. Don’t hit the Bangaa Cannoneer, even with an area attack or a counter, if you want to obey Harming Bangaa.",
            "Go straight for Van if you can. Defeat the Sniper if you need more time, since it can break weapons. Defeat Van in three hits or fewer for Imposter Domination.",
            "Before taking on The Ritual (E5-16), clear I’ve Been Had, Kupo! (D4-07) to get Ezel’s card. During The Ritual, leave the male Time Mage and Arcanist unharmed to earn My Judge!",
        ],
        rewards: {
            gil: 10470,
            cp: 92,
            loot: "Scarletite ×1"
        },
        tags: ["story", "law-gimmick", "sky-pirates"]
    },
    {
        id: "E5-16",
        arc: "E5",
        name: "The Ritual",
        description: "At last, the day when all my dreams shall know fruition is nigh! Just a few finishing touches remain. I trust you'll be on hand to celebrate? I'll be waiting at the ruins. -Illua",
        rank: 47,
        questType: "Story Battle",
        fee: 500,
        region: "The Ruins of Delgantua",
        objective: "Defeat Illua!",
        law: "Harming Males: actions that harm male units are forbidden.",
        enemies: [
            {
                name: "Illua",
                job: "Nightshade",
                quantity: 1,
                notes: "Final boss of the main arc. Very fast, hits extremely hard, and banishes the Judge on Turn 0 unless D4-07 (I've Been Had, Kupo!) was cleared first."
            },
            {
                name: "Randomized Name",
                job: "Red Mage",
                quantity: 1,
                notes: "Viera support caster with Doublecast and elemental/healing coverage."
            },
            {
                name: "Randomized Name",
                job: "Summoner",
                quantity: 1,
                notes: "Viera summon caster providing wide-area magick and Phoenix support."
            },
            {
                name: "Randomized Name",
                job: "Time Mage",
                quantity: 1,
                notes: "Male support caster protected if Harming Males remains active; provides Haste and Quick support."
            },
            {
                name: "Randomized Name",
                job: "Arcanist",
                quantity: 1,
                notes: "Male support caster protected if Harming Males remains active; uses Graviga and arcane pressure."
            },
        ],
        strategy: [
            "Before entering The Ritual, clear I’ve Been Had, Kupo! (D4-07) to get Ezel’s card. It automatically keeps Illua from banishing the Judge at the start. To earn My Judge!, also obey Harming Males until you win; you can still play D4-07 later, but you can’t repeat The Ritual.",
            "Take the left side toward Illua and don’t damage the male Time Mage or Arcanist. You can attack the Red Mage and Summoner. Spread out against Dimensional Rift and use accurate skills or spells against Illua’s high Evasion.",
            "Save when you reach the Zellea map after the fight. If you need to shop or finish side quests, leave by the west gate crystal to Lezaford’s cottage before entering the finale marker.",
        ],
        rewards: {
            gil: 9870,
            cp: 94,
            loot: "Prime Pelt ×1"
        },
        tags: ["story", "finale", "boss"]
    },
    {
        id: "EX-01",
        arc: "EX",
        name: "The Two Grimoires",
        description: "In Zellea, the Grimoire of the Rift empowers Illua for a final confrontation as monsters emerge from the field crystals.",
        rank: 48,
        region: "Zellea, the Forbidden Land",
        questType: "Finale Battle",
        objective: "Defeat Illua!",
        law: "Buffs: abilities and actions that raise stats or apply positive status effects are forbidden.",
        enemies: [
            {
                name: "Illua",
                job: "Nightshade",
                quantity: 1,
                notes: "Powered up by the Grimoire of the Rift. Uses Sheol (mass status swing); defeating her ends EX-01 and transitions straight into EX-02 with no town break."
            },
            {
                name: "Randomized Name",
                job: "Behemoth",
                quantity: 2,
                notes: "Initial Zellea spawns alongside Illua; additional monsters emerge from field crystals (finite, not infinite)."
            },
        ],
        strategy: [
            "Prepare for both fights and keep a separate save before entering the Zellea marker. There’s no shop or map break between EX-01 and EX-02.",
            "Use direct healing and status protection from Ribbon or Orb of Minwu. Don’t cast Haste, Protect, Shell, or Reraise under Forbidden: Buffs. Ninja Tabi boosts Move; Jump 5, Gria flight, or Faerie Shoes lets you take the shortcut across the high ground.",
            "Open the treasure chest and obey Forbidden: Buffs before defeating Illua for The End? on your first clear. The crystals can spawn only a limited number of monsters, and defeating Illua ends the fight immediately.",
        ],
        rewards: {
            gil: 0,
            cp: 0,
            loot: "Story progression; transitions directly into EX-02 (From the Rift).",
        },
        tags: ["story", "finale", "boss", "ex-mission"],
    },
    {
        id: "EX-02",
        arc: "EX",
        name: "From the Rift",
        description: "Clan Gully faces all three parts of Neukhia at once: the teleporting Wisp, the attacking Pod, and the central Core.",
        rank: 49,
        region: "Zellea, the Forbidden Land (The Rift)",
        questType: "Finale Battle",
        objective: "Defeat the Neukhia!",
        law: "Reaction Abilities: abilities that trigger as reactions are forbidden.",
        enemies: [
            {
                name: "Neukhia Wisp",
                job: "Neukhia Wisp",
                quantity: 1,
                abilities: {
                    A1: {
                        setId: "abyss",
                        abilityIds: ["apocalypse", "catastrophe", "sanctify-abyss"],
                    },
                },
                notes: "Concurrent component (also casts Dispelja and Punishing Ray). Teleports between left, center, and right stone rings when hit; protects the Core until destroyed."
            },
            {
                name: "Neukhia Pod",
                job: "Neukhia Pod",
                quantity: 1,
                abilities: {
                    A1: {
                        setId: "abyss",
                        abilityIds: ["consumption", "white-hole", "syphonja", "apocalypse", "catastrophe"],
                    },
                    A2: {
                        setId: "elimination",
                        abilityIds: ["telega"],
                    },
                },
                notes: "Concurrent component. Drains MP with Syphonja and pulls targets with Telega; can be destroyed first or in parallel with the Wisp to open easier access up the right side."
            },
            {
                name: "Neukhia Core",
                job: "Neukhia Core",
                quantity: 1,
                abilities: {
                    A1: {
                        setId: "abyss",
                        abilityIds: ["rewind"],
                    },
                },
                notes: "Concurrent component (also casts Restoration Ray / Charge Ray while Wisp lives, then Gigadust / Punishing Ray / Grand Cross). Vulnerable once the Wisp falls; when Rewind lights stones, send nearby units to interact and drain their energy before Grand Cross."
            },
        ],
        strategy: [
            "Unequip Reaction Abilities before entering to follow the Law. Bring direct healing and gear that blocks harmful status effects.",
            "Spread your attackers across the left, center, and right stone rings to chase the teleporting Wisp. The Wisp protects the Core until it falls. You can destroy the Pod first or attack both at once: taking out the Pod stops Syphonja and Telega and opens the right path. For All or Nothing, destroy both before the Core.",
            "When Rewind lights the dark crystals, move next to them and take their energy before Grand Cross hits allies near lit stones. Use physical, Holy, or non-elemental attacks to finish the Core. After the credits, save GAME COMPLETE on your current slot and reload to open postgame quests.",
        ],
        rewards: {
            gil: 0,
            cp: 0,
            loot: "Completion of the main story and access to post-game content.",
        },
        tags: ["story", "finale", "boss", "ex-mission"],
    }
];
