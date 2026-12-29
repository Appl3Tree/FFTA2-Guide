import React from "react";

/**
 * Hand-crafted schematic of Jylland's 6 Auction House hubs (5 regional cities
 * across Loar & Ordalia plus the Jylland Grand Circuit), Region Master 50%
 * discount progression, Champions for Life city sweeps, and Ribbon / Artifact
 * Grand Prize flow.
 *
 * Uses strictly Tailwind classes and SVG presentation attributes (CSP-safe).
 */
export function JyllandAuctionRiftSvg() {
    const uid = React.useId();
    const titleId = `${uid}-title`;
    const descId = `${uid}-desc`;

    return (
        <div
            role="region"
            aria-label="Jylland Auction House 6-Region Circuit and Grand Prize Schematic"
            tabIndex={0}
            className="grimoire-plate overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-amber-300"
        >
            <div className="grimoire-plate-inner w-fit min-w-full p-2.5">
            <svg
                viewBox="0 0 960 422"
                role="img"
                aria-labelledby={`${titleId} ${descId}`}
                className="h-auto w-full min-w-[780px] lg:min-w-0"
            >
                <title id={titleId}>
                    Jylland Auction House 6-Region Circuit &amp; Grand Prize Flow
                </title>
                <desc id={descId}>
                    Schematic mapping Jylland&apos;s 6 Auction House hubs: Camoa,
                    Graszton, and Moorabella on Loar; Fluorgis and Goug on
                    Ordalia; and the Jylland Circuit across Loar and Ordalia.
                    Shows the 20-day Auction Season every 240-day year (220d
                    rest), Step 1 Region Master 50% discount after 5 first-place
                    finishes, Step 2 Champions for Life post-intro city sweep,
                    and Step 3 Artifact Grand Prizes including the Ribbon at 20
                    placement bonuses, Cinquedea, Faerie Shoes, Ninja Tabi,
                    Seventh Heaven, Tournesol, and Angel Ring.
                </desc>

                {/* Outer Rift Grimoire Frame — Engraved Gold-and-Indigo Double Rule */}
                <rect
                    x="2"
                    y="2"
                    width="956"
                    height="418"
                    rx="2"
                    strokeWidth="1.5"
                    className="fill-[#fffdf8] stroke-amber-700/65 dark:fill-[#141824] dark:stroke-amber-400/55"
                />
                <rect
                    x="6"
                    y="6"
                    width="948"
                    height="410"
                    rx="1"
                    strokeWidth="0.9"
                    className="fill-none stroke-indigo-900/35 dark:stroke-indigo-400/40"
                />
                <polygon
                    points="22,20 27,25 22,30 17,25"
                    className="fill-amber-600 dark:fill-amber-400"
                />

                {/* Header Banner */}
                <text
                    x="34"
                    y="30"
                    className="fill-stone-900 font-display text-[14.5px] font-bold tracking-wide dark:fill-amber-50"
                >
                    Jylland Auction House Circuit — 6 Regional Hubs &amp; Grand Prize Flow
                </text>
                <text
                    x="20"
                    y="48"
                    className="fill-stone-700 font-serif text-[11px] dark:fill-zinc-300"
                >
                    Auction Season opens for 20 days every 240-day year (220d rest · after B2-11) · Region Master (5× 1st) → Champions for Life → Artifact Grand Prizes
                </text>

                {/* LOAR CONTINENT BAND */}
                <rect
                    x="16"
                    y="64"
                    width="456"
                    height="184"
                    rx="8"
                    strokeWidth="1.2"
                    strokeDasharray="5 3"
                    className="fill-amber-50/60 stroke-amber-400 dark:fill-amber-950/20 dark:stroke-amber-700/70"
                />
                <text
                    x="28"
                    y="82"
                    className="fill-amber-900 font-sans text-[10.5px] font-bold uppercase tracking-wider dark:fill-amber-300"
                >
                    Loar Continent — 11 Territories
                </text>

                {/* Card 1: Camoa */}
                <rect
                    x="24"
                    y="92"
                    width="142"
                    height="146"
                    rx="6"
                    strokeWidth="1.2"
                    className="fill-white stroke-stone-300 dark:fill-[#161b28] dark:stroke-slate-700"
                />
                <rect
                    x="24"
                    y="92"
                    width="142"
                    height="24"
                    rx="6"
                    className="fill-amber-100 dark:fill-amber-900/50"
                />
                <text
                    x="95"
                    y="108"
                    textAnchor="middle"
                    className="fill-amber-950 font-sans text-[12px] font-bold dark:fill-amber-100"
                >
                    1. Camoa
                </text>
                <text
                    x="32"
                    y="132"
                    className="fill-stone-600 font-sans text-[10px] font-semibold dark:fill-zinc-400"
                >
                    3 Areas · 20d Window
                </text>
                <text
                    x="32"
                    y="150"
                    className="fill-stone-800 font-sans text-[10px] font-semibold dark:fill-zinc-200"
                >
                    1st Place Pool:
                </text>
                <text
                    x="32"
                    y="165"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    Cinquedea · Faerie Shoes
                </text>
                <text
                    x="32"
                    y="185"
                    className="fill-emerald-800 font-sans text-[10px] font-semibold dark:fill-emerald-300"
                >
                    Champion Grand Prize:
                </text>
                <text
                    x="32"
                    y="200"
                    className="fill-emerald-900 font-sans text-[10.5px] font-bold dark:fill-emerald-200"
                >
                    Ribbon · Mjolnir
                </text>
                <text
                    x="32"
                    y="225"
                    className="fill-stone-600 font-mono text-[10px] dark:fill-zinc-400"
                >
                    Master Reward: ME-39
                </text>

                {/* Card 2: Graszton */}
                <rect
                    x="173"
                    y="92"
                    width="142"
                    height="146"
                    rx="6"
                    strokeWidth="1.2"
                    className="fill-white stroke-stone-300 dark:fill-[#161b28] dark:stroke-slate-700"
                />
                <rect
                    x="173"
                    y="92"
                    width="142"
                    height="24"
                    rx="6"
                    className="fill-amber-100 dark:fill-amber-900/50"
                />
                <text
                    x="244"
                    y="108"
                    textAnchor="middle"
                    className="fill-amber-950 font-sans text-[12px] font-bold dark:fill-amber-100"
                >
                    2. Graszton
                </text>
                <text
                    x="181"
                    y="132"
                    className="fill-stone-600 font-sans text-[10px] font-semibold dark:fill-zinc-400"
                >
                    4 Areas · 20d Window
                </text>
                <text
                    x="181"
                    y="150"
                    className="fill-stone-800 font-sans text-[10px] font-semibold dark:fill-zinc-200"
                >
                    1st Place Pool:
                </text>
                <text
                    x="181"
                    y="165"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    Masamune · Barette
                </text>
                <text
                    x="181"
                    y="185"
                    className="fill-emerald-800 font-sans text-[10px] font-semibold dark:fill-emerald-300"
                >
                    Champion Grand Prize:
                </text>
                <text
                    x="181"
                    y="200"
                    className="fill-emerald-900 font-sans text-[10.5px] font-bold dark:fill-emerald-200"
                >
                    Ninja Tabi · Genji Set
                </text>
                <text
                    x="181"
                    y="225"
                    className="fill-stone-600 font-mono text-[10px] dark:fill-zinc-400"
                >
                    Master Reward: ME-38
                </text>

                {/* Card 3: Moorabella */}
                <rect
                    x="322"
                    y="92"
                    width="142"
                    height="146"
                    rx="6"
                    strokeWidth="1.2"
                    className="fill-white stroke-stone-300 dark:fill-[#161b28] dark:stroke-slate-700"
                />
                <rect
                    x="322"
                    y="92"
                    width="142"
                    height="24"
                    rx="6"
                    className="fill-amber-100 dark:fill-amber-900/50"
                />
                <text
                    x="393"
                    y="108"
                    textAnchor="middle"
                    className="fill-amber-950 font-sans text-[12px] font-bold dark:fill-amber-100"
                >
                    3. Moorabella
                </text>
                <text
                    x="330"
                    y="132"
                    className="fill-stone-600 font-sans text-[10px] font-semibold dark:fill-zinc-400"
                >
                    4 Areas · 20d Window
                </text>
                <text
                    x="330"
                    y="150"
                    className="fill-stone-800 font-sans text-[10px] font-semibold dark:fill-zinc-200"
                >
                    1st Place Pool:
                </text>
                <text
                    x="330"
                    y="165"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    Orb of Minwu · Madu
                </text>
                <text
                    x="330"
                    y="185"
                    className="fill-emerald-800 font-sans text-[10px] font-semibold dark:fill-emerald-300"
                >
                    Champion Grand Prize:
                </text>
                <text
                    x="330"
                    y="200"
                    className="fill-emerald-900 font-sans text-[10.5px] font-bold dark:fill-emerald-200"
                >
                    7th Heaven · Sage&apos;s
                </text>
                <text
                    x="330"
                    y="225"
                    className="fill-stone-600 font-mono text-[10px] dark:fill-zinc-400"
                >
                    Master: ME-37 / ME-40
                </text>

                {/* ORDALIA CONTINENT BAND */}
                <rect
                    x="480"
                    y="64"
                    width="306"
                    height="184"
                    rx="8"
                    strokeWidth="1.2"
                    strokeDasharray="5 3"
                    className="fill-indigo-50/60 stroke-indigo-400 dark:fill-indigo-950/25 dark:stroke-indigo-700/70"
                />
                <text
                    x="492"
                    y="82"
                    className="fill-indigo-900 font-sans text-[10.5px] font-bold uppercase tracking-wider dark:fill-indigo-300"
                >
                    Ordalia Continent — 8 Territories
                </text>

                {/* Card 4: Fluorgis */}
                <rect
                    x="488"
                    y="92"
                    width="142"
                    height="146"
                    rx="6"
                    strokeWidth="1.2"
                    className="fill-white stroke-stone-300 dark:fill-[#161b28] dark:stroke-slate-700"
                />
                <rect
                    x="488"
                    y="92"
                    width="142"
                    height="24"
                    rx="6"
                    className="fill-indigo-100 dark:fill-indigo-900/55"
                />
                <text
                    x="559"
                    y="108"
                    textAnchor="middle"
                    className="fill-indigo-950 font-sans text-[12px] font-bold dark:fill-indigo-100"
                >
                    4. Fluorgis
                </text>
                <text
                    x="496"
                    y="132"
                    className="fill-stone-600 font-sans text-[10px] font-semibold dark:fill-zinc-400"
                >
                    4 Areas · Fast 6–17s
                </text>
                <text
                    x="496"
                    y="150"
                    className="fill-stone-800 font-sans text-[10px] font-semibold dark:fill-zinc-200"
                >
                    1st Place Pool:
                </text>
                <text
                    x="496"
                    y="165"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    Templar Shield · Fortune
                </text>
                <text
                    x="496"
                    y="185"
                    className="fill-emerald-800 font-sans text-[10px] font-semibold dark:fill-emerald-300"
                >
                    Champion Grand Prize:
                </text>
                <text
                    x="496"
                    y="200"
                    className="fill-emerald-900 font-sans text-[10.5px] font-bold dark:fill-emerald-200"
                >
                    Tournesol · Magi Staff
                </text>
                <text
                    x="496"
                    y="225"
                    className="fill-stone-600 font-mono text-[10px] dark:fill-zinc-400"
                >
                    Master Reward: ME-41
                </text>

                {/* Card 5: Goug */}
                <rect
                    x="637"
                    y="92"
                    width="142"
                    height="146"
                    rx="6"
                    strokeWidth="1.2"
                    className="fill-white stroke-stone-300 dark:fill-[#161b28] dark:stroke-slate-700"
                />
                <rect
                    x="637"
                    y="92"
                    width="142"
                    height="24"
                    rx="6"
                    className="fill-indigo-100 dark:fill-indigo-900/55"
                />
                <text
                    x="708"
                    y="108"
                    textAnchor="middle"
                    className="fill-indigo-950 font-sans text-[12px] font-bold dark:fill-indigo-100"
                >
                    5. Goug
                </text>
                <text
                    x="645"
                    y="132"
                    className="fill-stone-600 font-sans text-[10px] font-semibold dark:fill-zinc-400"
                >
                    4 Areas · Sparse Coins
                </text>
                <text
                    x="645"
                    y="150"
                    className="fill-stone-800 font-sans text-[10px] font-semibold dark:fill-zinc-200"
                >
                    1st Place Pool:
                </text>
                <text
                    x="645"
                    y="165"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    Ayvuir Red · Godhand
                </text>
                <text
                    x="645"
                    y="185"
                    className="fill-emerald-800 font-sans text-[10px] font-semibold dark:fill-emerald-300"
                >
                    Champion Grand Prize:
                </text>
                <text
                    x="645"
                    y="200"
                    className="fill-emerald-900 font-sans text-[10.5px] font-bold dark:fill-emerald-200"
                >
                    Angel Ring · Whisker
                </text>
                <text
                    x="645"
                    y="225"
                    className="fill-stone-600 font-mono text-[10px] dark:fill-zinc-400"
                >
                    Master Reward: ME-42
                </text>

                {/* Card 6: Jylland Circuit (Loar & Ordalia) */}
                <rect
                    x="794"
                    y="64"
                    width="150"
                    height="184"
                    rx="8"
                    strokeWidth="1.5"
                    className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/35 dark:stroke-emerald-600"
                />
                <text
                    x="869"
                    y="85"
                    textAnchor="middle"
                    className="fill-emerald-950 font-sans text-[11px] font-bold dark:fill-emerald-200"
                >
                    6. Jylland Circuit
                </text>
                <text
                    x="869"
                    y="100"
                    textAnchor="middle"
                    className="fill-emerald-800 font-sans text-[10px] font-semibold dark:fill-emerald-300"
                >
                    (Loar &amp; Ordalia)
                </text>
                <line
                    x1="806"
                    y1="110"
                    x2="932"
                    y2="110"
                    strokeWidth="1"
                    className="stroke-emerald-300 dark:stroke-emerald-700"
                />
                <text
                    x="804"
                    y="128"
                    className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                >
                    • 19 Total Areas
                </text>
                <text
                    x="804"
                    y="146"
                    className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                >
                    • Rest 20/60/200d
                </text>
                <text
                    x="812"
                    y="160"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    to cycle 240d year
                </text>
                <text
                    x="804"
                    y="180"
                    className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                >
                    • Save 1 day early
                </text>
                <text
                    x="812"
                    y="194"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    to reroll prizes
                </text>
                <text
                    x="804"
                    y="216"
                    className="fill-emerald-900 font-sans text-[10px] font-bold dark:fill-emerald-200"
                >
                    30+ Coins = Instant
                </text>
                <text
                    x="804"
                    y="230"
                    className="fill-emerald-900 font-sans text-[10px] font-bold dark:fill-emerald-200"
                >
                    Round Win
                </text>

                {/* Vertical connectors from regions down to Progression Flow */}
                <line
                    x1="244"
                    y1="248"
                    x2="244"
                    y2="274"
                    strokeWidth="1.5"
                    className="stroke-stone-400 dark:stroke-slate-600"
                />
                <polygon
                    points="239,270 249,270 244,278"
                    className="fill-stone-500 dark:fill-slate-500"
                />
                <line
                    x1="633"
                    y1="248"
                    x2="633"
                    y2="274"
                    strokeWidth="1.5"
                    className="stroke-stone-400 dark:stroke-slate-600"
                />
                <polygon
                    points="628,270 638,270 633,278"
                    className="fill-stone-500 dark:fill-slate-500"
                />

                {/* PROGRESSION STEP 1: Region Master */}
                <rect
                    x="16"
                    y="280"
                    width="292"
                    height="124"
                    rx="8"
                    strokeWidth="1.3"
                    className="fill-stone-100 stroke-stone-300 dark:fill-[#161b28] dark:stroke-slate-700"
                />
                <text
                    x="30"
                    y="302"
                    className="fill-indigo-900 font-sans text-[11.5px] font-bold dark:fill-indigo-300"
                >
                    Step 1 · Region Master (5× 1st Place)
                </text>
                <text
                    x="30"
                    y="323"
                    className="fill-stone-800 font-sans text-[10.5px] dark:fill-zinc-200"
                >
                    Record: Finish 5 rounds in 1st Place.
                </text>
                <text
                    x="30"
                    y="341"
                    className="fill-indigo-900 font-sans text-[10.5px] font-bold dark:fill-indigo-200"
                >
                    → Permanent 50% Shop &amp; Pub Discount
                </text>
                <text
                    x="30"
                    y="364"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    20 Rounds Played → Token Emporium
                </text>
                <text
                    x="30"
                    y="381"
                    className="fill-stone-600 font-sans text-[10px] dark:fill-zinc-400"
                >
                    (Buy extra 1/2/3/5-coin tokens with CP)
                </text>

                {/* Arrow 1 -> 2 */}
                <line
                    x1="310"
                    y1="342"
                    x2="326"
                    y2="342"
                    strokeWidth="2"
                    className="stroke-amber-600 dark:stroke-amber-400"
                />
                <polygon
                    points="324,336 334,342 324,348"
                    className="fill-amber-600 dark:fill-amber-400"
                />

                {/* PROGRESSION STEP 2: Champions for Life */}
                <rect
                    x="334"
                    y="280"
                    width="292"
                    height="124"
                    rx="8"
                    strokeWidth="1.3"
                    className="fill-stone-100 stroke-stone-300 dark:fill-[#161b28] dark:stroke-slate-700"
                />
                <text
                    x="348"
                    y="302"
                    className="fill-amber-900 font-sans text-[11.5px] font-bold dark:fill-amber-300"
                >
                    Step 2 · Champions for Life
                </text>
                <text
                    x="348"
                    y="323"
                    className="fill-stone-800 font-sans text-[10.5px] dark:fill-zinc-200"
                >
                    Post-intro city sweep: win every area of a
                </text>
                <text
                    x="348"
                    y="339"
                    className="fill-stone-800 font-sans text-[10.5px] dark:fill-zinc-200"
                >
                    city in one season for permanent control.
                </text>
                <text
                    x="348"
                    y="364"
                    className="fill-emerald-800 font-sans text-[10px] font-semibold dark:fill-emerald-300"
                >
                    → Converts future city auctions into
                </text>
                <text
                    x="358"
                    y="381"
                    className="fill-emerald-800 font-sans text-[10px] font-semibold dark:fill-emerald-300"
                >
                    repeatable Artifact Grand Prizes.
                </text>

                {/* Arrow 2 -> 3 */}
                <line
                    x1="628"
                    y1="342"
                    x2="644"
                    y2="342"
                    strokeWidth="2"
                    className="stroke-emerald-600 dark:stroke-emerald-400"
                />
                <polygon
                    points="642,336 652,342 642,348"
                    className="fill-emerald-600 dark:fill-emerald-400"
                />

                {/* PROGRESSION STEP 3: Artifact Grand Prizes */}
                <rect
                    x="652"
                    y="280"
                    width="292"
                    height="124"
                    rx="8"
                    strokeWidth="1.5"
                    className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/30 dark:stroke-amber-600"
                />
                <text
                    x="666"
                    y="302"
                    className="fill-amber-950 font-sans text-[11.5px] font-bold dark:fill-amber-200"
                >
                    Step 3 · Artifact Grand Prizes
                </text>
                <text
                    x="666"
                    y="324"
                    className="fill-rose-800 font-sans text-[10.5px] font-bold dark:fill-rose-300"
                >
                    ★ 20 Placement Bonuses → Ribbon
                </text>
                <text
                    x="666"
                    y="344"
                    className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                >
                    ★ Cinquedea · Faerie Shoes · Orb of Minwu
                </text>
                <text
                    x="666"
                    y="362"
                    className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                >
                    ★ Ninja Tabi · Tournesol · Seventh Heaven
                </text>
                <text
                    x="666"
                    y="381"
                    className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                >
                    ★ +1 Starting Coin per 10 played (1/2/3/5)
                </text>
            </svg>
            </div>
        </div>
    );
}

/**
 * Hand-crafted 3-Tower schematic of Brightmoon Tor showing level tiers,
 * Tower Watch bosses, one-time Tear accessories, repeatable Moon Maiden,
 * and Blackwind Orb of Minwu steal farming.
 *
 * Uses strictly Tailwind classes and SVG presentation attributes (CSP-safe).
 */
export function BrightmoonTorSvg() {
    const uid = React.useId();
    const titleId = `${uid}-title`;
    const descId = `${uid}-desc`;

    return (
        <div
            role="region"
            aria-label="Brightmoon Tor 3-Tower Progression and Reward Schematic"
            tabIndex={0}
            className="grimoire-plate overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-amber-300"
        >
            <div className="grimoire-plate-inner w-fit min-w-full p-2.5">
            <svg
                viewBox="0 0 940 448"
                role="img"
                aria-labelledby={`${titleId} ${descId}`}
                className="h-auto w-full min-w-[780px] lg:min-w-0"
            >
                <title id={titleId}>
                    Brightmoon Tor — 3-Tower Progression &amp; Unique Tear Rewards
                </title>
                <desc id={descId}>
                    Three-tower progression diagram for Brightmoon Tor. Tor 1 in
                    Graszton has floors 1 to 5 at levels 35 to 50 and a Tower
                    Watch up to level 90, awarding the Crimson Tear. Tor 2 in
                    Aisenfield has floors 1 to 5 at levels 59 to 60 and a level
                    99 Tower Watch, awarding the Snowy Tear. Tor 3 in Zellea has
                    floors 1 to 5 at levels 69 to 76 plus two level 99 Watches,
                    awarding the Azure Tear, repeatable Moon Maiden, and
                    repeatable Orb of Minwu steals from Blackwinds.
                </desc>

                {/* Outer Plate — Engraved Gold-and-Indigo Double Rule */}
                <rect
                    x="2"
                    y="2"
                    width="936"
                    height="444"
                    rx="2"
                    strokeWidth="1.5"
                    className="fill-[#fffdf8] stroke-amber-700/65 dark:fill-[#141824] dark:stroke-amber-400/55"
                />
                <rect
                    x="6"
                    y="6"
                    width="928"
                    height="436"
                    rx="1"
                    strokeWidth="0.9"
                    className="fill-none stroke-indigo-900/35 dark:stroke-indigo-400/40"
                />
                <polygon
                    points="22,20 27,25 22,30 17,25"
                    className="fill-amber-600 dark:fill-amber-400"
                />

                {/* Title Bar */}
                <text
                    x="34"
                    y="30"
                    className="fill-stone-900 font-display text-[14.5px] font-bold tracking-wide dark:fill-amber-50"
                >
                    Brightmoon Tor — 3-Tower Endgame Gauntlet
                </text>
                <text
                    x="20"
                    y="48"
                    className="fill-stone-700 font-serif text-[11px] dark:fill-zinc-300"
                >
                    HP &amp; MP carry over across floors · Bring Faerie Shoes or a Gria unit for every Floor 3 gap treasure/crystal · Clear each Tor in order
                </text>

                {/* ==================== TOWER 1: GRASZTON ==================== */}
                <g>
                    {/* Spire triangle */}
                    <polygon
                        points="158,64 280,94 36,94"
                        strokeWidth="1.3"
                        className="fill-rose-100 stroke-rose-400 dark:fill-rose-950/60 dark:stroke-rose-700"
                    />
                    <text
                        x="158"
                        y="88"
                        textAnchor="middle"
                        className="fill-rose-950 font-sans text-[11px] font-bold dark:fill-rose-100"
                    >
                        TOR 1 · GRASZTON
                    </text>

                    {/* Tower Body */}
                    <rect
                        x="22"
                        y="94"
                        width="272"
                        height="274"
                        rx="6"
                        strokeWidth="1.4"
                        className="fill-white stroke-rose-300 dark:fill-[#161b28] dark:stroke-rose-800/80"
                    />

                    {/* Watch Band */}
                    <rect
                        x="32"
                        y="104"
                        width="252"
                        height="68"
                        rx="5"
                        strokeWidth="1"
                        className="fill-rose-50 stroke-rose-300 dark:fill-rose-950/40 dark:stroke-rose-800"
                    />
                    <text
                        x="42"
                        y="122"
                        className="fill-rose-900 font-sans text-[10.5px] font-bold uppercase dark:fill-rose-200"
                    >
                        Tower Watch · Lv. 50–90
                    </text>
                    <text
                        x="42"
                        y="140"
                        className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                    >
                        2× Lv. 90 Nemeshis + Lv. 50 Fury
                    </text>
                    <text
                        x="42"
                        y="157"
                        className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                    >
                        + Lv. 50 Humbaba (Mirror Mail)
                    </text>

                    {/* Floors 1-5 Band */}
                    <rect
                        x="32"
                        y="180"
                        width="252"
                        height="78"
                        rx="5"
                        strokeWidth="1"
                        className="fill-stone-50 stroke-stone-200 dark:fill-zinc-900/70 dark:stroke-zinc-800"
                    />
                    <text
                        x="42"
                        y="198"
                        className="fill-stone-900 font-sans text-[10.5px] font-bold dark:fill-zinc-100"
                    >
                        Floors 1–5 · Lv. 35–50 (6 Floors)
                    </text>
                    <text
                        x="42"
                        y="216"
                        className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                    >
                        Path: Fl. 1 → Fl. 2 right crystal → Fl. 3
                    </text>
                    <text
                        x="42"
                        y="233"
                        className="fill-amber-900 font-sans text-[10px] font-semibold dark:fill-amber-300"
                    >
                        ★ Fl. 3 Gap Urn (Faerie Shoes / Gria)
                    </text>
                    <text
                        x="42"
                        y="249"
                        className="fill-stone-600 font-sans text-[10px] dark:fill-zinc-400"
                    >
                        Clear Lv. 45 Nemeshis &amp; room to exit
                    </text>

                    {/* Reward Base */}
                    <rect
                        x="32"
                        y="268"
                        width="252"
                        height="88"
                        rx="5"
                        strokeWidth="1.3"
                        className="fill-rose-100/80 stroke-rose-400 dark:fill-rose-950/50 dark:stroke-rose-700"
                    />
                    <text
                        x="42"
                        y="286"
                        className="fill-rose-900 font-sans text-[10px] font-bold uppercase dark:fill-rose-300"
                    >
                        Unique Reward
                    </text>
                    <text
                        x="42"
                        y="307"
                        className="fill-rose-950 font-sans text-[13px] font-bold dark:fill-rose-100"
                    >
                        Crimson Tear
                    </text>
                    <text
                        x="42"
                        y="326"
                        className="fill-stone-800 font-sans text-[10px] font-semibold dark:fill-zinc-200"
                    >
                        +20 ATK · One-Time Floor 3 Urn
                    </text>
                    <text
                        x="42"
                        y="344"
                        className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                    >
                        Clearing Tor 1 unlocks Tor 2 rumor
                    </text>
                </g>

                {/* Arrow Tor 1 -> Tor 2 */}
                <line
                    x1="298"
                    y1="230"
                    x2="322"
                    y2="230"
                    strokeWidth="2.2"
                    className="stroke-amber-600 dark:stroke-amber-400"
                />
                <polygon
                    points="320,223 332,230 320,237"
                    className="fill-amber-600 dark:fill-amber-400"
                />

                {/* ==================== TOWER 2: AISENFIELD ==================== */}
                <g>
                    <polygon
                        points="470,64 592,94 348,94"
                        strokeWidth="1.3"
                        className="fill-sky-100 stroke-sky-400 dark:fill-sky-950/60 dark:stroke-sky-700"
                    />
                    <text
                        x="470"
                        y="88"
                        textAnchor="middle"
                        className="fill-sky-950 font-sans text-[11px] font-bold dark:fill-sky-100"
                    >
                        TOR 2 · AISENFIELD
                    </text>

                    <rect
                        x="334"
                        y="94"
                        width="272"
                        height="274"
                        rx="6"
                        strokeWidth="1.4"
                        className="fill-white stroke-sky-300 dark:fill-[#161b28] dark:stroke-sky-800/80"
                    />

                    {/* Watch Band */}
                    <rect
                        x="344"
                        y="104"
                        width="252"
                        height="68"
                        rx="5"
                        strokeWidth="1"
                        className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/40 dark:stroke-sky-800"
                    />
                    <text
                        x="354"
                        y="122"
                        className="fill-sky-900 font-sans text-[10.5px] font-bold uppercase dark:fill-sky-200"
                    >
                        Tower Watch · Lv. 99
                    </text>
                    <text
                        x="354"
                        y="140"
                        className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                    >
                        4× Lv. 99 Evil Eye + Lv. 99 Orthros
                    </text>
                    <text
                        x="354"
                        y="157"
                        className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                    >
                        Weak: Holy (Evil Eye) · Air (Orthros)
                    </text>

                    {/* Floors 1-5 Band */}
                    <rect
                        x="344"
                        y="180"
                        width="252"
                        height="78"
                        rx="5"
                        strokeWidth="1"
                        className="fill-stone-50 stroke-stone-200 dark:fill-zinc-900/70 dark:stroke-zinc-800"
                    />
                    <text
                        x="354"
                        y="198"
                        className="fill-stone-900 font-sans text-[10.5px] font-bold dark:fill-zinc-100"
                    >
                        Floors 1–5 · Lv. 59–60 (6 Floors)
                    </text>
                    <text
                        x="354"
                        y="216"
                        className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                    >
                        Path: Fl. 1 clear → Fl. 2 → Fl. 3 clear
                    </text>
                    <text
                        x="354"
                        y="233"
                        className="fill-amber-900 font-sans text-[10px] font-semibold dark:fill-amber-300"
                    >
                        ★ Fl. 3 Gap Crystal → Fl. 4 Urn
                    </text>
                    <text
                        x="354"
                        y="249"
                        className="fill-stone-600 font-sans text-[10px] dark:fill-zinc-400"
                    >
                        Bring Ribbons / Orb of Minwu vs. Turning
                    </text>

                    {/* Reward Base */}
                    <rect
                        x="344"
                        y="268"
                        width="252"
                        height="88"
                        rx="5"
                        strokeWidth="1.3"
                        className="fill-sky-100/80 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-700"
                    />
                    <text
                        x="354"
                        y="286"
                        className="fill-sky-900 font-sans text-[10px] font-bold uppercase dark:fill-sky-300"
                    >
                        Unique Reward
                    </text>
                    <text
                        x="354"
                        y="307"
                        className="fill-sky-950 font-sans text-[13px] font-bold dark:fill-sky-100"
                    >
                        Snowy Tear
                    </text>
                    <text
                        x="354"
                        y="326"
                        className="fill-stone-800 font-sans text-[10px] font-semibold dark:fill-zinc-200"
                    >
                        +20 MAG · One-Time Floor 4 Urn
                    </text>
                    <text
                        x="354"
                        y="344"
                        className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                    >
                        Clearing Tor 2 unlocks Tor 3 rumor
                    </text>
                </g>

                {/* Arrow Tor 2 -> Tor 3 */}
                <line
                    x1="610"
                    y1="230"
                    x2="634"
                    y2="230"
                    strokeWidth="2.2"
                    className="stroke-amber-600 dark:stroke-amber-400"
                />
                <polygon
                    points="632,223 644,230 632,237"
                    className="fill-amber-600 dark:fill-amber-400"
                />

                {/* ==================== TOWER 3: ZELLEA ==================== */}
                <g>
                    <polygon
                        points="782,64 904,94 660,94"
                        strokeWidth="1.3"
                        className="fill-indigo-100 stroke-indigo-500 dark:fill-indigo-950/70 dark:stroke-indigo-600"
                    />
                    <text
                        x="782"
                        y="88"
                        textAnchor="middle"
                        className="fill-indigo-950 font-sans text-[11px] font-bold dark:fill-indigo-100"
                    >
                        TOR 3 · ZELLEA
                    </text>

                    <rect
                        x="646"
                        y="94"
                        width="272"
                        height="274"
                        rx="6"
                        strokeWidth="1.5"
                        className="fill-white stroke-indigo-400 dark:fill-[#161b28] dark:stroke-indigo-700"
                    />

                    {/* 2 Watches Band */}
                    <rect
                        x="656"
                        y="104"
                        width="252"
                        height="68"
                        rx="5"
                        strokeWidth="1"
                        className="fill-indigo-50 stroke-indigo-300 dark:fill-indigo-950/45 dark:stroke-indigo-700"
                    />
                    <text
                        x="666"
                        y="122"
                        className="fill-indigo-900 font-sans text-[10.5px] font-bold uppercase dark:fill-indigo-200"
                    >
                        2 Watches · Lv. 99 (7 Floors)
                    </text>
                    <text
                        x="666"
                        y="140"
                        className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                    >
                        3rd: 3× Blackwind, 2× Pavilsag, Keeper
                    </text>
                    <text
                        x="666"
                        y="157"
                        className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                    >
                        Final: 2× Blackwind + Lv. 99 Cerayn
                    </text>

                    {/* Floors 1-5 Band */}
                    <rect
                        x="656"
                        y="180"
                        width="252"
                        height="78"
                        rx="5"
                        strokeWidth="1"
                        className="fill-stone-50 stroke-stone-200 dark:fill-zinc-900/70 dark:stroke-zinc-800"
                    />
                    <text
                        x="666"
                        y="198"
                        className="fill-stone-900 font-sans text-[10.5px] font-bold dark:fill-zinc-100"
                    >
                        Floors 1–5 · Lv. 69–76
                    </text>
                    <text
                        x="666"
                        y="216"
                        className="fill-stone-700 font-sans text-[10px] dark:fill-zinc-300"
                    >
                        Fl. 3 clear → gap crystal → Fl. 4 → Fl. 5
                    </text>
                    <text
                        x="666"
                        y="233"
                        className="fill-amber-900 font-sans text-[10px] font-semibold dark:fill-amber-300"
                    >
                        ★ Steal Accessory from Blackwinds:
                    </text>
                    <text
                        x="666"
                        y="249"
                        className="fill-emerald-800 font-sans text-[10px] font-bold dark:fill-emerald-300"
                    >
                        Repeatable Orb of Minwu Farm!
                    </text>

                    {/* Reward Base */}
                    <rect
                        x="656"
                        y="268"
                        width="252"
                        height="88"
                        rx="5"
                        strokeWidth="1.4"
                        className="fill-indigo-100/80 stroke-indigo-500 dark:fill-indigo-950/55 dark:stroke-indigo-600"
                    />
                    <text
                        x="666"
                        y="286"
                        className="fill-indigo-900 font-sans text-[10px] font-bold uppercase dark:fill-indigo-300"
                    >
                        Unique + Repeatable Rewards
                    </text>
                    <text
                        x="666"
                        y="306"
                        className="fill-indigo-950 font-sans text-[12.5px] font-bold dark:fill-indigo-100"
                    >
                        Azure Tear (+20 EVA, +10 SPD)
                    </text>
                    <text
                        x="666"
                        y="325"
                        className="fill-emerald-900 font-sans text-[10px] font-bold dark:fill-emerald-300"
                    >
                        + Moon Maiden (Repeatable +5 All)
                    </text>
                    <text
                        x="666"
                        y="343"
                        className="fill-stone-800 font-sans text-[10px] dark:fill-zinc-200"
                    >
                        + Blackwind Orb of Minwu Steals
                    </text>
                </g>

                {/* Bottom Tactical Legend */}
                <rect
                    x="22"
                    y="382"
                    width="896"
                    height="48"
                    rx="7"
                    strokeWidth="1"
                    className="fill-stone-100 stroke-stone-300 dark:fill-[#161b28] dark:stroke-slate-700"
                />
                <text
                    x="36"
                    y="401"
                    className="fill-stone-900 font-sans text-[10.5px] font-bold dark:fill-zinc-100"
                >
                    Essential Tower Rules:
                </text>
                <text
                    x="170"
                    y="401"
                    className="fill-stone-700 font-sans text-[10.5px] dark:fill-zinc-300"
                >
                    1) Heal HP &amp; MP before stepping on exit crystals (status carries over).  2) Invisible units cannot activate warp crystals.
                </text>
                <text
                    x="36"
                    y="420"
                    className="fill-stone-700 font-sans text-[10.5px] dark:fill-zinc-300"
                >
                    3) Floor 3 secret paths in all 3 towers require Faerie Shoes (Teleport) or a Gria (Fly).  4) Surround a crystal to warp up to 3 units together.
                </text>
            </svg>
            </div>
        </div>
    );
}
