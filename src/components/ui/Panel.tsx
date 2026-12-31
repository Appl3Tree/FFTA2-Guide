import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { PanelTone } from "../../types/ffta2";
import { useProgress } from "../ProgressContext";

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
    const sealAccent = tone === "neutral"
        ? "bg-stone-500 dark:bg-stone-400"
        : tone === "red"
          ? "bg-[var(--rift-crimson)]"
          : "bg-[var(--rift-gold)]";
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
            <div className="grimoire-panel-inner">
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
                        <span className={`grimoire-seal-core ${sealAccent}`} />
                    </span>
                    <div className="min-w-0 self-center">
                        <HeadingTag
                            id={titleId}
                            className="font-display text-base font-bold leading-tight tracking-wide text-[color:var(--rift-ink)] sm:text-lg"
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
                                className={`grimoire-chip col-start-3 row-start-1 min-h-9 w-11 shrink-0 justify-center justify-self-end font-mono uppercase tracking-wide sm:w-[4.9rem] ${
                                    headerAddon
                                        ? "lg:col-start-4"
                                        : "lg:col-start-3"
                                }`}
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
                                className="absolute inset-0 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700 dark:focus-visible:ring-amber-300"
                            />
                        </>
                    ) : null}
                </header>

                {hasOpened ? (
                    <div
                        id={contentId}
                        hidden={!open}
                        className="grimoire-panel-body"
                    >
                        <div className="space-y-4 p-4 text-sm text-stone-800 sm:p-5 dark:text-stone-100">
                            {children}
                        </div>
                    </div>
                ) : null}
            </div>
        </section>
    );
}
