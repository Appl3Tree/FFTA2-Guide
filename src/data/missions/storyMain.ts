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
                notes: "Boss target. Territorial Marking creates pressure while the smaller Cockatrices interfere.",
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
                notes: "Support birds. Clear them only when they threaten your healer or block safe attacks on Klesta.",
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
        strategy: [      ],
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
                notes: "Fast melee beasts with Fangs. Body-block them so they cannot dive onto your healer or mage.",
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
                notes: "Goblin attacker with Geomancy passive. Lower priority than the Wolves unless it blocks your formation.",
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
        strategy: [      ],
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
                notes: "Buffs with 100% Wool (Protect/Shell) when given free turns.",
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
                notes: "Priority melee threat with high physical damage. Remove early.",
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
                notes: "Area spell threat that forces your squad to spread out until defeated.",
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
            "Prioritize the White Monk and Black Mage first so the bandits cannot surround or nuke your casters.",
            "Use non-ice offensive options; keep any ice mages on Fire, Thunder, or support duties.",
            "Once the support bandits are thinned out, focus down Kidd and watch for Steal Gil."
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
                notes: "Strongest enemy on the field. Hits harder and spreads status pressure; clean it up once the Deadly Nightshades fall.",
            },
        ],
        strategy: [
            "Adelle joins as a guest Thief alongside Cid, giving your clan extra bodies to control the map.",
            "Clear the four Deadly Nightshades ('tomatoes') first — three start on the right side and go down quickly.",
            "Both the Deadly Nightshades and the Alraune can inflict Blind and Silence, so keep Esuna or curative items ready.",
            "Grab the treasure chest on the lower right with a fast unit before ending the battle.",
            "Finish the Alraune last and avoid all lightning-element weapons and abilities under the law."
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
                notes: "The mark — a giant Great Tortoise with high physical defense and Counter. Flank from behind or hit with magick.",
            },
            {
                name: "Randomized Name",
                job: "Wolf",
                quantity: 2,
                notes: "Fast melee beasts; intercept them from behind before they reach your healer.",
            },
            {
                name: "Randomized Name",
                job: "Cockatrice",
                quantity: 2,
                notes: "Priority support foes — their Peck hits hard and they gain Quicken at critical HP, so finish them cleanly.",
            },
        ],
        strategy: [
            "You can defeat all enemies for extra loot and EXP, or focus straight on Ugohr to end the mission fast.",
            "Prioritize the Cockatrices early — their Peck hurts and critical-HP Quicken can catch wounded units off guard.",
            "Avoid MP-restoring actions entirely; budget spell casts upfront and lean on items or physical jobs for sustained damage.",
            "Ugohr (the Great Tortoise) is the mark — pin it with melee from behind while ranged and magick units chip away from safety."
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
                notes: "The mark — a durable, high-damage serpent with multi-target attacks. Bring steady healing and save it for last unless rushing.",
            },
            {
                name: "Randomized Name",
                job: "Worgen",
                quantity: 2,
                notes: "Fast wolf-type harassers. Defeat first to protect your backline.",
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
            "Gilmunto is the real threat — an Asp with high attack power and dangerous area pressure.",
            "Worgens act as wolf-type harassers; clear them early to protect your backline.",
            "Both the Yellow Jelly and Thunder Drake absorb lightning, so avoid thunder attacks on them.",
            "Keep your squad spread out and healed before the Thunder Drake or Gilmunto acts.",
            "Fire is banned — rely on ice, water, or physical damage while saving Gilmunto for focused burst.",
            "Bring Protect/Shell to weather the early turns while you pick off the Worgens."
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
                notes: "Fire-elemental Bombs weak to Ice; one carries Critical: Quicken before Self-Destruct, so finish Bombs from above critical HP.",
            },
            {
                name: "Randomized Name",
                job: "Red Marshmallow",
                quantity: 1,
                abilities: { A1: { setId: "metamorphosis", abilityIds: ["unction"] } },
                notes: "Fire-absorbing Flan (not a Bomb). Unction applies Oil (optional Blue Magick if Learn is equipped); hit with Ice or Water spells.",
            },
            {
                name: "Randomized Name",
                job: "Floating Eye",
                quantity: 2,
                notes: "Gnaw can inflict Poison (watch out for the Sleeping Death challenge); Death Dive is dangerous at critical HP.",
            },
        ],
        strategy: [
            "Focus down enemies cleanly from above critical HP — one Bomb has Critical: Quicken before Self-Destruct, so keep units spread and burst with Blizzard/Blizzara.",
            "The Red Marshmallow is a fire-absorbing Flan whose Unction applies Oil (and can heal Bombs with Fire). Hit it with Ice or Water — or let it apply Oil to a Hume with Learn if picking up Unction early.",
            "Floating Eyes can Poison with Gnaw (use ranged burst or status protection if aiming for Sleeping Death) and use Death Dive at critical HP.",
            "MP restoration is forbidden — budget spell casts carefully and lean on physical jobs for sustained output. Afterward, complete the tutorial auction at Camoa or Graszton (20 CP)."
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
                quantity: 3,
                notes: "Support pit beasts that advance from the sands while you pressure the mark.",
            },
        ],
        strategy: [
            "Actions by Nu Mou are forbidden, so bench Nu Mou units (or leave them waiting) and bring non-Nu Mou healers and casters.",
            "The mark, Lord of the Flowsand, uses Draw In to pull units into the pit and drain HP — positioning matters enormously.",
            "You start with the high ground advantage — hold the ledge to punish advancing Antlions and use ranged attacks safely.",
            "Bring a Bishop with Aero or ranged attackers from other races to chip down the Flowsand Lord without relying on Nu Mou.",
            "Once the Antlion pressure is under control, commit everything to the Lord of the Flowsand to end the battle."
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
        strategy: [  ],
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
        strategy: [  ],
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
        strategy: [   ],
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
        strategy: [    ],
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
            "PERMANENT MISSABLE DETOUR (ME-08): Inside Making Music, check Sant D'alsa Bluff (The Zegrots Stones) right after accepting the bill — if the encounter is not there yet, clear the Aisenfield fight and go STRAIGHT to Sant D'alsa Bluff before returning to Fluorgis to turn in Strawood or before crafting Hurdy's Request in the Bazaar.",
            "In Aisenfield, the Alchemist is the only required target. Avoid hitting the protected female Gria Raptor (including splash damage) under Harming Females, watch for the Ranger's traps and Mirror Items (which reverses item effects), and burst the Alchemist early if attempting I Activate My Trap Card!.",
            "One-time Bazaar tradeoff (Hurdy's Request): Only 1 Strawood exists per save, making the two recipes mutually exclusive. Flutegrass is ONLY for Shining Lute (Strawood + Flutegrass, teaches Magick Ballad; another Shining Lute is winnable in D1-07 The Rivalry of the Rupies). Brilliant Theorbo uses Spiral Vine + Strawood (also obtainable by aiming for a round-four clear in E1-04 Bonga Bugle - Mistleaf or drawing Special Rank A in ME-44 The Luck-Stick Trader in Fluorgis)."
        ],
        rewards: {
            gil: 4730,
            cp: 54,
            loot: "Emperor Scale ×2, Star Fragments ×3"
        },
        notes: "Permanent missable warning: keep a save before entering Aisenfield, and clear ME-08 at Sant D'alsa Bluff before returning to turn in Strawood or crafting Hurdy's Request in the Bazaar.",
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
        strategy: [   ],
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
            "Phase 1 (Delgantua): Prepare for both fights before leaving town. Illua banishes the Judge on Turn 0 (no Phoenix Down/Raise revival, though pre-applied Reraise still works). Bypass Illua's Reflex with skills or magick, spread healers against Dimensional Rift (75% HP cut), and watch Ewen's Dual Wield.",
            "Phase 2 (Zellea — Judge returns): Avoid Opportunity Commands under the law (the purple Charge command is legal). Charge ALL currently lit purple points so the magickal cannon fires automatically, then move to the newly randomized lit points and repeat. Trigger FOUR cannon firings (explosions) before defeating Neukhia Pod for the Fire The Cannon! challenge; on a normal clear you can simply defeat the Pod.",
            "After Phase 2, take the east gate crystal → Lezaford's cottage → any town/pub. D4-07 (I've Been Had, Kupo! — grants Ezel's card) and B5-03 (Hunted) open now."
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
        strategy: [      ],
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
            "FIRST-CLEAR WINDOW (My Judge!): Clear D4-07 (I've Been Had, Kupo!) before entering E5-16 so Ezel's card triggers automatically and stops Illua from banishing the Judge on Turn 0, then uphold Harming Males through the fight. (D4-07 itself remains playable afterward for side quests, but E5-16 is a one-shot story quest.)",
            "Advance up the left side to focus Illua directly while leaving the male Time Mage and Arcanist unharmed (the female Red Mage and Summoner are legal targets). Spread against Dimensional Rift and use skills/magick against her high evasion.",
            "After E5-16, Illua warps the clan to Zellea and returns you to the area map — save in your progress slot now! You can still use the west gate crystal to Lezaford's cottage for shops and side quests before entering the Zellea finale marker."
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
            "Prepare gear for BOTH EX-01 and EX-02 before entering the Zellea marker — there is no shop or area-map break between them (keep a pre-finale save, and aim to complete The End? on your first attempt; while the Zellea finale remains replayable on a completed save, RetroAchievements replay eligibility is unverified).",
            "Buffs are forbidden (avoid casting Haste, Protect, Shell, or Reraise) — rely on direct healing and status-immunity gear (Ribbon / Orb of Minwu). Ninja Tabi boosts Move, while Jump 5, flight (Gria), or teleport (Faerie Shoes) lets units take the high-ground shortcut to Illua.",
            "For The End?, open the battlefield treasure chest and uphold Forbidden: Buffs BEFORE defeating Illua. Crystal spawns are finite rather than infinite, but focusing Illua ends the fight immediately."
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
        description: "Clan Gully faces the Neukhia across three concurrent components: a teleporting Wisp, an offensive Pod, and the central Core.",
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
            "All three parts (Wisp, Pod, and Core) are active concurrently. Unequip all reaction abilities before entering to uphold Forbidden: Reaction Abilities, and bring status immunity and direct healing.",
            "Split mobile attackers across the left, center, and right stone rings to chase the teleporting Wisp — the Core stays protected until the Wisp falls. You may destroy the Pod first or in parallel (removing it stops Syphonja/Telega and opens easier right-side access). To earn All or Nothing on your first attempt, destroy BOTH Wisp and Pod before finishing the Core.",
            "Once the Wisp falls, the Core goes offensive and uses Rewind to light battlefield stones (dark crystals) — move adjacent units to interact and reclaim their energy before Grand Cross punishes allies near lit stones. Finish the Core with physical, Holy, or non-elemental burst; after the credits, save GAME COMPLETE onto your up-to-date post-Ritual slot and reload for postgame unlocks."
        ],
        rewards: {
            gil: 0,
            cp: 0,
            loot: "Completion of the main story and access to post-game content.",
        },
        tags: ["story", "finale", "boss", "ex-mission"],
    }
];
