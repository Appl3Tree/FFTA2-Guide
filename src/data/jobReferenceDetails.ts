/**
 * Learning and unlock details for player jobs.
 */
export type JobAbilityType = "Action" | "Reaction" | "Passive";

export interface JobAbilityReference {
    type: JobAbilityType;
    mp: number | null;
    range: string | null;
    ap: number | null;
    item: string | null;
}

export interface JobReferenceDetail {
    prerequisites: string | null;
    prerequisitesByRace?: Readonly<Record<string, string | null>>;
    abilities: Readonly<Record<string, JobAbilityReference>>;
}

export interface ChococraftMountAbility {
    id: string;
    name: string;
    mount: string;
    mp: number | null;
    range: string;
    effect: string;
}

export const CHOCOCRAFT_MOUNT_ABILITIES: readonly ChococraftMountAbility[] = [
    {
        id: "choco-beak",
        name: "Choco Beak",
        mount: "All mounts",
        mp: null,
        range: "1",
        effect: "Physical beak attack stronger than a basic Attack.",
    },
    {
        id: "choco-cure",
        name: "Choco Cure",
        mount: "All mounts",
        mp: 8,
        range: "All sides & self",
        effect: "Restores HP to the rider and adjacent allies.",
    },
    {
        id: "choco-barrier",
        name: "Choco Barrier",
        mount: "All mounts",
        mp: 8,
        range: "All sides & self",
        effect: "Bestows Protect and Shell on the rider and adjacent allies.",
    },
    {
        id: "choco-esuna",
        name: "Choco Esuna",
        mount: "Green Chocobo",
        mp: 8,
        range: "All sides & self",
        effect: "Removes status ailments from the rider and adjacent allies.",
    },
    {
        id: "choco-flame",
        name: "Choco Flame",
        mount: "Black Chocobo",
        mp: 18,
        range: "4",
        effect: "Fire-elemental projectile that ignores equipment resistance.",
    },
    {
        id: "choco-meteor",
        name: "Choco Meteor",
        mount: "Red Chocobo",
        mp: 18,
        range: "4",
        effect: "Heavy non-elemental ranged area spell.",
    },
    {
        id: "choco-guard",
        name: "Choco Guard",
        mount: "Brown Chocobo",
        mp: 10,
        range: "All sides & self",
        effect: "Raises Defense and Magick Resistance and bestows Regen.",
    },
    {
        id: "choco-recharge",
        name: "Choco Recharge",
        mount: "White Chocobo",
        mp: 4,
        range: "1",
        effect: "Restores MP to one adjacent unit.",
    },
];

export const JOB_REFERENCE_DETAILS: Readonly<Record<string, JobReferenceDetail>> = {
    "Soldier": {
        "prerequisites": null,
        "abilities": {
            "first-aid": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 100,
                "item": "Broadsword"
            },
            "gauge": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 150,
                "item": "Burglar Sword"
            },
            "rend-power": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Barong"
            },
            "rend-magick": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Buster Sword"
            },
            "rend-mp": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Ancient Sword"
            },
            "provoke": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "Blood Sword"
            },
            "rend-speed": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Silver Sword"
            },
            "mug-gil": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Diamond Sword"
            },
            "shieldbearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Bronze Shield"
            },
            "monkey-grip": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Dagriohm"
            }
        }
    },
    "Thief": {
        "prerequisites": "Master 1 Soldier action ability (Hume)",
        "abilities": {
            "loot-lv-1": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 100,
                "item": "Scramasax"
            },
            "steal-gil": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 200,
                "item": "Jackknife"
            },
            "steal-items": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 200,
                "item": "Kard"
            },
            "loot-lv-2": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 200,
                "item": "Rondel"
            },
            "loot-lv-3": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "Swordbreaker"
            },
            "loot-lv-4": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 400,
                "item": "Cinquedea"
            },
            "steal-limelight": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 400,
                "item": "Orichalcum Dirk"
            },
            "steal-accessory": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 550,
                "item": "Jambiya"
            },
            "counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Chainmail"
            },
            "safeguard": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Adamant Vest"
            }
        }
    },
    "Archer": {
        "prerequisites": "Master 1 Soldier action ability (Hume)",
        "abilities": {
            "focus": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 100,
                "item": "Longbow"
            },
            "burial": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 200,
                "item": "Silver Bow"
            },
            "take-aim": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 200,
                "item": "Yoichi Bow"
            },
            "leg-shot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Thorn Bow"
            },
            "blackout": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Char Bow"
            },
            "lightning-strike": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Perseus Bow"
            },
            "arm-shot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Nail Bow"
            },
            "cupid": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 450,
                "item": "Artemis Bow"
            },
            "archers-bane": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Green Beret"
            },
            "concentration": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Target Bow"
            }
        }
    },
    "White Mage": {
        "prerequisites": null,
        "abilities": {
            "cure": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 100,
                "item": "White Staff"
            },
            "cura": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 200,
                "item": "Healing Staff"
            },
            "esuna": {
                "type": "Action",
                "mp": 12,
                "range": "4/2",
                "ap": 200,
                "item": "Cleansing Staff"
            },
            "raise": {
                "type": "Action",
                "mp": 10,
                "range": "4/1",
                "ap": 200,
                "item": "Staff of Blessings"
            },
            "curaga": {
                "type": "Action",
                "mp": 18,
                "range": "4/2",
                "ap": 300,
                "item": "Spring Staff"
            },
            "reraise": {
                "type": "Action",
                "mp": 28,
                "range": "4/2",
                "ap": 400,
                "item": "Cheer Staff"
            },
            "arise": {
                "type": "Action",
                "mp": 20,
                "range": "4/2",
                "ap": 400,
                "item": "Nirvana"
            },
            "refresh": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 400,
                "item": "Staff of the Magi"
            },
            "turbo-mp": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "White Robe"
            }
        }
    },
    "Black Mage": {
        "prerequisites": "Humes must master one White Mage action ability. Moogles start with Black Mage. For Nu Mou, check the job list first; if Black Mage is locked, master one White Mage action ability.",
        "prerequisitesByRace": {
            "Hume": "Master one White Mage action ability.",
            "Moogle": null,
            "Nu Mou": "Check the job list first. If Black Mage is locked, master one White Mage action ability."
        },
        "abilities": {
            "fire": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 100,
                "item": "Rod"
            },
            "blizzard": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 100,
                "item": "Rod"
            },
            "thunder": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 100,
                "item": "Rod"
            },
            "fira": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 200,
                "item": "Firewheel Rod"
            },
            "blizzara": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 200,
                "item": "Sleet Rod"
            },
            "thundara": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 200,
                "item": "Thunder Rod"
            },
            "firaga": {
                "type": "Action",
                "mp": 18,
                "range": "4/2",
                "ap": 300,
                "item": "Flame Rod"
            },
            "blizzaga": {
                "type": "Action",
                "mp": 18,
                "range": "4/2",
                "ap": 300,
                "item": "Chill Rod"
            },
            "thundaga": {
                "type": "Action",
                "mp": 18,
                "range": "4/2",
                "ap": 300,
                "item": "Thor Rod"
            },
            "magick-counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 400,
                "item": "Samite Coat"
            },
            "geomancy": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 350,
                "item": "Sage's Robe"
            }
        }
    },
    "Fighter": {
        "prerequisites": "Complete Quest C4-02 (To Be a Fighter), master 3 Soldier action abilities",
        "abilities": {
            "rush": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 100,
                "item": "Sweep Blade"
            },
            "beat-down": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Shadow Blade"
            },
            "blitz": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Sun Blade"
            },
            "air-render": {
                "type": "Action",
                "mp": null,
                "range": "3/1",
                "ap": 250,
                "item": "Atomos Blade"
            },
            "wild-swing": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 250,
                "item": "Ogun Blade"
            },
            "aurablast": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 350,
                "item": "Kwigon Blade"
            },
            "air-blast": {
                "type": "Action",
                "mp": null,
                "range": "Expell",
                "ap": 350,
                "item": "Air Blade"
            },
            "back-draft": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 400,
                "item": "Flametongue"
            },
            "bonecrusher": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Wygar"
            },
            "doublehand": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Venus Blade"
            }
        }
    },
    "Paladin": {
        "prerequisites": "Master 3 Soldier action abilities",
        "abilities": {
            "nurse": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 100,
                "item": "Defender"
            },
            "parley": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 150,
                "item": "Barong"
            },
            "defend": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 200,
                "item": "Lionheart"
            },
            "sanctify": {
                "type": "Action",
                "mp": null,
                "range": "3/2",
                "ap": 250,
                "item": "Ogrenix"
            },
            "cover": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 300,
                "item": "Save the Queen"
            },
            "war-cry": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 300,
                "item": "Oblige"
            },
            "saint-cross": {
                "type": "Action",
                "mp": 10,
                "range": "Prox.",
                "ap": 400,
                "item": "Arch Sword"
            },
            "holy-blade": {
                "type": "Action",
                "mp": 22,
                "range": "Weapon",
                "ap": 400,
                "item": "Excalibur"
            },
            "reflex": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 350,
                "item": "Genji Armor"
            },
            "defense↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Diamond Armor"
            }
        }
    },
    "Ninja": {
        "prerequisites": "Master 4 Thief action abilities",
        "abilities": {
            "throw": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 100,
                "item": "Kunai"
            },
            "water-veil": {
                "type": "Action",
                "mp": 4,
                "range": "4/1",
                "ap": 200,
                "item": "Murasame"
            },
            "fire-veil": {
                "type": "Action",
                "mp": 4,
                "range": "4/1",
                "ap": 250,
                "item": "Ashura"
            },
            "earth-veil": {
                "type": "Action",
                "mp": 4,
                "range": "4/1",
                "ap": 200,
                "item": "Osafune"
            },
            "wood-veil": {
                "type": "Action",
                "mp": 4,
                "range": "4/1",
                "ap": 250,
                "item": "Kotetsu"
            },
            "gold-veil": {
                "type": "Action",
                "mp": 4,
                "range": "4/1",
                "ap": 200,
                "item": "Kiku-ichimonji"
            },
            "unspell": {
                "type": "Action",
                "mp": 4,
                "range": "1/1",
                "ap": 300,
                "item": "Ama-no-murakumo"
            },
            "oblivion": {
                "type": "Action",
                "mp": 12,
                "range": "1/1",
                "ap": 300,
                "item": "Masamune"
            },
            "critical-haste": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Ninja Gear"
            },
            "dual-wield": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 990,
                "item": "Ragetsu-denbu"
            }
        }
    },
    "Hunter": {
        "prerequisites": "Master 3 Archer action abilities (Hume)",
        "abilities": {
            "advice": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 100,
                "item": "Twin Bow"
            },
            "oust": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 150,
                "item": "Windslash Bow"
            },
            "sonic-boom": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 200,
                "item": "Cranequin"
            },
            "hunting": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Hunting Bow"
            },
            "vitals-shot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Elfin Bow"
            },
            "sidewinder": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Hades Bow"
            },
            "counter-force": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Master Bow"
            },
            "ultima-shot": {
                "type": "Action",
                "mp": 32,
                "range": "Weapon",
                "ap": 990,
                "item": "Seventh Heaven"
            },
            "regenerate": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Gaia Gear"
            },
            "attack↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Nike Bow"
            }
        }
    },
    "Illusionist": {
        "prerequisites": "Master 2 White Mage action abilities and 4 Black Mage action abilities",
        "abilities": {
            "prominence": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 250,
                "item": "Firewheel Rod"
            },
            "tempest": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 250,
                "item": "Thunder Rod"
            },
            "freezeblink": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 250,
                "item": "Sleet Rod"
            },
            "rockfall": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "Terre Rod"
            },
            "wild-tornado": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "Thor Rod"
            },
            "deluge": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "Chill Rod"
            },
            "stardust": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "Stardust Rod"
            },
            "star-cross": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "Crown Scepter"
            },
            "absorb-mp": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Lordly Robe"
            },
            "halve-mp": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 400,
                "item": "Luminous Robe"
            }
        }
    },
    "Blue Mage": {
        "prerequisites": "Master 1 Black Mage action ability",
        "abilities": {
            "magick-hammer": {
                "type": "Action",
                "mp": 4,
                "range": "3/1",
                "ap": null,
                "item": "Baknamy"
            },
            "bad-breath": {
                "type": "Action",
                "mp": 8,
                "range": "2/2",
                "ap": null,
                "item": "Malboro"
            },
            "eerie-sound-wave": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": null,
                "item": "Malboro"
            },
            "dragon-force": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": null,
                "item": "Drake"
            },
            "expose-weakness": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": null,
                "item": "Drake"
            },
            "white-wind": {
                "type": "Action",
                "mp": 20,
                "range": "3/2",
                "ap": null,
                "item": "Sprite"
            },
            "mighty-guard": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": null,
                "item": "Drake"
            },
            "night": {
                "type": "Action",
                "mp": 22,
                "range": "All",
                "ap": null,
                "item": "Lamia"
            },
            "quake": {
                "type": "Action",
                "mp": 12,
                "range": "3/2",
                "ap": null,
                "item": "Headless"
            },
            "roar": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": null,
                "item": "Werewolf"
            },
            "sandstorm": {
                "type": "Action",
                "mp": 12,
                "range": "4/2",
                "ap": null,
                "item": "Antlion"
            },
            "screech": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": null,
                "item": "Wolf"
            },
            "self-destruct": {
                "type": "Action",
                "mp": 8,
                "range": "Prox.",
                "ap": null,
                "item": "Bomb"
            },
            "unction": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": null,
                "item": "Flan"
            },
            "war-dance": {
                "type": "Action",
                "mp": 12,
                "range": "4/2",
                "ap": null,
                "item": "Dreamhare"
            },
            "angel-whisper": {
                "type": "Action",
                "mp": 32,
                "range": "3/1",
                "ap": null,
                "item": "Sprite"
            },
            "cornered": {
                "type": "Action",
                "mp": 4,
                "range": "1/1",
                "ap": null,
                "item": "Turtle"
            },
            "matra-magic": {
                "type": "Action",
                "mp": 22,
                "range": "3/1",
                "ap": null,
                "item": "Turtle"
            },
            "roulette": {
                "type": "Action",
                "mp": 12,
                "range": "All",
                "ap": null,
                "item": "Ahriman"
            },
            "doom": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": null,
                "item": "Deathscythe"
            },
            "mp-shield": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 450,
                "item": "Mirage Vest"
            },
            "learn": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 100,
                "item": "Light Saber"
            },
            "immunity": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Survival Vest"
            }
        }
    },
    "Parivir": {
        "prerequisites": "Complete Quest B4-08 (The Eastwatch), master 3 Fighter action abilities",
        "abilities": {
            "wind-slash": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 200,
                "item": "Murasame"
            },
            "blade-bash": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 200,
                "item": "Ashura"
            },
            "iai-blow": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Osafune"
            },
            "lifethread-blade": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Adazakura"
            },
            "skyfury-blade": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Kotestsu"
            },
            "hoarfrost-blade": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Ama-no-murakumo"
            },
            "shimmering-blade": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Nosada"
            },
            "unburden-soul": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 400,
                "item": "Sumihomura"
            },
            "strike-back": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Bone Plate"
            },
            "death-strike": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Bracers"
            }
        }
    },
    "Seer": {
        "prerequisites": "Complete Quest C4-14 (The Cat's Meow), master 4 White Mage action abilities.",
        "abilities": {
            "cura": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 200,
                "item": "Battle Folio"
            },
            "esuna": {
                "type": "Action",
                "mp": 12,
                "range": "4/2",
                "ap": 200,
                "item": "Urutan Annals"
            },
            "raise": {
                "type": "Action",
                "mp": 10,
                "range": "4/1",
                "ap": 200,
                "item": "Veil of Wiyu"
            },
            "fira": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 250,
                "item": "Mage Manual"
            },
            "blizzara": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 250,
                "item": "The Arnath Glyphs"
            },
            "thundara": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 250,
                "item": "Enavia Chronicles"
            },
            "recharge": {
                "type": "Action",
                "mp": 4,
                "range": "Self",
                "ap": 350,
                "item": "Tome of Ending"
            },
            "magick-frenzy": {
                "type": "Action",
                "mp": null,
                "range": "Magick",
                "ap": 550,
                "item": "Edaroya Scriptures"
            },
            "replenish-mp": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 350,
                "item": "Black Robe"
            },
            "pierce": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Red Robe"
            },
            "ribbon-bearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 300,
                "item": "Orb of Minwu"
            }
        }
    },
    "Fencer": {
        "prerequisites": null,
        "abilities": {
            "swarmstrike": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 150,
                "item": "Stinger"
            },
            "featherblow": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 200,
                "item": "Estoc"
            },
            "manastrike": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Mage Masher"
            },
            "piercing-blow": {
                "type": "Action",
                "mp": null,
                "range": "2/2",
                "ap": 300,
                "item": "Flamberge"
            },
            "swallowtail": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 300,
                "item": "Djinn Flyssa"
            },
            "nighthawk": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 300,
                "item": "Joyeuse"
            },
            "checkmate": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Gupti Aga"
            },
            "shadowstick": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Silver Rapier"
            },
            "reflex": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 300,
                "item": "Ever Robe"
            },
            "shieldbearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Bronze Shield"
            }
        }
    },
    "Green Mage": {
        "prerequisites": "Complete Quest C3-14 (Green Dominion), master 1 White Mage action ability",
        "abilities": {
            "protect": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 150,
                "item": "Iron Hammer"
            },
            "shell": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 150,
                "item": "War Hammer"
            },
            "blind": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 150,
                "item": "Druid Mace"
            },
            "sleep": {
                "type": "Action",
                "mp": 12,
                "range": "4/2",
                "ap": 200,
                "item": "Battle Mace"
            },
            "silence": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": 200,
                "item": "Energy Mace"
            },
            "tranq": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 200,
                "item": "Sage Crosier"
            },
            "oil": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 250,
                "item": "Sledgehammer"
            },
            "leap": {
                "type": "Action",
                "mp": 18,
                "range": "4/1",
                "ap": 400,
                "item": "Mandragora"
            },
            "evade-magick": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Magick Robe"
            },
            "absorb-mp": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Lordly Robe"
            },
            "spellbound": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Tiara"
            }
        }
    },
    "Elementalist": {
        "prerequisites": "Master 2 White Mage action abilities",
        "abilities": {
            "boulder-crush": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 200,
                "item": "Estoc"
            },
            "earth-heal": {
                "type": "Action",
                "mp": 6,
                "range": "4/1",
                "ap": 200,
                "item": "Fleuret"
            },
            "white-flame": {
                "type": "Action",
                "mp": 12,
                "range": "4/2",
                "ap": 200,
                "item": "Flamberge"
            },
            "shining-air": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 200,
                "item": "Djinn Flyssa"
            },
            "thunderous-roar": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 200,
                "item": "Mage Masher"
            },
            "fire-whip": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 250,
                "item": "Scarlet Rapier"
            },
            "sliprain": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 250,
                "item": "Silver Rapier"
            },
            "evil-gaze": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 300,
                "item": "Joyeuse"
            }
        }
    },
    "Red Mage": {
        "prerequisites": "Master 1 Fencer and 1 White Mage action ability",
        "abilities": {
            "cure": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 100,
                "item": "Fleuret"
            },
            "thunder": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 150,
                "item": "Stinger"
            },
            "fire": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 150,
                "item": "Scarlet Rapier"
            },
            "blizzard": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 150,
                "item": "Flamberge"
            },
            "protect": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 150,
                "item": "Djinn Flyssa"
            },
            "shell": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 150,
                "item": "Mage Masher"
            },
            "silence": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": 200,
                "item": "Silver Rapier"
            },
            "doublecast": {
                "type": "Action",
                "mp": null,
                "range": "Magick",
                "ap": 990,
                "item": "Madu"
            },
            "sticky-fingers": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Brigandine"
            },
            "magick↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Colichemarde"
            }
        }
    },
    "Spellblade": {
        "prerequisites": "Complete Quest B4-12 (To Be a Spellblade), master 2 Red Mage action abilities",
        "abilities": {
            "stun-blade": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 200,
                "item": "Burglar Sword"
            },
            "poison-blade": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 200,
                "item": "Blood Sword"
            },
            "sleep-blade": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 250,
                "item": "Gale Sword"
            },
            "oil-blade": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 300,
                "item": "Broadsword"
            },
            "confusion-blade": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 300,
                "item": "Onion Sword"
            },
            "slow-blade": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 300,
                "item": "Silver Sword"
            },
            "maim-blade": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 350,
                "item": "Restorer"
            },
            "doom-blade": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 400,
                "item": "Vitanova"
            },
            "critical-evasion↑": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Cachusha"
            },
            "blood-price": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Buster Sword"
            }
        }
    },
    "Summoner": {
        "prerequisites": "Master 2 Elementalist action abilities",
        "abilities": {
            "kirin": {
                "type": "Action",
                "mp": 16,
                "range": "4/3",
                "ap": 250,
                "item": "Healing Staff"
            },
            "unicorn": {
                "type": "Action",
                "mp": 16,
                "range": "4/3",
                "ap": 250,
                "item": "Cleansing Staff"
            },
            "carbuncle": {
                "type": "Action",
                "mp": 16,
                "range": "4/3",
                "ap": 250,
                "item": "Pomegranate Staff"
            },
            "ifrit": {
                "type": "Action",
                "mp": 16,
                "range": "4/3",
                "ap": 300,
                "item": "Staff of Protection"
            },
            "shiva": {
                "type": "Action",
                "mp": 16,
                "range": "4/3",
                "ap": 300,
                "item": "Serpent Staff"
            },
            "ramuh": {
                "type": "Action",
                "mp": 16,
                "range": "4/3",
                "ap": 300,
                "item": "Judicer's Staff"
            },
            "maduin": {
                "type": "Action",
                "mp": 24,
                "range": "4/3",
                "ap": 350,
                "item": "Cheer Staff"
            },
            "phoenix": {
                "type": "Action",
                "mp": 24,
                "range": "4/3",
                "ap": 450,
                "item": "Nirvana"
            },
            "halve-mp": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 400,
                "item": "Luminous Robe"
            }
        }
    },
    "Assassin": {
        "prerequisites": "Complete Quest C4-01 (Veis, Assassin), master 2 Elementalist action abilities and 1 Sniper action ability",
        "abilities": {
            "aphonia": {
                "type": "Action",
                "mp": 6,
                "range": "1/1",
                "ap": 200,
                "item": "Murasame"
            },
            "ague": {
                "type": "Action",
                "mp": 8,
                "range": "1/1",
                "ap": 250,
                "item": "Huntsman's Bow"
            },
            "nightmare": {
                "type": "Action",
                "mp": 8,
                "range": "1/1",
                "ap": 300,
                "item": "Kiku-ichimonji"
            },
            "shadowbind": {
                "type": "Action",
                "mp": 18,
                "range": "1/1",
                "ap": 350,
                "item": "Elfin Bow"
            },
            "oblivion": {
                "type": "Action",
                "mp": 12,
                "range": "1/1",
                "ap": 400,
                "item": "Masamune"
            },
            "last-breath": {
                "type": "Action",
                "mp": 18,
                "range": "1/1",
                "ap": 450,
                "item": "Adazakura"
            },
            "rockseal": {
                "type": "Action",
                "mp": 22,
                "range": "1/1",
                "ap": 450,
                "item": "Kotetsu"
            },
            "ultima-masher": {
                "type": "Action",
                "mp": 32,
                "range": "Weapon",
                "ap": 990,
                "item": "Zanmato"
            },
            "return-fire": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Power Sash"
            }
        }
    },
    "Sniper": {
        "prerequisites": "Master 2 Archer action abilities",
        "abilities": {
            "death-sickle": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 200,
                "item": "Hades Bow"
            },
            "beso-toxico": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Cranequin"
            },
            "vanish": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 300,
                "item": "Windslash Bow"
            },
            "doubleshot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Twin Bow"
            },
            "wallet-shot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Hunting Bow"
            },
            "armor-shot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Elfin Bow"
            },
            "weapon-shot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Master Bow"
            },
            "marksmans-spite": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Max's Oathbow"
            },
            "regenerate": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Gaia Gear"
            }
        }
    },
    "Warrior": {
        "prerequisites": null,
        "abilities": {
            "first-aid": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 100,
                "item": "Broadsword"
            },
            "rend-power": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Samson Sword"
            },
            "rend-magick": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Buster Sword"
            },
            "rend-mp": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Falchion"
            },
            "lifetap": {
                "type": "Action",
                "mp": 16,
                "range": "Weapon",
                "ap": 300,
                "item": "Restorer"
            },
            "greased-lightning": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Gale Sword"
            },
            "body-slam": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Stribog"
            },
            "rend-speed": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Silver Sword"
            },
            "shieldbearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Bronze Shield"
            },
            "monkey-grip": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Predator"
            }
        }
    },
    "White Monk": {
        "prerequisites": null,
        "abilities": {
            "roundhouse": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 150,
                "item": "Metal Knuckles"
            },
            "chakra": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 200,
                "item": "Cat Claws"
            },
            "exorcise": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 250,
                "item": "Rising Sun"
            },
            "air-render": {
                "type": "Action",
                "mp": null,
                "range": "3/1",
                "ap": 250,
                "item": "Kaiser Knuckles"
            },
            "revive": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "Survivor"
            },
            "holy-sign": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "White Fangs"
            },
            "aurablast": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 350,
                "item": "Godhand"
            },
            "earth-render": {
                "type": "Action",
                "mp": null,
                "range": "Linear",
                "ap": 350,
                "item": "Tiger Fangs"
            },
            "counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Chainmail"
            },
            "reflex": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 350,
                "item": "Ever Robe"
            }
        }
    },
    "Dragoon": {
        "prerequisites": "Complete Quest C3-13 (Kyrra, Dragoon), master 2 Warrior action abilities",
        "abilities": {
            "jump": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 150,
                "item": "Javelin"
            },
            "wyrmtamer": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 150,
                "item": "Burglar Sword"
            },
            "wyrmkiller": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 200,
                "item": "Blood Sword"
            },
            "lancet": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "Restorer"
            },
            "fire-breath": {
                "type": "Action",
                "mp": null,
                "range": "Expell",
                "ap": 300,
                "item": "Lava Spear"
            },
            "thunder-breath": {
                "type": "Action",
                "mp": null,
                "range": "Expell",
                "ap": 300,
                "item": "Gae Bolg"
            },
            "ice-breath": {
                "type": "Action",
                "mp": null,
                "range": "Expell",
                "ap": 300,
                "item": "Ice Lance"
            },
            "bangaa-cry": {
                "type": "Action",
                "mp": null,
                "range": "Expell",
                "ap": 400,
                "item": "Dragon Whisker"
            },
            "dragonheart": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 500,
                "item": "Vitanova"
            }
        }
    },
    "Defender": {
        "prerequisites": "Master 2 Gladiator action abilities",
        "abilities": {
            "hibernate": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 100,
                "item": "Defender"
            },
            "whirl-burst": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 200,
                "item": "El-Cid"
            },
            "defend": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 200,
                "item": "Lionheart"
            },
            "bulwark": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 300,
                "item": "Save the Queen"
            },
            "mow-down": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 350,
                "item": "Stribog"
            },
            "rend-weapon": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Claymore"
            },
            "meltdown": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 350,
                "item": "Vajra"
            },
            "critical-berserk": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Gauntlets"
            },
            "defense↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Diamond Armor"
            },
            "tank": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Platinum Armor"
            },
            "aura": {
                "type": "Action",
                "mp": 28,
                "range": "Self",
                "ap": 400,
                "item": "Lohengrin"
            }
        }
    },
    "Gladiator": {
        "prerequisites": "Master 2 Warrior action abilities",
        "abilities": {
            "rush": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 100,
                "item": "Sweep Blade"
            },
            "beat-down": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Shadow Blade"
            },
            "blitz": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Sun Blade"
            },
            "wild-swing": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 250,
                "item": "Ogun Blade"
            },
            "fire-soul": {
                "type": "Action",
                "mp": 4,
                "range": "1/1",
                "ap": 300,
                "item": "Flametongue"
            },
            "thunder-assault": {
                "type": "Action",
                "mp": 4,
                "range": "1/1",
                "ap": 300,
                "item": "Air Blade"
            },
            "blizzard-tackle": {
                "type": "Action",
                "mp": 4,
                "range": "1/1",
                "ap": 300,
                "item": "Icebrand"
            },
            "ultima-sword": {
                "type": "Action",
                "mp": 32,
                "range": "Weapon",
                "ap": 990,
                "item": "Materia Blade"
            },
            "strike-back": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Bone Plate"
            },
            "doublehand": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Venus Blade"
            }
        }
    },
    "Master Monk": {
        "prerequisites": "Complete Quest C4-13 (Banbanga!), master 2 Warrior action abilities and 2 White Monk action abilities",
        "abilities": {
            "dark-fist": {
                "type": "Action",
                "mp": null,
                "range": "2",
                "ap": 300,
                "item": "Battle Bamboo"
            },
            "inner-focus": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 300,
                "item": "Tonfa"
            },
            "pummel": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Eight-fluted Pole"
            },
            "rend-armor": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Cypress Pole"
            },
            "holy-strike": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Sanjiegun"
            },
            "cross-counter": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Fanatic"
            },
            "lifebane": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Esztam Baton"
            },
            "withering-strike": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Gokuu Pole"
            },
            "blink-counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Bone Armlets"
            },
            "unscarred": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Judicer's Coat"
            }
        }
    },
    "Bishop": {
        "prerequisites": "Master 2 White Monk action abilities",
        "abilities": {
            "pilfer": {
                "type": "Action",
                "mp": 6,
                "range": "3/1",
                "ap": 150,
                "item": "Cheer Staff"
            },
            "aero": {
                "type": "Action",
                "mp": 14,
                "range": "3/2",
                "ap": 200,
                "item": "Judicer's Staff"
            },
            "cura": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 200,
                "item": "Healing Staff"
            },
            "water": {
                "type": "Action",
                "mp": 14,
                "range": "3/2",
                "ap": 200,
                "item": "Spring Staff"
            },
            "barrier": {
                "type": "Action",
                "mp": 8,
                "range": "3/1",
                "ap": 200,
                "item": "Pomegranate Staff"
            },
            "dispel": {
                "type": "Action",
                "mp": 12,
                "range": "3/1",
                "ap": 300,
                "item": "Staff of Blessings"
            },
            "holy": {
                "type": "Action",
                "mp": 32,
                "range": "3/2",
                "ap": 400,
                "item": "Nirvana"
            },
            "break": {
                "type": "Action",
                "mp": 24,
                "range": "3/1",
                "ap": 450,
                "item": "Serpent Staff"
            },
            "magick-counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 400,
                "item": "Samite Coat"
            },
            "halve-mp": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 400,
                "item": "Luminous Robe"
            }
        }
    },
    "Templar": {
        "prerequisites": "Master 2 Bishop action abilities",
        "abilities": {
            "discipline": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 150,
                "item": "Partisan"
            },
            "astra": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 200,
                "item": "Save the Queen"
            },
            "silence": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": 200,
                "item": "Ragnarok"
            },
            "rasp": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": 250,
                "item": "Apocalypse"
            },
            "haste": {
                "type": "Action",
                "mp": 8,
                "range": "3/1",
                "ap": 250,
                "item": "Lohengrin"
            },
            "soul-sphere": {
                "type": "Action",
                "mp": null,
                "range": "3/2",
                "ap": 250,
                "item": "Arch Sword"
            },
            "piercing-cry": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 400,
                "item": "Javelin"
            },
            "lifebreak": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Kain's Lance"
            },
            "bonecrusher": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Dragon Mail"
            },
            "attack↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Trident"
            }
        }
    },
    "Cannoneer": {
        "prerequisites": "Complete Quest C1-15 (The Bangaa Brotherhood), master 2 Dragoon action abilities",
        "abilities": {
            "buckshot": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 150,
                "item": "Omnis Cannon"
            },
            "prime": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 150,
                "item": "Diklum"
            },
            "foresight": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 150,
                "item": "Supernal Ray"
            },
            "scope": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 150,
                "item": "Ligatur"
            },
            "mortar": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 200,
                "item": "Massive Bazooka"
            },
            "target": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 250,
                "item": "Dromaeo"
            },
            "potion-shell": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Hand Cannon"
            },
            "ether-shell": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 500,
                "item": "Brevis"
            },
            "blur": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Fortune Ring"
            }
        }
    },
    "Trickster": {
        "prerequisites": "Complete Quest C4-10 (Sleight of Hand), master 2 Master Monk action abilities",
        "abilities": {
            "hypochondria": {
                "type": "Action",
                "mp": 12,
                "range": "4/1",
                "ap": 150,
                "item": "Four of Spades"
            },
            "snigger": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 150,
                "item": "Eight of Hearts"
            },
            "shadow-of-doubt": {
                "type": "Action",
                "mp": 12,
                "range": "4/1",
                "ap": 250,
                "item": "Jack of Diamonds"
            },
            "mug": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 250,
                "item": "Ace of Spades"
            },
            "traumatize": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 300,
                "item": "King of Hearts"
            },
            "agitate": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 400,
                "item": "Queen of Clubs"
            },
            "charisma": {
                "type": "Action",
                "mp": 24,
                "range": "4/1",
                "ap": 400,
                "item": "Two of Clubs"
            },
            "suggestion": {
                "type": "Action",
                "mp": 32,
                "range": "4/1",
                "ap": 450,
                "item": "Six of Diamonds"
            },
            "absorb-damage": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Thief's Cap"
            },
            "ribbon-bearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 300,
                "item": "Orb of Minwu"
            }
        }
    },
    "Beastmaster": {
        "prerequisites": "Complete Quest B3-16 (Knowing the Beast)",
        "abilities": {
            "dreamhare": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Lamia Harp"
            },
            "deadly-nightshade": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Lamia Harp"
            },
            "baknamy": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Demon Bell"
            },
            "flan": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Demon Bell"
            },
            "lamia": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Glass Bell"
            },
            "wolf": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "War Trumpet"
            },
            "shelling": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Conch Shell"
            },
            "drake": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Hurdy-gurdy"
            },
            "zombie": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Black Quena"
            },
            "ghost": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Black Quena"
            },
            "deathscythe": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Black Quena"
            },
            "headless": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Satyr Flute"
            },
            "sprite": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Faerie Harp"
            },
            "antlion": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Faerie Harp"
            },
            "malboro": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Blueleaf Flute"
            },
            "cockatrice": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Heal Chime"
            },
            "behemoth": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Shining Lute"
            },
            "werewolf": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Frigid Viol"
            },
            "ahriman": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Brilliant Theorbo"
            },
            "floating-eye": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Brilliant Theorbo"
            },
            "critical-haste": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Ninja Gear"
            },
            "immunity": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Survival Vest"
            },
            "bomb": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Blueleaf Flute"
            }
        }
    },
    "Time Mage": {
        "prerequisites": "Master 5 Black Mage action abilities",
        "abilities": {
            "extend": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": 150,
                "item": "Stardust Rod"
            },
            "haste": {
                "type": "Action",
                "mp": 8,
                "range": "3/1",
                "ap": 250,
                "item": "Firewheel Rod"
            },
            "reflect": {
                "type": "Action",
                "mp": 8,
                "range": "3/1",
                "ap": 250,
                "item": "Thunder Rod"
            },
            "slow": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": 250,
                "item": "Terre Rod"
            },
            "undo": {
                "type": "Action",
                "mp": 14,
                "range": "3/1",
                "ap": 300,
                "item": "Crown Scepter"
            },
            "stop": {
                "type": "Action",
                "mp": 12,
                "range": "3/2",
                "ap": 350,
                "item": "Chill Rod"
            },
            "hastega": {
                "type": "Action",
                "mp": 16,
                "range": "3/2",
                "ap": 400,
                "item": "Flame Rod"
            },
            "quicken": {
                "type": "Action",
                "mp": 12,
                "range": "3/1",
                "ap": 400,
                "item": "Thor Rod"
            },
            "evade-magick": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Magick Robe"
            },
            "critical-quicken": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 450,
                "item": "Magus Robe"
            }
        }
    },
    "Alchemist": {
        "prerequisites": "Master 2 Illusionist action abilities",
        "abilities": {
            "poison": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 150,
                "item": "Druid Mace"
            },
            "astra": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 200,
                "item": "Sage Crosier"
            },
            "rasp": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": 250,
                "item": "Energy Mace"
            },
            "transmute": {
                "type": "Action",
                "mp": 8,
                "range": "1/1",
                "ap": 350,
                "item": "Zeus Mace"
            },
            "flare": {
                "type": "Action",
                "mp": 16,
                "range": "3/1",
                "ap": 400,
                "item": "Lotus Mace"
            },
            "protometeor": {
                "type": "Action",
                "mp": 8,
                "range": "3/2",
                "ap": 400,
                "item": "Scorpion Tail"
            },
            "toad": {
                "type": "Action",
                "mp": 32,
                "range": "3/1",
                "ap": 450,
                "item": "Mandragora"
            },
            "magick↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Life Crosier"
            },
            "item-lore": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Wizard's Hat"
            },
            "safeguard": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Adamant Vest"
            }
        }
    },
    "Arcanist": {
        "prerequisites": "Complete Quest C1-12 (The Nu Mou Nobles), master 2 Time Mage action abilities",
        "abilities": {
            "gravity": {
                "type": "Action",
                "mp": 12,
                "range": "3/1",
                "ap": 250,
                "item": "Force Rod"
            },
            "lv-3-dark": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Flame Rod"
            },
            "lv-5-haste": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Lilith Rod"
            },
            "lv-?-shadow-flare": {
                "type": "Action",
                "mp": 12,
                "range": "All",
                "ap": 250,
                "item": "Bomb Arm"
            },
            "drain": {
                "type": "Action",
                "mp": 12,
                "range": "4/1",
                "ap": 300,
                "item": "Sleet Rod"
            },
            "syphon": {
                "type": "Action",
                "mp": 12,
                "range": "4/1",
                "ap": 300,
                "item": "Terre Rod"
            },
            "graviga": {
                "type": "Action",
                "mp": 22,
                "range": "3/1",
                "ap": 450,
                "item": "Stardust Rod"
            },
            "death": {
                "type": "Action",
                "mp": 16,
                "range": "3/1",
                "ap": 450,
                "item": "Heretic Rod"
            },
            "mp-shield": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 450,
                "item": "Mirage Vest"
            },
            "pierce": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Red Robe"
            }
        }
    },
    "Sage": {
        "prerequisites": "Master 1 Beastmaster and 2 White Mage action abilities",
        "abilities": {
            "blind": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 150,
                "item": "Druid Mace"
            },
            "water": {
                "type": "Action",
                "mp": 14,
                "range": "3/2",
                "ap": 200,
                "item": "Battle Mace"
            },
            "aero": {
                "type": "Action",
                "mp": 14,
                "range": "3/2",
                "ap": 200,
                "item": "Energy Mace"
            },
            "bio": {
                "type": "Action",
                "mp": 18,
                "range": "3/2",
                "ap": 200,
                "item": "Mandragora"
            },
            "esunaga": {
                "type": "Action",
                "mp": 24,
                "range": "4/2",
                "ap": 350,
                "item": "Life Crosier"
            },
            "scathe": {
                "type": "Action",
                "mp": 32,
                "range": "Linear",
                "ap": 450,
                "item": "Morning Star"
            },
            "gigaflare": {
                "type": "Action",
                "mp": 32,
                "range": "3/2",
                "ap": 450,
                "item": "Lotus Mace"
            },
            "ultima-blow": {
                "type": "Action",
                "mp": 32,
                "range": "Weapon",
                "ap": 990,
                "item": "Zeus Mace"
            },
            "reflex": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 350,
                "item": "Ever Robe"
            },
            "defense↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Dark Garb"
            },
            "shieldbearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Round Shield"
            }
        }
    },
    "Scholar": {
        "prerequisites": "Complete Quest C4-09 (Treasured Tomes), master 1 Sage and 1 Time Mage action ability",
        "abilities": {
            "study": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 150,
                "item": "Battle Folio"
            },
            "force": {
                "type": "Action",
                "mp": 6,
                "range": "4/2",
                "ap": 200,
                "item": "Tome of Ending"
            },
            "earth-dragon-tome": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "Mage Manual"
            },
            "rime-bolt-tome": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "Urutan Annals"
            },
            "thunder-flare-tome": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "The Arnath Glyphs"
            },
            "natural-selection": {
                "type": "Action",
                "mp": 18,
                "range": "Racial",
                "ap": 300,
                "item": "Enavia Chronicles"
            },
            "shadow-shade-tome": {
                "type": "Action",
                "mp": 28,
                "range": "All",
                "ap": 300,
                "item": "Veil of Wiyu"
            },
            "mad-scientist": {
                "type": "Action",
                "mp": 18,
                "range": "4/1",
                "ap": 350,
                "item": "Edaroya Scriptures"
            },
            "spellbound": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Tiara"
            }
        }
    },
    "Animist": {
        "prerequisites": null,
        "abilities": {
            "100%-wool": {
                "type": "Action",
                "mp": 8,
                "range": "Self",
                "ap": 200,
                "item": "Glass Bell"
            },
            "sheep-count": {
                "type": "Action",
                "mp": 12,
                "range": "4/2",
                "ap": 150,
                "item": "Hurdy-gurdy"
            },
            "catnip": {
                "type": "Action",
                "mp": 8,
                "range": "1/1",
                "ap": 200,
                "item": "War Trumpet"
            },
            "chocobo-rush": {
                "type": "Action",
                "mp": 8,
                "range": "Linear",
                "ap": 250,
                "item": "Satyr Flute"
            },
            "cuisine": {
                "type": "Action",
                "mp": 22,
                "range": "1/1",
                "ap": 350,
                "item": "Heal Chime"
            },
            "tail-wag": {
                "type": "Action",
                "mp": 12,
                "range": "1/1",
                "ap": 350,
                "item": "Frigid Viol"
            },
            "friend": {
                "type": "Action",
                "mp": 4,
                "range": "4/2",
                "ap": 400,
                "item": "Shining Lute"
            },
            "toadsong": {
                "type": "Action",
                "mp": 22,
                "range": "4/1",
                "ap": 400,
                "item": "Blueleaf Flute"
            },
            "archers-bane": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Green Beret"
            }
        }
    },
    "Moogle Knight": {
        "prerequisites": "Master 1 Animist action ability",
        "abilities": {
            "moogle-attack": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 100,
                "item": "Flametongue"
            },
            "moogle-shield": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 200,
                "item": "Pearl Blade"
            },
            "moogle-guard": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 200,
                "item": "Kwigon Blade"
            },
            "moogle-rush": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Shadow Blade"
            },
            "moogle-lance": {
                "type": "Action",
                "mp": null,
                "range": "3/1",
                "ap": 250,
                "item": "Atomos Blade"
            },
            "moogle-aid": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 300,
                "item": "Icebrand"
            },
            "moogle-disarm": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 300,
                "item": "Paraiba Blade"
            },
            "ultima-charge": {
                "type": "Action",
                "mp": 32,
                "range": "Weapon",
                "ap": 990,
                "item": "Materia Blade"
            },
            "critical-haste": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Golden Armor"
            },
            "shieldbearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Round Shield"
            }
        }
    },
    "Fusilier": {
        "prerequisites": "Complete Quest B4-04 (The Goug Consortium), master 1 Animist action ability",
        "abilities": {
            "fireshot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 150,
                "item": "Aiot Gun"
            },
            "iceshot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 150,
                "item": "Giot Gun"
            },
            "boltshot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 150,
                "item": "Riot Gun"
            },
            "blindshot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 200,
                "item": "Silver Cannon"
            },
            "silenceshot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 200,
                "item": "Lost Gun"
            },
            "confushot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Chaos Rifle"
            },
            "charmshot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Peacemaker"
            },
            "stopshot": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 450,
                "item": "Outsider"
            },
            "concentration": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Longbarrel"
            }
        }
    },
    "Juggler": {
        "prerequisites": "Master 2 Tinker action abilities",
        "abilities": {
            "gil-toss": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 100,
                "item": "Jackknife"
            },
            "weapon-toss": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 100,
                "item": "Kris"
            },
            "molotov-cocktail": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 250,
                "item": "Khukuri"
            },
            "ball-toss": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 350,
                "item": "Scramasax"
            },
            "dagger-toss": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 400,
                "item": "Swordbreaker"
            },
            "smile-toss": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 450,
                "item": "Orichalcum Dirk"
            },
            "ring-toss": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 450,
                "item": "Cinquedea"
            },
            "sticky-fingers": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Brigandine"
            },
            "return-fire": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Power Sash"
            }
        }
    },
    "Tinker": {
        "prerequisites": "Master 2 Thief action abilities",
        "abilities": {
            "silver-disc": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Metal Knuckles"
            },
            "red-spring": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Rising Sun"
            },
            "green-gear": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Poison Knuckles"
            },
            "chroma-gem": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Dream Claws"
            },
            "gold-battery": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Cat Claws"
            },
            "gold-moogletron": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Survivor"
            },
            "blue-screw": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "White Fangs"
            },
            "black-ingot": {
                "type": "Action",
                "mp": 8,
                "range": "All",
                "ap": 250,
                "item": "Death Claws"
            },
            "regenerate": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Gaia Gear"
            },
            "mp-shield": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 450,
                "item": "Mirage Vest"
            },
            "ribbon-bearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 300,
                "item": "Orb of Minwu"
            }
        }
    },
    "Chocobo Knight": {
        "prerequisites": "Complete Quest C4-05 (Popocho's Chocobos), master 2 Animist action abilities (Moogle only; Hurdy and Montblanc cannot become Chocobo Knights). Mount abilities come from the current chocobo and are not mastered with AP.",
        "abilities": {}
    },
    "Flintlock": {
        "prerequisites": "Complete Quest C4-06 (Of Kupos and Cannons), master 2 Fusilier action abilities and 2 Tinker action abilities",
        "abilities": {
            "prime": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 100,
                "item": "Hand Cannon"
            },
            "cure-cannon": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Omnis Cannon"
            },
            "protect-cannon": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Diklum"
            },
            "shell-cannon": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Ligatur"
            },
            "ether-boost": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Massive Bazooka"
            },
            "blowback": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 400,
                "item": "Dromaeo"
            },
            "teleport-cannon": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 450,
                "item": "Guang Cannon"
            },
            "ether-cannon": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 500,
                "item": "Brevis"
            },
            "blur": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Fortune Ring"
            },
            "charged-attacks": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Supernal Ray"
            }
        }
    },
    "Berserker": {
        "prerequisites": null,
        "abilities": {
            "furore": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 200,
                "item": "Kaiser Knuckles"
            },
            "hone-senses": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 200,
                "item": "Survivor"
            },
            "inner-calm": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 250,
                "item": "Metal Knuckles"
            },
            "scream": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 300,
                "item": "Poison Knuckles"
            },
            "smite-of-rage": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Cat Claws"
            },
            "ground-shaker": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 350,
                "item": "Death Claws"
            },
            "helm-smash": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 400,
                "item": "Godhand"
            },
            "smash": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 400,
                "item": "Tiger Fangs"
            },
            "critical-berserk": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Gauntlets"
            },
            "counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Headband"
            },
            "attack↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Leather Knuckles"
            },
            "death-strike": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Bracers"
            }
        }
    },
    "Ranger": {
        "prerequisites": null,
        "abilities": {
            "sten-needle": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 150,
                "item": "Zwillblade"
            },
            "awareness": {
                "type": "Action",
                "mp": null,
                "range": "All",
                "ap": 200,
                "item": "Target Bow"
            },
            "silence-gas": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 200,
                "item": "Kard"
            },
            "life-bond": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 250,
                "item": "Thorn Bow"
            },
            "leech": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 250,
                "item": "Rondel"
            },
            "mirror-items": {
                "type": "Action",
                "mp": null,
                "range": "Item",
                "ap": 300,
                "item": "Nail Bow"
            },
            "camouflage": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 300,
                "item": "Khukuri"
            },
            "love-potion": {
                "type": "Action",
                "mp": null,
                "range": "2/1",
                "ap": 350,
                "item": "Tonberrian"
            },
            "critical-vanish": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 400,
                "item": "Jambiya"
            },
            "item-lore": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Wizard's Hat"
            },
            "avoid-traps": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Spiked Boots"
            }
        }
    },
    "Viking": {
        "prerequisites": "Complete Quest B4-16 (Lord Grayrl!), master 1 Ranger action ability",
        "abilities": {
            "thunder": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 100,
                "item": "Broadaxe"
            },
            "thundara": {
                "type": "Action",
                "mp": 14,
                "range": "4/2",
                "ap": 250,
                "item": "Slasher"
            },
            "pickpocket": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 250,
                "item": "Iron Hammer"
            },
            "strong-arm": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 250,
                "item": "War Hammer"
            },
            "war-cry": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 300,
                "item": "Francisca"
            },
            "tsunami": {
                "type": "Action",
                "mp": 8,
                "range": "6/2",
                "ap": 350,
                "item": "Hammerhead"
            },
            "thundaga": {
                "type": "Action",
                "mp": 18,
                "range": "4/2",
                "ap": 350,
                "item": "Golden Axe"
            },
            "pillage": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 350,
                "item": "Sledgehammer"
            },
            "absorb-damage": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Thief's Cap"
            },
            "gil-snapper": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 300,
                "item": "Chocobo Shield"
            },
            "safeguard": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Iron Armor"
            },
            "doublehand": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Greataxe"
            },
            "shieldbearer": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Platinum Shield"
            }
        }
    },
    "Lanista": {
        "prerequisites": "Complete Quest C5-06 (A Lanista's Pride), master 1 Berserker action ability",
        "abilities": {
            "souleater": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 150,
                "item": "Xankbras"
            },
            "block": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 250,
                "item": "Diamond Sword"
            },
            "strike": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 250,
                "item": "Luabreaker"
            },
            "haunting-vision": {
                "type": "Action",
                "mp": 8,
                "range": "4/2",
                "ap": 300,
                "item": "Dagriohm"
            },
            "sword-of-light": {
                "type": "Action",
                "mp": 8,
                "range": "Weapon",
                "ap": 300,
                "item": "Ogrenix"
            },
            "sword-of-darkness": {
                "type": "Action",
                "mp": 12,
                "range": "Weapon",
                "ap": 350,
                "item": "Ancient Sword"
            },
            "charge": {
                "type": "Action",
                "mp": 8,
                "range": "1/1",
                "ap": 350,
                "item": "Hardedge"
            },
            "razzle-dazzle": {
                "type": "Action",
                "mp": 24,
                "range": "Prox.",
                "ap": 450,
                "item": "Vigilante"
            },
            "blink-counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Bone Armlets"
            },
            "dragonheart": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 500,
                "item": "Tournesol"
            },
            "monkey-grip": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Oblige"
            },
            "tank": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Platinum Armor"
            }
        }
    },
    "Raptor": {
        "prerequisites": "Complete Quest C4-07 (Instrument of Inspiration), master 1 Hunter action ability",
        "abilities": {
            "power-crush": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Samson Sword"
            },
            "mind-crush": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Falchion"
            },
            "cyclone": {
                "type": "Action",
                "mp": 16,
                "range": "4/2",
                "ap": 300,
                "item": "El-Cid"
            },
            "whirlwind": {
                "type": "Action",
                "mp": 8,
                "range": "4/1",
                "ap": 300,
                "item": "Claymore"
            },
            "bulwark": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 300,
                "item": "Vajra"
            },
            "speed-crush": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Predator"
            },
            "soul-crush": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Rhomphaia"
            },
            "shield-bash": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 400,
                "item": "Beastsword"
            },
            "reflex": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 350,
                "item": "Genji Armor"
            },
            "shieldbearer": {
                "type": "Action",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Platinum Shield"
            },
            "safeguard": {
                "type": "Action",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Iron Armor"
            },
            "monkey-grip": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Stribog"
            },
            "counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Headband"
            }
        }
    },
    "Ravager": {
        "prerequisites": "Complete Quest C5-05 (Ravager), master 1 Hunter action ability",
        "abilities": {
            "en-garde": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 100,
                "item": "Xankbras"
            },
            "battle-cry": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 200,
                "item": "Ancient Sword"
            },
            "sweeping-spin": {
                "type": "Action",
                "mp": null,
                "range": "Prox.",
                "ap": 250,
                "item": "Diamond Sword"
            },
            "sneak-attack": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Dagriohm"
            },
            "tenacity": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Hardedge"
            },
            "overpower": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "Vigilante"
            },
            "full-assault": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 350,
                "item": "Ogrenix"
            },
            "blast-wave": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 350,
                "item": "Zweihander"
            },
            "bonecrusher": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Dragon Mail"
            },
            "strike-back": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 250,
                "item": "Bone Plate"
            },
            "defense↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Diamond Armor"
            },
            "unscarred": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Judicer's Coat"
            },
            "tank": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Platinum Armor"
            }
        }
    },
    "Geomancer": {
        "prerequisites": "Complete the 4-quest Geomancer's Way chain (Sun C5-02 → Rain C5-01 → Snow B5-04 → Mist B5-08), master 1 Hunter action ability",
        "abilities": {
            "venom-squall": {
                "type": "Action",
                "mp": 12,
                "range": "6/2",
                "ap": 250,
                "item": "Zephyr Pole"
            },
            "lifes-embrace": {
                "type": "Action",
                "mp": 8,
                "range": "6/2",
                "ap": 250,
                "item": "Iron Pole"
            },
            "artifices-embrace": {
                "type": "Action",
                "mp": 8,
                "range": "6/2",
                "ap": 250,
                "item": "Gokuu Pole"
            },
            "mist-storm": {
                "type": "Action",
                "mp": 24,
                "range": "6/2",
                "ap": 250,
                "item": "Fanatic"
            },
            "earths-embrace": {
                "type": "Action",
                "mp": 8,
                "range": "6/2",
                "ap": 250,
                "item": "Ivory Pole"
            },
            "avalanche": {
                "type": "Action",
                "mp": 12,
                "range": "6/2",
                "ap": 250,
                "item": "Eight-fluted Pole"
            },
            "critical-evasion↑": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 200,
                "item": "Cachusha"
            },
            "magick-counter": {
                "type": "Reaction",
                "mp": null,
                "range": null,
                "ap": 400,
                "item": "Samite Coat"
            },
            "avoid-traps": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Spiked Boots"
            },
            "resistance↑": {
                "type": "Passive",
                "mp": null,
                "range": null,
                "ap": 150,
                "item": "Magus Robe"
            }
        }
    },
    "Agent": {
        "prerequisites": "Complete Side Quest \"A Refined Recruit\"",
        "abilities": {
            "escort": {
                "type": "Action",
                "mp": null,
                "range": "6/1",
                "ap": null,
                "item": null
            },
            "impassion": {
                "type": "Action",
                "mp": null,
                "range": "3/1",
                "ap": null,
                "item": null
            },
            "enchant": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 150,
                "item": "Peacemaker"
            },
            "fawn": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 150,
                "item": "Outsider"
            },
            "flourish": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 150,
                "item": "Chaos Rifle"
            },
            "succor": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 150,
                "item": "Silver Cannon"
            },
            "interrogate": {
                "type": "Action",
                "mp": null,
                "range": "6/1",
                "ap": null,
                "item": null
            },
            "reckless-abandon": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 250,
                "item": "Longbarrel"
            }
        }
    },
    "Bard": {
        "prerequisites": "Complete Quest D4-01 (Making Music)",
        "abilities": {
            "battle-chant": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": null,
                "item": null
            },
            "hide": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": null,
                "item": null
            },
            "magickal-refrain": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": null,
                "item": null
            },
            "requiem": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": null,
                "item": null
            },
            "angelsong": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 200,
                "item": "Hurdy-gurdy"
            },
            "soul-etude": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 250,
                "item": "Brilliant Theorbo"
            },
            "magick-ballad": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 350,
                "item": "Shining Lute"
            },
            "nameless-song": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 350,
                "item": "Frigid Viol"
            }
        }
    },
    "Dancer": {
        "prerequisites": "Complete Side Quest \"An Elegant Encounter\"",
        "abilities": {
            "blade-dance": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": null,
                "item": null
            },
            "mincing-minuet": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": null,
                "item": null
            },
            "slow-dance": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": null,
                "item": null
            },
            "witch-hunt": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": null,
                "item": null
            },
            "heathen-frolic": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 250,
                "item": "Force Rod"
            },
            "polka": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": 250,
                "item": "Esztam Baton"
            },
            "jitterbug": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 300,
                "item": "Staff of the Magi"
            },
            "forbidden-dance": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 350,
                "item": "Heretic Rod"
            }
        }
    },
    "Heritor": {
        "prerequisites": "Complete Side Quest \"Gifted\"",
        "abilities": {
            "adelaide": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": null,
                "item": null
            },
            "lennart": {
                "type": "Action",
                "mp": null,
                "range": "4/2",
                "ap": null,
                "item": null
            },
            "elpe": {
                "type": "Action",
                "mp": null,
                "range": "Allies",
                "ap": 300,
                "item": "Hyakushiki-masamune"
            },
            "hilo": {
                "type": "Action",
                "mp": null,
                "range": "6/1",
                "ap": 300,
                "item": "Chirijiraden"
            },
            "ljda": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "Ayvuir Blue"
            },
            "nesiaam": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Nagrarok"
            },
            "viola": {
                "type": "Action",
                "mp": null,
                "range": "6/2",
                "ap": 300,
                "item": "Tiptaptwo"
            },
            "wermut": {
                "type": "Action",
                "mp": null,
                "range": "4/1",
                "ap": 300,
                "item": "Whale Whisker"
            }
        }
    },
    "Sky Pirate": {
        "prerequisites": "Complete Side Quest \"Where Could He Be?\"",
        "abilities": {
            "razors-edge": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": null,
                "item": null
            },
            "salvage": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": null,
                "item": null
            },
            "shadow-stalk": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": null,
                "item": null
            },
            "steal": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": null,
                "item": null
            },
            "flee": {
                "type": "Action",
                "mp": null,
                "range": "Self",
                "ap": 300,
                "item": "Adamant Blade"
            },
            "life-of-crime": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "Ebon Blade"
            },
            "swipe": {
                "type": "Action",
                "mp": null,
                "range": "1/1",
                "ap": 300,
                "item": "Manganese Saber"
            },
            "trophy-hunt": {
                "type": "Action",
                "mp": null,
                "range": "Weapon",
                "ap": 300,
                "item": "Harpe"
            }
        }
    }
};

export function getJobPrerequisites(job: string, race?: string | null): string | null {
    const detail = JOB_REFERENCE_DETAILS[job];
    if (!detail) return null;
    if (race && detail.prerequisitesByRace && Object.hasOwn(detail.prerequisitesByRace, race)) {
        return detail.prerequisitesByRace[race] ?? null;
    }
    return detail.prerequisites;
}

export function getJobAbilityReference(job: string, abilityId: string): JobAbilityReference | undefined {
    return JOB_REFERENCE_DETAILS[job]?.abilities[abilityId];
}

export function getAbilityJobReferences(abilityId: string): Array<{ job: string; reference: JobAbilityReference }> {
    return Object.entries(JOB_REFERENCE_DETAILS).flatMap(([job, detail]) => {
        const reference = detail.abilities[abilityId];
        return reference ? [{ job, reference }] : [];
    });
}
