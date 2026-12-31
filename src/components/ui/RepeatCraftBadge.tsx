import { RefreshCw } from "lucide-react";
import { getRepeatCraftCaveat } from "../../data/bazaarRepeatCraft";

const REPEAT_CRAFT_EXPLANATION =
    "Only one copy is stocked per submission; buy it, then submit fresh ingredients to restock another copy.";

export function RepeatCraftBadge({
    recipeId,
    result,
}: {
    recipeId?: string;
    result?: string;
}) {
    const caveat =
        (recipeId ? getRepeatCraftCaveat(recipeId) : null) ??
        (result ? getRepeatCraftCaveat(result) : null);
    const label = caveat ? "1 stock · Unique Strawood" : "Repeat craft";
    const explanation = caveat ?? REPEAT_CRAFT_EXPLANATION;

    return (
        <span
            className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[0.7rem] font-semibold text-amber-900 dark:border-amber-400/60 dark:bg-amber-400/10 dark:text-amber-200"
            aria-label={`${label}. ${explanation}`}
            title={explanation}
        >
            <RefreshCw aria-hidden="true" size={12} strokeWidth={2.2} />
            {label}
        </span>
    );
}
