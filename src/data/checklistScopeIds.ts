import type { EquipmentMeta } from "./equipment/equipment";
import type { GlobalRetroAchievement, Mission } from "../types/ffta2";

export function scopeSlug(value: string): string {
    return value
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

export function missionScopeId(mission: Pick<Mission, "arc">): string {
    return mission.arc === "EX" || mission.arc === "ME"
        ? "other-missions"
        : "quest-report";
}

export function globalRetroScopeId(
    achievement: Pick<GlobalRetroAchievement, "category">,
): string {
    return `global-${scopeSlug(achievement.category ?? "Miscellaneous")}`;
}

export function equipmentScopeId(item: Pick<EquipmentMeta, "category">): string {
    return scopeSlug(item.category ?? "Other");
}

export function bazaarScopeId(
    categoryOrItem?: string | Pick<EquipmentMeta, "category"> | null,
): string {
    if (typeof categoryOrItem === "string") {
        return scopeSlug(categoryOrItem || "Other");
    }
    return scopeSlug(categoryOrItem?.category ?? "Other");
}

export function clanTrialScopeId(trial: string | { id: string }): string {
    return typeof trial === "string" ? trial : trial.id;
}
