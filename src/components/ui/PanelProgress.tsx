import React from "react";

type ProgressTone = "amber" | "cyan" | "violet";

const toneClasses: Record<
    ProgressTone,
    { progress: string; value: string }
> = {
    amber: {
        progress:
            "border-amber-700/45 bg-amber-100/90 text-amber-700 [&::-webkit-progress-bar]:bg-amber-100/90 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-amber-700 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-amber-700 dark:border-amber-400/45 dark:bg-amber-950/80 dark:text-amber-400 dark:[&::-webkit-progress-bar]:bg-amber-950/80 dark:[&::-webkit-progress-value]:bg-amber-400 dark:[&::-moz-progress-bar]:bg-amber-400",
        value: "text-amber-900 dark:text-amber-200",
    },
    cyan: {
        progress:
            "border-cyan-700/45 bg-cyan-100/90 text-cyan-700 [&::-webkit-progress-bar]:bg-cyan-100/90 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-cyan-700 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-cyan-700 dark:border-cyan-400/45 dark:bg-cyan-950/80 dark:text-cyan-400 dark:[&::-webkit-progress-bar]:bg-cyan-950/80 dark:[&::-webkit-progress-value]:bg-cyan-400 dark:[&::-moz-progress-bar]:bg-cyan-400",
        value: "text-cyan-900 dark:text-cyan-200",
    },
    violet: {
        progress:
            "border-violet-700/45 bg-violet-100/90 text-violet-700 [&::-webkit-progress-bar]:bg-violet-100/90 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-violet-700 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-violet-700 dark:border-violet-400/45 dark:bg-violet-950/80 dark:text-violet-400 dark:[&::-webkit-progress-bar]:bg-violet-950/80 dark:[&::-webkit-progress-value]:bg-violet-400 dark:[&::-moz-progress-bar]:bg-violet-400",
        value: "text-violet-900 dark:text-violet-200",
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
                <span className="shrink-0 font-semibold tabular-nums text-stone-950 dark:text-zinc-50">
                    {safeCompleted}/{safeTotal}
                </span>
                {meta ? (
                    <span className="min-w-0 truncate text-stone-600 dark:text-zinc-400">
                        <span aria-hidden="true">·</span> {meta}
                    </span>
                ) : null}
            </div>
            <span
                className={`text-xs font-semibold tabular-nums ${classes.value}`}
            >
                {percentageLabel}
            </span>
            <progress
                value={safeCompleted}
                max={Math.max(safeTotal, 1)}
                aria-label={`${label} completion`}
                aria-valuetext={`${safeCompleted} of ${safeTotal}, ${percentageLabel}`}
                className={`ffta2-progress col-span-2 block h-2 w-full appearance-none overflow-hidden rounded-full border [&::-webkit-progress-value]:transition-[width] [&::-webkit-progress-value]:duration-300 motion-reduce:[&::-webkit-progress-value]:transition-none ${classes.progress}`}
            >
                {percentageLabel}
            </progress>
        </div>
    );
}
