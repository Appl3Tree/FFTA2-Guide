import React from "react";

export interface GameIconProps {
    className?: string;
}

/**
 * Winged Rift Grimoire — Open illuminated book with unfurled celestial wings
 * and central floating sky-rift crystal. (Start Here / Codex Rules)
 */
export function WingedGrimoireIcon({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Unfurled wings */}
            <path
                d="M12 10.5C9.2 6.8 5.2 4.5 2 5.2c1.4 2.5 3.6 4.1 6.3 5.1-2.1.2-3.9-.1-5 .8 1.8 1.4 4.2 1.8 6.9 1.6"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M12 10.5c2.8-3.7 6.8-6 10-5.3-1.4 2.5-3.6 4.1-6.3 5.1 2.1.2 3.9-.1 5 .8-1.8 1.4-4.2 1.8-6.9 1.6"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Rift crystal diamond */}
            <polygon
                points="12,3 14.8,7.8 12,12.5 9.2,7.8"
                fill="currentColor"
                fillOpacity="0.22"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinejoin="round"
            />
            {/* Open Grimoire pages */}
            <path
                d="M4 15.2c2.6-1.4 5.5-1.2 8 .8 2.5-2 5.4-2.2 8-.8v5c-2.6-1.2-5.5-1-8 .8-2.5-1.8-5.4-2-8-.8v-5Z"
                fill="currentColor"
                fillOpacity="0.14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            <line
                x1="12"
                y1="16"
                x2="12"
                y2="21"
                stroke="currentColor"
                strokeWidth="1.4"
            />
        </svg>
    );
}

/**
 * Pub Quest Notice Board — Jylland tavern quest board hung from iron brackets
 * with pinned parchment flyers and a crimson-seal wax tack. (347 Missions)
 */
export function PubNoticeBoardIcon({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Hanging tavern beam & rings */}
            <path
                d="M3 4.5h18M7 4.5v2.2M17 4.5v2.2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
            />
            {/* Wooden notice board frame */}
            <rect
                x="3.5"
                y="6.7"
                width="17"
                height="13.8"
                rx="1.5"
                fill="currentColor"
                fillOpacity="0.12"
                stroke="currentColor"
                strokeWidth="1.5"
            />
            {/* Left pinned quest parchment */}
            <path
                d="M6.2 9.4h5.3v7.8H6.2z"
                fill="currentColor"
                fillOpacity="0.16"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
            />
            <path
                d="M7.6 12.1h2.5M7.6 14.3h2.1"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
            />
            {/* Right overlapping urgent bounty notice */}
            <path
                d="M13.2 10.6h4.8v6.2l-1.4 1.3h-3.4z"
                fill="currentColor"
                fillOpacity="0.22"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
            />
            {/* Wax seal tacks */}
            <circle cx="8.85" cy="9.4" r="1.1" fill="currentColor" />
            <circle cx="15.6" cy="10.6" r="1.1" fill="currentColor" />
        </svg>
    );
}

/**
 * Bazaar Forging Anvil & Loot Pouch — Jylland Bazaar smithing anvil alongside
 * a cinched loot pouch and forging spark. (Gear & Bazaar / Loot)
 */
export function BazaarAnvilPouchIcon({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Forging spark */}
            <path
                d="M9 3.2v2.4M7.8 4.4h2.4M13.6 4.8l1.1-1.1"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
            />
            {/* Bazaar forging anvil */}
            <path
                d="M2.5 11.2h10.2v2.8c0 1.3-.9 2.2-2.2 2.4l1.1 3.6H4.6l1.1-3.6c-1.8-.3-3.2-1.8-3.2-3.7v-1.5Z"
                fill="currentColor"
                fillOpacity="0.18"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinejoin="round"
            />
            <line
                x1="3.4"
                y1="20"
                x2="12.6"
                y2="20"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            {/* Cinched Loot Pouch */}
            <path
                d="M15.8 7.5l1.4 2.1h2.4l1.2-2.1"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M15.8 9.6c-1.5 1.4-2.1 3.4-1.9 5.6.2 2.5 1.9 4.5 4.4 4.5s4.2-2 4.4-4.5c.2-2.2-.4-4.2-1.9-5.6h-5Z"
                fill="currentColor"
                fillOpacity="0.15"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinejoin="round"
            />
            <line
                x1="15.3"
                y1="10.4"
                x2="21.3"
                y2="10.4"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
            />
        </svg>
    );
}

/**
 * Auction House Gavel & Coin — Jylland regional auctioneer's gavel paired with
 * a stamped Gil emblem coin. (Auction House)
 */
export function AuctionGavelCoinIcon({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Gavel head */}
            <path
                d="M9.6 3.2l6.2 6.2-2.6 2.6-6.2-6.2 2.6-2.6Z"
                fill="currentColor"
                fillOpacity="0.2"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinejoin="round"
            />
            <path
                d="M8.5 4.3l1.1-1.1M14.7 10.5l1.1-1.1M6 6.8l1.1-1.1M12.2 13l1.1-1.1"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
            />
            {/* Gavel handle */}
            <path
                d="M10.1 8.9l-6.6 6.6a1.4 1.4 0 0 0 2 2l6.6-6.6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Sound block */}
            <path
                d="M3 20.4h9.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
            />
            {/* Stamped Gil coin */}
            <circle
                cx="17.6"
                cy="16.6"
                r="4.2"
                fill="currentColor"
                fillOpacity="0.16"
                stroke="currentColor"
                strokeWidth="1.45"
            />
            <polygon
                points="17.6,14.3 19.3,16.6 17.6,18.9 15.9,16.6"
                fill="currentColor"
            />
        </svg>
    );
}

/**
 * Clan Privilege Crown — Ornate Jylland Clan Trial crown with central seal gem
 * and flanking banner points. (Clan Trials & Privileges)
 */
export function ClanPrivilegeCrownIcon({
    className = "h-4 w-4",
}: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Crown silhouette */}
            <path
                d="M3.2 16.5 4.6 8l4.4 3.6L12 5.2l3 6.4L19.4 8l1.4 8.5H3.2Z"
                fill="currentColor"
                fillOpacity="0.18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            {/* Crown jewels */}
            <circle cx="12" cy="3.6" r="1.1" fill="currentColor" />
            <circle cx="4.3" cy="6.6" r="0.95" fill="currentColor" />
            <circle cx="19.7" cy="6.6" r="0.95" fill="currentColor" />
            {/* Central privilege diamond */}
            <polygon points="12,11.2 13.7,13.3 12,15.3 10.3,13.3" fill="currentColor" />
            {/* Engraved base band */}
            <rect
                x="4.2"
                y="16.5"
                width="15.6"
                height="3.2"
                rx="0.9"
                fill="currentColor"
                fillOpacity="0.14"
                stroke="currentColor"
                strokeWidth="1.45"
            />
        </svg>
    );
}

/**
 * Scion Crystal Seal — Faceted Esper/Scion crystal enclosed in an octagonal
 * arcane summoning seal. (Scions / Jobs & Abilities)
 */
export function ScionCrystalSealIcon({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Octagonal summoning seal */}
            <polygon
                points="8.5,2.8 15.5,2.8 21.2,8.5 21.2,15.5 15.5,21.2 8.5,21.2 2.8,15.5 2.8,8.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
            />
            {/* Cardinal rune ticks */}
            <path
                d="M12 1.6v2.2M12 20.2v2.2M1.6 12h2.2M20.2 12h2.2"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
            />
            {/* Inner Scion Esper crystal */}
            <polygon
                points="12,5.6 16.4,12 12,18.4 7.6,12"
                fill="currentColor"
                fillOpacity="0.22"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            <path
                d="M12 5.6v12.8M7.6 12h8.8"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.65"
            />
        </svg>
    );
}

/**
 * Jylland Airship & Compass — Winged sky-voyager compass rose charting Loar,
 * Ordalia, and the Jylland airship lanes. (Bestiary & Codex / Story Route)
 */
export function JyllandCompassIcon({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Compass outer ring */}
            <circle
                cx="12"
                cy="12"
                r="8.8"
                stroke="currentColor"
                strokeWidth="1.4"
            />
            {/* Winged airship side fins */}
            <path
                d="M2.2 12h3.1M18.7 12h3.1M12 2.2v3.1M12 18.7v3.1"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
            />
            {/* Swept compass needle / sky-vessel prow */}
            <polygon
                points="12,5.2 14.3,12 12,18.8 9.7,12"
                fill="currentColor"
                fillOpacity="0.2"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
            />
            <polygon points="12,5.2 14.3,12 12,10.8 9.7,12" fill="currentColor" />
            <circle cx="12" cy="12" r="1.4" fill="currentColor" />
        </svg>
    );
}

/**
 * Brightmoon Tor Spire — Three-tiered moonlit tower rising beneath a crescent
 * moon. (Brightmoon Tor Endgame Gauntlet)
 */
export function BrightmoonSpireIcon({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Crescent moon */}
            <path
                d="M18.4 4.2a3.3 3.3 0 1 0 2.6 5.2 2.6 2.6 0 0 1-2.6-5.2Z"
                fill="currentColor"
                fillOpacity="0.3"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
            />
            {/* Central Brightmoon tower */}
            <path
                d="M12 3.2 15.2 8.2H8.8L12 3.2ZM9.4 8.2h5.2l1.2 12.6H8.2L9.4 8.2Z"
                fill="currentColor"
                fillOpacity="0.18"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinejoin="round"
            />
            {/* Flanking towers */}
            <path
                d="M4.2 13.5 6.4 10.6l2.2 2.9v7.3H4.2v-7.3ZM15.4 13.5l2.2-2.9 2.2 2.9v7.3h-4.4v-7.3Z"
                fill="currentColor"
                fillOpacity="0.12"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
            />
            <line
                x1="2.8"
                y1="20.8"
                x2="21.2"
                y2="20.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

/**
 * Rift Judge Trophy Seal — Illuminated challenge medallion with laurel wings
 * and Judge sword crest. (185 RetroAchievements)
 */
export function RiftTrophySealIcon({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Hanging ribbon tails */}
            <path
                d="M9 15.5 7.2 21l3-1.4L12 21.5l1.8-1.9 3 1.4-1.8-5.5"
                fill="currentColor"
                fillOpacity="0.16"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
            />
            {/* Medallion ring */}
            <circle
                cx="12"
                cy="9.8"
                r="6.4"
                fill="currentColor"
                fillOpacity="0.18"
                stroke="currentColor"
                strokeWidth="1.5"
            />
            {/* Inner star / Judge crest */}
            <polygon
                points="12,5.6 13.4,8.6 16.6,9 14.2,11.1 14.8,14.2 12,12.7 9.2,14.2 9.8,11.1 7.4,9 10.6,8.6"
                fill="currentColor"
            />
        </svg>
    );
}

/**
 * Crimson Quill Cursor — Custom Nintendo DS feather-quill & crimson-ribbon
 * active menu cursor pointing right toward the selected entry, paired with
 * a luminous gold nib spark.
 */
export function CrimsonQuillCursor({ className = "h-4 w-4" }: GameIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {/* Trailing crimson bookmark ribbon */}
            <path
                d="M2.2 16.8c2.6.2 4.6-.4 6.6-1.8l-1.5 3.6c-1.8-.3-3.4-.5-5.1-1.8Z"
                className="fill-[var(--rift-crimson)] dark:fill-[#f87171]"
                fillOpacity="0.88"
            />
            {/* Sweeping illuminated feather plume */}
            <path
                d="M3.2 8.2C7.4 5.3 13.4 5.1 19.6 9.8c-2.6 1.5-5.4 2.4-8.5 2.7l2.5 1.1c-3.1 1.4-6.4 1.6-9.8.5 1.7-1.6 2.5-3.4-.6-5.9Z"
                className="fill-[var(--rift-gold-bright)] stroke-[var(--rift-crimson-deep)] dark:fill-[#f7cd74] dark:stroke-[#fca5a5]"
                strokeWidth="1.2"
                strokeLinejoin="round"
            />
            {/* Quill spine & ink nib pointing right */}
            <path
                d="M4.2 11.9c4.7-1.3 10.3-1.4 17-0.1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            {/* Glowing gold DS active cursor glint */}
            <polygon
                points="21.4,11.8 18.8,10.2 19.4,11.8 18.8,13.4"
                fill="currentColor"
            />
        </svg>
    );
}
