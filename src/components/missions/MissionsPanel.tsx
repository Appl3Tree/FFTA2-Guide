import React from "react";
import { ALL_MISSIONS } from "../../data/missions/allMissions";
import { useCheckedProgress } from "../ProgressContext";
import { Panel } from "../ui/Panel";
import { PanelProgress } from "../ui/PanelProgress";
import { MissionTabs } from "./MissionTabs";
import { useChecklistPreferences } from "../ChecklistPreferencesContext";
import { useCompanion } from "../CompanionContext";

const QUEST_REPORT_MISSIONS = ALL_MISSIONS.filter(
    (mission) => mission.arc !== "EX" && mission.arc !== "ME",
);
const OTHER_MISSIONS = ALL_MISSIONS.filter(
    (mission) => mission.arc === "EX" || mission.arc === "ME",
);

export function MissionsPanel() {
    const { checked } = useCheckedProgress();
    const { isChecklistEnabled, isScopeEnabled } = useChecklistPreferences();
    const { playstyle, completion } = useCompanion();
    const trackingEnabled = isChecklistEnabled("missions");
    const questReportEnabled = isScopeEnabled("missions", "quest-report");
    const otherMissionsEnabled = isScopeEnabled("missions", "other-missions");

    const {
        trackedQuestReportMissions,
        trackedOtherMissions,
        completedQuestReportMissions,
        completedOtherMissions,
    } = React.useMemo(() => {
        const questReport = questReportEnabled ? QUEST_REPORT_MISSIONS : [];
        const other = otherMissionsEnabled ? OTHER_MISSIONS : [];
        return {
            trackedQuestReportMissions: questReport,
            trackedOtherMissions: other,
            completedQuestReportMissions: questReport.filter(
                (mission) => checked[`mission:${mission.id}`],
            ).length,
            completedOtherMissions: other.filter(
                (mission) => checked[`mission:${mission.id}`],
            ).length,
        };
    }, [checked, otherMissionsEnabled, questReportEnabled]);

    const hasTrackedMissions =
        trackedQuestReportMissions.length > 0 || trackedOtherMissions.length > 0;

    return (
        <Panel
            title="Missions Hub"
            subtitle={`${QUEST_REPORT_MISSIONS.length} Quest Report missions plus ${OTHER_MISSIONS.length} optional missions and map events.`}
            tone="purple"
            defaultOpen
            collapsible={false}
            headerAddon={trackingEnabled && hasTrackedMissions ? (
                <div className="grid gap-2.5">
                    {playstyle === "story" ? (
                        <PanelProgress
                            completed={completion.storyMissionsCompleted}
                            label="Story & Permanent Cutoffs"
                            meta="22 Story + ME-08 & D4-07"
                            tone="amber"
                            total={completion.storyMissionsTotal}
                        />
                    ) : playstyle === "platinum" ? (
                        <>
                            <PanelProgress
                                completed={completion.storyMissionsCompleted}
                                label="Story & Permanent Cutoffs"
                                tone="amber"
                                total={completion.storyMissionsTotal}
                            />
                            <PanelProgress
                                completed={completion.retroCompleted}
                                label="RetroAchievements (185)"
                                tone="violet"
                                total={completion.retroTotal}
                            />
                        </>
                    ) : (
                        <>
                            {trackedQuestReportMissions.length > 0 ? (
                                <PanelProgress
                                    completed={completedQuestReportMissions}
                                    label="Quest Report"
                                    tone="violet"
                                    total={trackedQuestReportMissions.length}
                                />
                            ) : null}
                            {trackedOtherMissions.length > 0 ? (
                                <PanelProgress
                                    completed={completedOtherMissions}
                                    label="Other missions & map events"
                                    tone="amber"
                                    total={trackedOtherMissions.length}
                                />
                            ) : null}
                            <PanelProgress
                                completed={completion.pickupsCompleted}
                                label="Local Route Pickups (True 100%)"
                                tone="cyan"
                                total={completion.pickupsTotal}
                            />
                        </>
                    )}
                </div>
            ) : undefined}
        >
            <MissionTabs />
        </Panel>
    );
}
