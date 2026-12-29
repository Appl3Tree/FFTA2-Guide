import React from "react";

type ProgressTone = "amber" | "cyan" | "violet";

const toneClasses: Record<
    ProgressTone,
    { progress: string; value: string }
> = {
    amber: {
        progress: "text-amber-700 dark:text-amber-400",
        value: "text-amber-900 dark:text-amber-200",
    },
    cyan: {
        progress: "text-cyan-700 dark:text-cyan-400",
        value: "text-cyan-900 dark:text-cyan-200",
    },
    violet: {
        progress: "text-indigo-700 dark:text-indigo-400",
        value: "text-indigo-900 dark:text-indigo-200",
    },
};

export function PanelProgress({
    completed,
    label,
    meta,
    tone,
    total,
}: {
    completed: number;
    label: string;
    meta?: string;
    tone: ProgressTone;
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
    const classes = toneClasses[tone];

    return (
        <div
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5"
            data-progress-label={label}
        >
            <div className="flex min-w-0 items-baseline gap-2 text-xs leading-none text-stone-700 dark:text-zinc-300">
                <span className="shrink-0 font-medium">{label}</span>
                <span className="shrink-0 font-mono font-medium tabular-nums text-stone-950 dark:text-zinc-50">
                    {safeCompleted}/{safeTotal}
                </span>
                {meta ? (
                    <span className="min-w-0 truncate text-stone-600 dark:text-zinc-400">
                        <span aria-hidden="true">·</span> {meta}
                    </span>
                ) : null}
            </div>
            <span
                className={`font-mono text-xs font-medium tabular-nums ${classes.value}`}
            >
                {percentageLabel}
            </span>
            <progress
                value={safeCompleted}
                max={Math.max(safeTotal, 1)}
                aria-label={`${label} completion`}
                aria-valuetext={`${safeCompleted} of ${safeTotal}, ${percentageLabel}`}
                className={`ffta2-progress col-span-2 ${classes.progress}`}
            >
                {percentageLabel}
            </progress>
        </div>
    );
}
