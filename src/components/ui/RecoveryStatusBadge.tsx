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
            className={`inline-flex shrink-0 items-center gap-1 rounded-sm border font-mono uppercase tracking-wider ${
                compact
                    ? "px-1.5 py-px text-[0.6rem] font-semibold"
                    : "px-2 py-0.5 text-[0.64rem] font-bold"
            } ${
                isPermanent
                    ? "border-rose-500/80 bg-rose-100 text-rose-950 dark:border-rose-500/75 dark:bg-rose-950/75 dark:text-rose-100"
                    : "border-emerald-600/65 bg-emerald-50 text-emerald-950 dark:border-emerald-500/60 dark:bg-emerald-950/65 dark:text-emerald-200"
            }`}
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
