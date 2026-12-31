import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import type { RecoveryStatus } from "../../types/ffta2";
import { RECOVERY_LABELS } from "../../data/companionData";

export function RecoveryStatusBadge({
    status,
    label,
    title,
    compact = false,
}: {
    status: RecoveryStatus;
    label?: string;
    title?: string;
    compact?: boolean;
}) {
    const displayLabel = label ?? RECOVERY_LABELS[status];
    const isPermanent = status === "permanent";
    const isFirstAttemptCaution =
        isPermanent && displayLabel !== RECOVERY_LABELS.permanent;
    const toneClass = isFirstAttemptCaution
        ? "grimoire-chip-highlight"
        : isPermanent
          ? "grimoire-chip-cutoff"
          : "";

    return (
        <span
            title={title}
            className={`grimoire-chip font-mono uppercase tracking-wide ${
                compact ? "" : "px-2 font-semibold"
            } ${toneClass}`}
        >
            {isPermanent ? (
                <AlertTriangle
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0"
                />
            ) : (
                <RefreshCw aria-hidden="true" className="h-3 w-3 shrink-0" />
            )}
            <span>{displayLabel}</span>
        </span>
    );
}
