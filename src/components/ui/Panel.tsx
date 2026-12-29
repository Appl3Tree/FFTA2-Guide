import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { PanelTone } from "../../types/ffta2";
import { useProgress } from "../ProgressContext";

const toneClasses: Record<
    PanelTone,
    { border: string; ring: string; accent: string; title: string; track: string }
> = {
    pink: {
        border: "border-fuchsia-300/90 dark:border-fuchsia-700/60",
        ring: "ring-fuchsia-200/60 dark:ring-fuchsia-800/40",
        accent: "bg-fuchsia-600 dark:bg-fuchsia-400",
        title: "text-fuchsia-950 dark:text-fuchsia-100",
        track: "bg-fuchsia-100/90 dark:bg-fuchsia-500/20",
    },

    neutral: {
        border: "border-stone-300 dark:border-zinc-700/70",
        ring: "ring-stone-200/70 dark:ring-zinc-800/60",
        accent: "bg-stone-600 dark:bg-zinc-400",
        title: "text-stone-950 dark:text-zinc-50",
        track: "bg-stone-200/80 dark:bg-zinc-500/20",
    },

    blue: {
        border: "border-sky-300/90 dark:border-sky-700/60",
        ring: "ring-sky-200/60 dark:ring-sky-800/40",
        accent: "bg-sky-600 dark:bg-sky-400",
        title: "text-sky-950 dark:text-sky-100",
        track: "bg-sky-100/90 dark:bg-sky-500/20",
    },

    emerald: {
        border: "border-emerald-300/90 dark:border-emerald-700/60",
        ring: "ring-emerald-200/60 dark:ring-emerald-800/40",
        accent: "bg-emerald-600 dark:bg-emerald-400",
        title: "text-emerald-950 dark:text-emerald-100",
        track: "bg-emerald-100/90 dark:bg-emerald-500/20",
    },

    cyan: {
        border: "border-cyan-300/90 dark:border-cyan-700/60",
        ring: "ring-cyan-200/60 dark:ring-cyan-800/40",
        accent: "bg-cyan-600 dark:bg-cyan-400",
        title: "text-cyan-950 dark:text-cyan-100",
        track: "bg-cyan-100/90 dark:bg-cyan-500/20",
    },

    red: {
        border: "border-red-300/90 dark:border-red-700/60",
        ring: "ring-red-200/60 dark:ring-red-800/40",
        accent: "bg-red-600 dark:bg-red-400",
        title: "text-red-950 dark:text-red-100",
        track: "bg-red-100/90 dark:bg-red-500/20",
    },

    orange: {
        border: "border-orange-300/90 dark:border-orange-700/60",
        ring: "ring-orange-200/60 dark:ring-orange-800/40",
        accent: "bg-orange-600 dark:bg-orange-400",
        title: "text-orange-950 dark:text-orange-100",
        track: "bg-orange-100/90 dark:bg-orange-500/20",
    },

    purple: {
        border: "border-violet-300/90 dark:border-violet-700/60",
        ring: "ring-violet-200/60 dark:ring-violet-800/40",
        accent: "bg-violet-600 dark:bg-violet-400",
        title: "text-violet-950 dark:text-violet-100",
        track: "bg-violet-100/90 dark:bg-violet-500/20",
    },

    indigo: {
        border: "border-indigo-300/90 dark:border-indigo-700/60",
        ring: "ring-indigo-200/60 dark:ring-indigo-800/40",
        accent: "bg-indigo-600 dark:bg-indigo-400",
        title: "text-indigo-950 dark:text-indigo-100",
        track: "bg-indigo-100/90 dark:bg-indigo-500/20",
    },

    amber: {
        border: "border-amber-400/80 dark:border-amber-700/60",
        ring: "ring-amber-200/70 dark:ring-amber-800/40",
        accent: "bg-amber-600 dark:bg-amber-400",
        title: "text-amber-950 dark:text-amber-100",
        track: "bg-amber-100/90 dark:bg-amber-500/20",
    },

    yellow: {
        border: "border-yellow-400/80 dark:border-yellow-700/60",
        ring: "ring-yellow-200/70 dark:ring-yellow-800/40",
        accent: "bg-yellow-600 dark:bg-yellow-400",
        title: "text-yellow-950 dark:text-yellow-100",
        track: "bg-yellow-100/90 dark:bg-yellow-400/20",
    },

    lime: {
        border: "border-lime-400/80 dark:border-lime-700/60",
        ring: "ring-lime-200/70 dark:ring-lime-800/40",
        accent: "bg-lime-600 dark:bg-lime-400",
        title: "text-lime-950 dark:text-lime-100",
        track: "bg-lime-100/90 dark:bg-lime-500/20",
    },
};

export function Panel({
    title,
    subtitle,
    tone = "blue",
    headingLevel = "h3",
    headerAddon,
    defaultOpen = false,
    collapsible = true,
    preferenceKey,
    children,
}: {
    title: string;
    subtitle?: string;
    tone?: PanelTone;
    headingLevel?: "h2" | "h3";
    headerAddon?: React.ReactNode;
    defaultOpen?: boolean;
    collapsible?: boolean;
    preferenceKey?: string;
    children: React.ReactNode;
}) {
    const { preferences, setPreference } = useProgress();
    const storedOpen = preferenceKey
        ? preferences[`panel.${preferenceKey}`]
        : undefined;
    const [localOpen, setLocalOpen] = useState(defaultOpen);
    const open = collapsible
        ? typeof storedOpen === "boolean"
            ? storedOpen
            : localOpen
        : true;
    const [hasOpened, setHasOpened] = useState(
        collapsible ? open : true,
    );
    const panelId = React.useId();
    const titleId = `${panelId}-title`;
    const subtitleId = subtitle ? `${panelId}-subtitle` : undefined;
    const contentId = `${panelId}-content`;
    const t = toneClasses[tone];
    const HeadingTag = headingLevel;

    React.useEffect(() => {
        if (open) setHasOpened(true);
    }, [open]);

    const toggleOpen = () => {
        const nextOpen = !open;
        if (preferenceKey) {
            setPreference(`panel.${preferenceKey}`, nextOpen);
        } else {
            setLocalOpen(nextOpen);
        }
    };

    return (
        <section
            className="grimoire-panel transition-colors"
            data-panel-title={title}
            aria-labelledby={titleId}
            aria-describedby={subtitleId}
        >
            <div className={`grimoire-panel-inner border-l-[3px] ${t.border}`}>
                <header
                    className={`grimoire-panel-header group relative grid w-full items-center gap-x-3.5 gap-y-2 px-4 py-3 text-left text-stone-900 transition-colors sm:px-5 sm:py-3.5 dark:text-zinc-50 ${
                        collapsible
                            ? `grid-cols-[auto_minmax(0,1fr)_auto] ${
                                  headerAddon
                                      ? "lg:grid-cols-[auto_minmax(0,1fr)_minmax(15rem,19rem)_auto]"
                                      : ""
                              }`
                            : `grid-cols-[auto_minmax(0,1fr)] ${
                                  headerAddon
                                      ? "lg:grid-cols-[auto_minmax(0,1fr)_minmax(15rem,19rem)]"
                                      : ""
                              }`
                    }`}
                >
                    <span
                        aria-hidden="true"
                        className="grimoire-seal mx-1 h-3.5 w-3.5 shrink-0"
                    >
                        <span className={`grimoire-seal-core ${t.accent}`} />
                    </span>
                    <div className="min-w-0 self-center">
                        <HeadingTag
                            id={titleId}
                            className={`font-display text-base font-bold leading-tight tracking-wide sm:text-lg ${t.title}`}
                        >
                            {title}
                        </HeadingTag>
                        {subtitle ? (
                            <p
                                id={subtitleId}
                                className="mt-1 min-w-0 font-serif text-xs leading-snug text-stone-700 sm:text-sm dark:text-zinc-300"
                            >
                                {subtitle}
                            </p>
                        ) : null}
                    </div>
                    {headerAddon ? (
                        <div
                            className={
                                collapsible
                                    ? "col-span-2 col-start-2 row-start-2 min-w-0 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:self-center"
                                    : "col-start-2 row-start-2 min-w-0 lg:col-start-3 lg:row-start-1 lg:self-center"
                            }
                        >
                            {headerAddon}
                        </div>
                    ) : null}
                    {collapsible ? (
                        <>
                            <span
                                aria-hidden="true"
                                className={`col-start-3 row-start-1 flex min-h-9 w-11 shrink-0 items-center justify-center gap-1 justify-self-end rounded-sm border border-amber-800/35 px-2 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-wider text-stone-900 dark:border-amber-400/35 dark:text-zinc-100 sm:w-[4.9rem] ${
                                    headerAddon
                                        ? "lg:col-start-4"
                                        : "lg:col-start-3"
                                } ${t.track}`}
                            >
                                <span className="hidden sm:inline">
                                    {open ? "Hide" : "Show"}
                                </span>
                                {open ? (
                                    <ChevronUp className="h-4 w-4" />
                                ) : (
                                    <ChevronDown className="h-4 w-4" />
                                )}
                            </span>
                            <button
                                type="button"
                                onClick={toggleOpen}
                                aria-controls={hasOpened ? contentId : undefined}
                                aria-describedby={subtitleId}
                                aria-expanded={open}
                                aria-labelledby={titleId}
                                className="absolute inset-0 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-700 dark:focus-visible:ring-amber-300"
                            />
                        </>
                    ) : null}
                </header>

                {hasOpened ? (
                    <div
                        id={contentId}
                        hidden={!open}
                        className="grimoire-panel-body bg-[#fffdf8] dark:bg-[#0e111a]/75"
                    >
                        <div className="space-y-4 p-4 text-sm text-stone-800 sm:p-5 dark:text-zinc-100">
                            {children}
                        </div>
                    </div>
                ) : null}
            </div>
        </section>
    );
}
