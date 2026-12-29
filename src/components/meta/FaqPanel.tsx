import React from "react";
import { ChevronDown, HelpCircle, Search } from "lucide-react";
import { FAQ_ITEMS } from "../../data/meta/faq";
import { Panel } from "../ui/Panel";
import { useGuidePreference } from "../ProgressContext";

export function FaqPanel() {
    const [query, setQuery] = useGuidePreference("filters.faq.query", "");
    const [openQuestions, setOpenQuestions] = useGuidePreference<
        Record<string, boolean>
    >("disclosure.faq.questions", {});
    const filteredItems = React.useMemo(() => {
        const normalized = query.trim().toLowerCase();
        if (!normalized) return FAQ_ITEMS;

        return FAQ_ITEMS.filter((item) =>
            [
                item.question,
                item.answer,
                ...item.tags,
            ]
                .join(" ")
                .toLowerCase()
                .includes(normalized),
        );
    }, [query]);

    return (
        <Panel
            title="FAQ"
            subtitle="Quick answers to the questions that tend to come up while planning a run."
            tone="indigo"
            preferenceKey="start.faq"
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <p className="text-sm text-stone-700 dark:text-zinc-200">
                        Practical answers for common planning, mission, law, job,
                        and progression questions.
                    </p>
                    <label className="relative block">
                        <span className="sr-only">Search FAQ answers</span>
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500 dark:text-zinc-400" />
                        <input
                            type="search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search failed missions, auctions, Scions, Bazaar..."
                            className="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-9 py-2 text-base text-stone-900 placeholder:text-stone-500 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:text-sm dark:border-zinc-700 dark:bg-zinc-950/70 dark:text-zinc-50 dark:placeholder:text-zinc-400 dark:focus:border-indigo-500 dark:focus:ring-indigo-300/60"
                        />
                    </label>
                    {query.trim() && (
                        <p className="text-xs text-stone-600 dark:text-zinc-400">
                            Showing {filteredItems.length} of {FAQ_ITEMS.length} answers.
                        </p>
                    )}
                </div>

                {filteredItems.length === 0 ? (
                    <p className="rounded-lg border border-stone-300 bg-white/80 p-3 text-sm text-stone-700 dark:border-zinc-700/70 dark:bg-zinc-900/40 dark:text-zinc-300">
                        No FAQ answers match that search.
                    </p>
                ) : (
                    <div className="divide-y divide-stone-200 border-y border-stone-200 dark:divide-zinc-800 dark:border-zinc-800">
                        {filteredItems.map((item) => {
                            const isOpen = openQuestions[item.id] === true;
                            const answerId = `faq-answer-${item.id}`;

                            return (
                                <article key={item.id}>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenQuestions((current) => ({
                                                ...current,
                                                [item.id]: !isOpen,
                                            }))
                                        }
                                        aria-controls={
                                            isOpen ? answerId : undefined
                                        }
                                        aria-expanded={isOpen}
                                        className="flex min-h-14 w-full items-center gap-3 px-2 py-2.5 text-left transition-colors hover:bg-stone-100/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-600 dark:hover:bg-zinc-900/60 dark:focus-visible:ring-indigo-300"
                                    >
                                        <HelpCircle className="h-4 w-4 shrink-0 text-stone-600 dark:text-zinc-400" />
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-sm font-semibold leading-snug text-stone-950 dark:text-zinc-50">
                                                {item.question}
                                            </span>
                                            <span className="mt-1 flex flex-wrap gap-1.5">
                                                {item.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="rounded-full bg-stone-200/90 px-2 py-0.5 text-[0.65rem] font-semibold uppercase text-stone-800 dark:bg-zinc-800 dark:text-zinc-200"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </span>
                                        </span>
                                        <ChevronDown
                                            aria-hidden="true"
                                            className={`h-4 w-4 shrink-0 text-stone-600 transition-transform dark:text-zinc-400 ${
                                                isOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>
                                    {isOpen ? (
                                        <p
                                            id={answerId}
                                            className="px-9 pb-4 text-sm leading-relaxed text-stone-800 dark:text-zinc-200"
                                        >
                                            {item.answer}
                                        </p>
                                    ) : null}
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </Panel>
    );
}
