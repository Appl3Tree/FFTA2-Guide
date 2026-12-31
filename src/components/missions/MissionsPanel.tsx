import React from "react";
import { ALL_MISSIONS } from "../../data/missions/allMissions";
import type { CheckedMap } from "../../lib/progressSync";
import type { Mission } from "../../types/ffta2";
import { useChecklistPreferences } from "../ChecklistPreferencesContext";
import { useCompanion } from "../CompanionContext";
import { useCheckedProgress } from "../ProgressContext";
import { MissionTabs } from "./MissionTabs";

const QUEST_REPORT_MISSIONS = ALL_MISSIONS.filter(
    (mission) => mission.arc !== "EX" && mission.arc !== "ME",
);
const OTHER_MISSIONS = ALL_MISSIONS.filter(
    (mission) => mission.arc === "EX" || mission.arc === "ME",
);

function countCompleted(missions: readonly Mission[], checked: CheckedMap) {
    let completed = 0;
    for (const mission of missions) {
        if (checked[`mission:${mission.id}`]) completed += 1;
    }
    return completed;
}

export function MissionsPanel() {
    const { checked } = useCheckedProgress();
    const { isScopeEnabled } = useChecklistPreferences();
    const { playstyle, completion } = useCompanion();
    const questReportEnabled = isScopeEnabled("missions", "quest-report");
    const otherMissionsEnabled = isScopeEnabled("missions", "other-missions");

    const counts = React.useMemo(() => {
        const entries: { label: string; completed: number; total: number }[] = [];
        if (!questReportEnabled && !otherMissionsEnabled) return entries;

        if (playstyle !== "100%") {
            entries.push({
                label: "Story & cutoffs",
                completed: completion.storyMissionsCompleted,
                total: completion.storyMissionsTotal,
            });
            if (playstyle === "platinum") {
                entries.push({
                    label: "RetroAchievements",
                    completed: completion.retroCompleted,
                    total: completion.retroTotal,
                });
            }
        } else {
            if (questReportEnabled) {
                entries.push({
                    label: "Quest Report",
                    completed: countCompleted(QUEST_REPORT_MISSIONS, checked),
                    total: QUEST_REPORT_MISSIONS.length,
                });
            }
            if (otherMissionsEnabled) {
                entries.push({
                    label: "Other missions & events",
                    completed: countCompleted(OTHER_MISSIONS, checked),
                    total: OTHER_MISSIONS.length,
                });
            }
            entries.push({
                label: "Route pickups",
                completed: completion.pickupsCompleted,
                total: completion.pickupsTotal,
            });
        }
        return entries;
    }, [checked, completion, otherMissionsEnabled, playstyle, questReportEnabled]);

    return (
        <>
            {counts.length > 0 ? (
                <dl
                    aria-label="Mission checklist progress"
                    className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[color:var(--rift-muted)]"
                >
                    {counts.map(({ label, completed, total }) => (
                        <div key={label} className="flex items-baseline gap-1.5">
                            <dt>{label}</dt>
                            <dd className="font-semibold tabular-nums text-[color:var(--rift-ink)]">
                                {completed}/{total}
                            </dd>
                        </div>
                    ))}
                </dl>
            ) : null}
            <MissionTabs />
        </>
    );
}
