import React from "react";

type FlourishCorner = "tl" | "tr" | "bl" | "br";

const CORNER_POSITION_CLASSES: Record<FlourishCorner, string> = {
    tl: "left-1.5 top-1.5",
    tr: "right-1.5 top-1.5 -scale-x-100",
    bl: "bottom-1.5 left-1.5 -scale-y-100",
    br: "bottom-1.5 right-1.5 -scale-x-100 -scale-y-100",
};

/**
 * Illuminated gold-scroll manuscript corner flourish with crimson wax-berry
 * accent, anchoring all four corners of the open Jylland Folio stage.
 */
export function FolioCornerFlourish({
    corner,
    className = "",
}: {
    corner: FlourishCorner;
    className?: string;
}) {
    return (
        <svg
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
            className={`pointer-events-none absolute h-7 w-7 sm:h-9 sm:w-9 ${CORNER_POSITION_CLASSES[corner]} ${className}`}
        >
            {/* Outer L-rule */}
            <path
                d="M2 38V2h36"
                className="stroke-[var(--rift-gold)]"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Inner filigree scroll curve */}
            <path
                d="M6.5 29V6.5H29M6.5 14.5C11.5 14.5 14.5 11.5 14.5 6.5"
                className="stroke-[var(--rift-gold-bright)]"
                strokeWidth="1.25"
                strokeLinecap="round"
            />
            {/* Illuminated acanthus curl */}
            <path
                d="M11 22c0-4.4 3.2-7.6 7.6-7.6 2.6 0 4.4 1.6 4.4 3.6 0 1.6-1.2 2.6-2.6 2.6-1.2 0-2-.8-2-1.8"
                className="stroke-[var(--rift-gold)]"
                strokeWidth="1.15"
                strokeLinecap="round"
            />
            {/* Crimson-vermilion seal berry */}
            <polygon
                points="9.5,6.8 12.2,9.5 9.5,12.2 6.8,9.5"
                className="fill-[var(--rift-crimson)]"
            />
            <circle
                cx="34"
                cy="6.5"
                r="1.5"
                className="fill-[var(--rift-gold-bright)]"
            />
            <circle
                cx="6.5"
                cy="34"
                r="1.5"
                className="fill-[var(--rift-gold-bright)]"
            />
        </svg>
    );
}

/**
 * Hand-crafted FFTA2 Main-Menu Title Emblem Lockup:
 * An illuminated Winged Open Grimoire of the Rift emitting sky-gold crystal
 * light behind a crossed Judge-blade & Clan-banner crest, physically
 * overlapped and intersected by sculpted `FINAL FANTASY TACTICS` + sweeping
 * crimson calligraphic `A2` + italic crimson-gold `Grimoire of the Rift`.
 *
 * 100% original inline SVG, zero inline styles, fully theme-reactive via CSS vars.
 */
export function GameEmblem() {
    const uid = React.useId();
    const skyRayId = `${uid}-sky-ray`;
    const wingGradId = `${uid}-wing`;
    const bladeGradId = `${uid}-blade`;
    const crimsonGradId = `${uid}-crimson`;
    const crystalGradId = `${uid}-crystal`;
    const bookCoverId = `${uid}-cover`;
    const pageGradId = `${uid}-page`;
    const a2GradId = `${uid}-a2`;

    return (
        <div className="ffta2-title-lockup relative grid min-w-0 items-center py-1">
            {/* Asymmetric Illuminated Winged Grimoire & Crossed Judge-Blade Crest behind & intersecting the wordmark */}
            <svg
                viewBox="0 0 520 198"
                aria-hidden="true"
                className="ffta2-emblem-art pointer-events-none col-start-1 row-start-1 mx-auto h-auto w-full max-w-[29rem] select-none sm:mx-0"
            >
                <defs>
                    <radialGradient id={skyRayId} cx="46%" cy="56%" r="54%">
                        <stop offset="0%" className="emblem-stop-sky-core" />
                        <stop offset="48%" className="emblem-stop-gold-halo" />
                        <stop offset="100%" className="emblem-stop-fade" />
                    </radialGradient>
                    <linearGradient id={wingGradId} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" className="emblem-stop-gold-bright" />
                        <stop offset="55%" className="emblem-stop-gold-mid" />
                        <stop offset="100%" className="emblem-stop-gold-deep" />
                    </linearGradient>
                    <linearGradient id={bladeGradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" className="emblem-stop-blade-hi" />
                        <stop offset="55%" className="emblem-stop-blade-mid" />
                        <stop offset="100%" className="emblem-stop-gold-deep" />
                    </linearGradient>
                    <linearGradient id={crimsonGradId} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" className="emblem-stop-crimson-hi" />
                        <stop offset="58%" className="emblem-stop-crimson-mid" />
                        <stop offset="100%" className="emblem-stop-crimson-deep" />
                    </linearGradient>
                    <linearGradient id={crystalGradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" className="emblem-stop-crystal-hi" />
                        <stop offset="48%" className="emblem-stop-crystal-mid" />
                        <stop offset="100%" className="emblem-stop-crystal-deep" />
                    </linearGradient>
                    <linearGradient id={bookCoverId} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" className="emblem-stop-crimson-mid" />
                        <stop offset="100%" className="emblem-stop-crimson-deep" />
                    </linearGradient>
                    <linearGradient id={pageGradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" className="emblem-stop-page-hi" />
                        <stop offset="100%" className="emblem-stop-page-lo" />
                    </linearGradient>
                </defs>

                {/* Sky-Gold Crystal Light Aura bursting upward from the Open Grimoire */}
                <ellipse cx="238" cy="108" rx="205" ry="86" fill={`url(#${skyRayId})`} />

                {/* Faceted Sky-Gold Light Rays */}
                <g className="emblem-rays">
                    <polygon points="238,118 158,12 198,8" />
                    <polygon points="238,118 220,4 258,4" />
                    <polygon points="238,118 282,10 326,22" />
                    <polygon points="238,118 96,42 132,24" />
                    <polygon points="238,118 346,34 384,56" />
                </g>

                {/* Arcane Rift Halo Ring & Runic Compass Ticks */}
                <circle
                    cx="238"
                    cy="94"
                    r="64"
                    fill="none"
                    className="stroke-[var(--emblem-ring)]"
                    strokeWidth="1.2"
                    strokeDasharray="6 4"
                />
                <circle
                    cx="238"
                    cy="94"
                    r="52"
                    fill="none"
                    className="stroke-[var(--rift-gold-soft)]"
                    strokeWidth="0.9"
                />

                {/* Asymmetric Unfurled Celestial Wings (Left sweeping high, Right arcing wide behind A2) */}
                <g fill={`url(#${wingGradId})`} className="stroke-[var(--emblem-wing-stroke)]" strokeWidth="1.15" strokeLinejoin="round">
                    {/* Left Primary Wing Plume */}
                    <path d="M222 104 C180 64 116 26 42 28 C66 50 96 65 134 78 C96 76 62 72 34 80 C66 96 104 102 146 104 C112 110 82 114 58 126 C98 130 144 126 196 118 Z" fillOpacity="0.82" />
                    {/* Left Inner Feather Pinions */}
                    <path d="M214 96 C178 68 132 46 80 46 C108 62 138 74 176 86 Z" fillOpacity="0.52" />
                    {/* Right Primary Wing Plume (sweeping wider to anchor the crimson A2) */}
                    <path d="M254 104 C298 62 368 22 454 20 C428 46 394 64 352 78 C396 74 434 70 468 78 C432 96 388 102 340 105 C376 112 406 118 428 130 C384 132 332 126 280 118 Z" fillOpacity="0.82" />
                    {/* Right Inner Feather Pinions */}
                    <path d="M262 96 C300 66 352 44 410 42 C380 60 344 74 300 86 Z" fillOpacity="0.52" />
                </g>

                {/* Crossed Judge Broadswords (echoing the real DS Title Screen crossed blades!) */}
                <g strokeLinejoin="round">
                    {/* Left-to-Right Judge Blade */}
                    <path
                        d="M150 22 L166 28 L314 146 L304 156 L156 38 Z"
                        fill={`url(#${bladeGradId})`}
                        className="stroke-[var(--emblem-wing-stroke)]"
                        strokeWidth="1.1"
                    />
                    {/* Crossguard & Pommel (Left) */}
                    <path
                        d="M142 36 L176 14 L182 20 L148 42 Z"
                        fill={`url(#${wingGradId})`}
                        className="stroke-[var(--emblem-wing-stroke)]"
                        strokeWidth="1"
                    />
                    {/* Right-to-Left Judge Blade */}
                    <path
                        d="M326 22 L310 28 L162 146 L172 156 L320 38 Z"
                        fill={`url(#${bladeGradId})`}
                        className="stroke-[var(--emblem-wing-stroke)]"
                        strokeWidth="1.1"
                    />
                    {/* Crossguard & Pommel (Right) */}
                    <path
                        d="M334 36 L300 14 L294 20 L328 42 Z"
                        fill={`url(#${wingGradId})`}
                        className="stroke-[var(--emblem-wing-stroke)]"
                        strokeWidth="1"
                    />
                </g>

                {/* Horned Judge-Crest Crown Finial above the Grimoire */}
                <path
                    d="M238 10 L246 32 L274 22 L256 44 L264 56 L238 48 L212 56 L220 44 L202 22 L230 32 Z"
                    fill={`url(#${wingGradId})`}
                    className="stroke-[var(--emblem-wing-stroke)]"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                />

                {/* Fluttering Crimson Clan-Banner Pennants behind the Book Spine */}
                <path
                    d="M204 52 C192 80 184 118 176 164 L192 152 L204 168 C210 132 214 96 220 60 Z"
                    fill={`url(#${crimsonGradId})`}
                    fillOpacity="0.88"
                    className="stroke-[var(--rift-gold-bright)]"
                    strokeWidth="1"
                />
                <path
                    d="M272 52 C284 80 292 118 300 164 L284 152 L272 168 C266 132 262 96 256 60 Z"
                    fill={`url(#${crimsonGradId})`}
                    fillOpacity="0.88"
                    className="stroke-[var(--rift-gold-bright)]"
                    strokeWidth="1"
                />

                {/* Central Sky-Gold Rift Crystal Core */}
                <polygon
                    points="238,44 260,82 238,120 216,82"
                    fill={`url(#${crystalGradId})`}
                    className="stroke-[var(--emblem-crystal-stroke)]"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
                <polygon
                    points="238,54 250,82 238,110 226,82"
                    className="fill-white/40"
                />

                {/* Open Illuminated Grimoire of the Rift fanning across the lower stage */}
                <g strokeLinejoin="round">
                    {/* Outer Crimson-Leather Bound Cover */}
                    <path
                        d="M112 142 C154 126 198 128 238 148 C278 128 322 126 364 142 L354 172 C314 156 276 158 238 176 C200 158 162 156 122 172 Z"
                        fill={`url(#${bookCoverId})`}
                        className="stroke-[var(--rift-gold-bright)]"
                        strokeWidth="1.8"
                    />
                    {/* Fanned Illuminated Vellum Pages */}
                    <path
                        d="M124 134 C162 118 202 120 238 142 C274 120 314 118 352 134 L344 162 C308 147 272 149 238 168 C204 149 168 147 132 162 Z"
                        fill={`url(#${pageGradId})`}
                        className="stroke-[var(--rift-gold)]"
                        strokeWidth="1.3"
                    />
                    {/* Ruled Rune Lines on Left & Right Pages */}
                    <path
                        d="M148 138 C176 130 202 132 224 144 M144 148 C174 140 200 142 224 154 M328 138 C300 130 274 132 252 144 M332 148 C302 140 276 142 252 154"
                        className="stroke-[var(--rift-gold-soft)]"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                    />
                    {/* Center Spine Binding */}
                    <line
                        x1="238"
                        y1="142"
                        x2="238"
                        y2="176"
                        className="stroke-[var(--rift-gold-bright)]"
                        strokeWidth="2"
                    />
                    {/* Hanging Crimson Silk Bookmark Ribbon */}
                    <polygon
                        points="232,166 244,166 244,195 238,187 232,195"
                        fill={`url(#${crimsonGradId})`}
                        className="stroke-[var(--rift-gold-bright)]"
                        strokeWidth="1"
                    />
                </g>
            </svg>

            {/* Physically Overlapping / Intersecting Title Wordmark (True Final Fantasy Logo Lockup) */}
            <div className="ffta2-wordmark-overlay relative z-10 col-start-1 row-start-1 flex flex-col items-center pt-3 text-center sm:items-start sm:pl-1 sm:pt-5 sm:text-left">
                <h1 className="ffta2-logo-heading relative flex max-w-full flex-nowrap items-center justify-center gap-x-0.5 sm:justify-start sm:gap-x-1">
                    <span className="ffta2-logo-main whitespace-nowrap font-display text-[clamp(0.92rem,4.1vw,1.3rem)] font-extrabold uppercase leading-none tracking-[0.045em] sm:text-[1.7rem] sm:tracking-[0.055em] xl:text-[1.98rem]">
                        FINAL FANTASY TACTICS
                    </span>
                    <span className="sr-only"> A2: Grimoire of the Rift</span>
                    {/* Sweeping Vermilion-Crimson Calligraphic A2 intersecting the right edge of TACTICS */}
                    <svg
                        viewBox="0 0 112 72"
                        aria-hidden="true"
                        className="ffta2-a2-glyph -ml-1 -mt-2 inline-block h-9 w-[3.45rem] shrink-0 self-center sm:-mt-4 sm:h-[3.25rem] sm:w-[5.05rem] xl:h-[3.6rem] xl:w-[5.55rem]"
                    >
                        <defs>
                            <linearGradient id={a2GradId} x1="0" y1="0" x2="0.85" y2="1">
                                <stop offset="0%" className="emblem-stop-a2-hi" />
                                <stop offset="52%" className="emblem-stop-a2-mid" />
                                <stop offset="100%" className="emblem-stop-a2-lo" />
                            </linearGradient>
                        </defs>
                        {/* Sweeping italic calligraphic 'A' with dramatic lower swoosh intersecting TACTICS */}
                        <path
                            d="M4 54 C19 64 38 56 54 14 L34 15 C31 15 28 19 25 22 C33 11 45 5 64 5 L71 5 L62 60 C61 63 63 65 67 66 L50 67 C52 63 53 59 54 54 L56 44 L36 44 C26 57 15 62 4 54 Z M41 37 L57 37 L60 15 Z"
                            fill={`url(#${a2GradId})`}
                            className="stroke-[var(--emblem-a2-stroke)]"
                            strokeWidth="1.35"
                            strokeLinejoin="round"
                        />
                        {/* Sculpted crimson '2' nested under the A's right plume */}
                        <path
                            d="M72 34 C76 26 85 23 94 25 C103 27 107 34 103 42 C99 50 88 55 79 60 L99 60 C103 60 106 59 108 56 L105 66 L68 66 L70 61 C81 54 93 48 96 40 C98 35 95 30 89 30 C83 30 78 33 75 37 Z"
                            fill={`url(#${a2GradId})`}
                            className="stroke-[var(--emblem-a2-stroke)]"
                            strokeWidth="1.3"
                            strokeLinejoin="round"
                        />
                    </svg>
                </h1>

                {/* Nested Italic Crimson-Gold Subtitle tucked beneath FINAL FANTASY */}
                <p
                    aria-hidden="true"
                    className="ffta2-logo-subtitle -mt-0.5 flex flex-col items-center gap-0.5 font-serif text-[0.98rem] font-semibold italic tracking-[0.04em] sm:mt-0 sm:flex-row sm:flex-wrap sm:justify-start sm:gap-2 sm:pl-1 sm:text-lg"
                >
                    <span>Grimoire of the Rift</span>
                    <span className="ffta2-subtitle-diamond hidden h-1.5 w-1.5 rotate-45 sm:inline-block" />
                    <span className="ffta2-logo-kicker rounded-sm px-1.5 py-0.5 font-mono text-[0.62rem] not-italic font-semibold uppercase tracking-[0.12em] sm:text-[0.66rem]">
                        100% Progression Guide
                    </span>
                </p>
            </div>
        </div>
    );
}
