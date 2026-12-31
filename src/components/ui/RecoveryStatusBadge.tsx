import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import type { RecoveryStatus } from "../../types/ffta2";
import { RECOVERY_LABELS } from "../../data/companionData";

export function RecoveryStatusBadge({
    status,
    title,
    compact = false,
}: {
    status: RecoveryStatus;
    title?: string;
    compact?: boolean;
}) {
    const isPermanent = status === "permanent";
    const label = RECOVERY_LABELS[status];

    return (
        <span
            title={title}
            className={`grimoire-chip font-mono uppercase tracking-wide ${
                compact ? "" : "px-2 font-semibold"
            } ${isPermanent ? "grimoire-chip-cutoff" : ""}`}
        >
            {isPermanent ? (
                <AlertTriangle
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0"
                />
            ) : (
                <RefreshCw aria-hidden="true" className="h-3 w-3 shrink-0" />
            )}
            <span>{label}</span>
        </span>
    );
}
