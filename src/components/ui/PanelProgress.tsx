import React from "react";

export function PanelProgress({
    completed,
    label,
    meta,
    total,
}: {
    completed: number;
    label: string;
    meta?: string;
    total: number;
}) {
    const safeTotal = Math.max(0, total);
    const safeCompleted = Math.min(Math.max(0, completed), safeTotal);
    const percentage =
        safeTotal === 0
            ? 0
            : Math.round((safeCompleted / safeTotal) * 1000) / 10;
    const percentageLabel = Number.isInteger(percentage)
        ? `${percentage}%`
        : `${percentage.toFixed(1)}%`;
    const progressColor = safeTotal > 0 && safeCompleted === safeTotal
        ? "text-[color:var(--rift-complete)]"
        : "text-[color:var(--rift-gold)]";

    return (
        <div
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5"
            data-progress-label={label}
        >
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs text-[color:var(--rift-ink)]">
                <span className="font-medium">{label}</span>
                <span className="font-mono font-medium tabular-nums">
                    {safeCompleted}/{safeTotal}
                </span>
            </div>
            <span className={`font-mono text-xs font-medium tabular-nums ${progressColor}`}>
                {percentageLabel}
            </span>
            <progress
                value={safeCompleted}
                max={Math.max(safeTotal, 1)}
                aria-label={`${label} completion`}
                aria-valuetext={`${safeCompleted} of ${safeTotal}, ${percentageLabel}`}
                className={`ffta2-progress col-span-2 ${progressColor}`}
            >
                {percentageLabel}
            </progress>
            {meta ? (
                <p className="col-span-2 text-xs leading-snug text-[color:var(--rift-muted)]">
                    {meta}
                </p>
            ) : null}
        </div>
    );
}
