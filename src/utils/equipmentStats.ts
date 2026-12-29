import type { EquipmentMeta } from "../data/equipment/equipment";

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
