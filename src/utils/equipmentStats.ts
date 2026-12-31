import {
    ARMOR_RULES,
    HELMET_RULES,
    SHIELD_RULE,
    WEAPON_RULES,
    type EquipRule,
    type EquipmentMeta,
} from "../data/equipment/equipment";

export interface EquipmentStatEntry {
    label: string;
    value: string;
    isNegative: boolean;
}

export function buildEquipmentStatEntries(
    item: EquipmentMeta,
): EquipmentStatEntry[] {
    const entries: EquipmentStatEntry[] = [];

    const pushNumeric = (
        label: string,
        raw: number | undefined,
        alwaysSign = false,
    ) => {
        if (raw == null || raw === 0) return;
        const formatted =
            alwaysSign && raw > 0 ? `+${raw}` : String(raw);
        entries.push({
            label,
            value: formatted,
            isNegative: raw < 0,
        });
    };

    pushNumeric("ATK", item.atk);
    pushNumeric("DEF", item.def);
    pushNumeric("MAG", item.mag);
    pushNumeric("RST", item.rst);
    pushNumeric("EVA", item.eva);
    pushNumeric("SPD", item.spd);
    pushNumeric("Jump", item.jump);
    pushNumeric("Move bonus", item.moveBonus, true);
    pushNumeric("Jump bonus", item.jumpBonus, true);

    if (item.rangeMin != null && item.rangeMax != null) {
        const rangeValue =
            item.rangeMin === item.rangeMax
                ? `${item.rangeMin}`
                : `${item.rangeMin}-${item.rangeMax}`;
        entries.push({
            label: "Range",
            value: rangeValue,
            isNegative: false,
        });
    }

    return entries;
}

export interface EquipmentRuleDisplayEntry {
    label: string;
    value: string;
}

export function buildEquipmentRuleEntries(
    item: EquipmentMeta,
): EquipmentRuleDisplayEntry[] {
    const cat = item.category;
    let rule: EquipRule | undefined;

    if (cat === "Weapon" && item.weaponType) {
        rule = WEAPON_RULES[item.weaponType];
    } else if (cat === "Helmet" && item.helmetType) {
        rule = HELMET_RULES[item.helmetType];
    } else if (cat === "Armor" && item.armorType) {
        rule = ARMOR_RULES[item.armorType];
    } else if (cat === "Shield") {
        rule = SHIELD_RULE;
    }

    if (!rule) return [];

    const entries: EquipmentRuleDisplayEntry[] = [];
    const altPassives = rule.alternativePassives?.length
        ? rule.alternativePassives.join(" / ")
        : null;

    if (rule.allowedJobs && rule.allowedJobs.length > 0) {
        entries.push({
            label: "Equippable by",
            value: altPassives
                ? `${rule.allowedJobs.join(", ")} — OR any job with ${altPassives}`
                : rule.allowedJobs.join(", "),
        });
    } else if (rule.disallowedJobs && rule.disallowedJobs.length > 0) {
        entries.push({
            label: "Equippable by",
            value: altPassives
                ? `Everyone except ${rule.disallowedJobs.join(", ")} — OR any job with ${altPassives}`
                : `Everyone except ${rule.disallowedJobs.join(", ")}`,
        });
    }

    if (rule.handsRequired) {
        entries.push({
            label: "Hands",
            value:
                rule.handsRequired === 1 ? "1 (one-handed)" : "2 (two-handed)",
        });
    }

    if (typeof rule.canDualWield === "boolean") {
        entries.push({
            label: "Dual-wield",
            value: rule.canDualWield ? "Yes" : "No",
        });
    }

    if (rule.requiresPassives && rule.requiresPassives.length > 0) {
        entries.push({
            label: "Requires passive",
            value: rule.requiresPassives.join(", "),
        });
    }

    if (rule.incompatiblePassives && rule.incompatiblePassives.length > 0) {
        entries.push({
            label: "Incompatible",
            value: rule.incompatiblePassives.join(", "),
        });
    }

    if (rule.genderRestriction === "femaleOnly") {
        entries.push({
            label: "Gender",
            value: altPassives
                ? `Female units — OR any unit with ${altPassives}`
                : "Female only (unless a passive allows)",
        });
    } else if (!rule.allowedJobs?.length && !rule.disallowedJobs?.length && altPassives) {
        entries.push({
            label: "Or via passive",
            value: altPassives,
        });
    }

    return entries;
}
