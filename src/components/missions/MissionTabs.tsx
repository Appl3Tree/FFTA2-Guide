import React from "react";
import {
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Focus,
    Play,
    RotateCcw,
    Search,
    SlidersHorizontal,
    Sparkles,
    Sun,
} from "lucide-react";
import {
    CrimsonQuillCursor,
    JyllandCompassIcon,
    PubNoticeBoardIcon,
    WingedGrimoireIcon,
} from "../ui/GameIcons";
import { ALL_MISSIONS } from "../../data/missions/allMissions";
import { STORY_MAIN_MISSIONS } from "../../data/missions/storyMain";
import type { Mission } from "../../types/ffta2";
import type { MissionTag } from "../../data/missions/missionTags";
import { RETRO_ACHIEVEMENTS_BY_MISSION_ID } from "../../data/retroAchievements";
import { missionScopeId } from "../../data/checklistScopeIds";
import {
    getMergedMissionTags,
    getMissionSearchScore,
} from "../../utils/missionSearch";
import { useChecklistPreferences } from "../ChecklistPreferencesContext";
import { useCheckedProgress, useGuidePreference } from "../ProgressContext";
import { useCompanion } from "../CompanionContext";
import { useWakeLock } from "../../hooks/useWakeLock";
import {
    MISSION_RECOVERY_META,
    PRE_CUTOFF_GATES,
    PRE_CUTOFF_GATE_BY_AFTER_MISSION_ID,
} from "../../data/companionData";
import { MissionCard } from "./MissionCard";
import { PreCutoffGateCard } from "./CompanionMissionWidgets";

type ArcFilter =
    | "ALL"
    | "A1" | "A2" | "A3" | "A4" | "A5"
    | "B1" | "B2" | "B3" | "B4" | "B5"
    | "C1" | "C2" | "C3" | "C4" | "C5"
    | "D1" | "D2" | "D3" | "D4" | "D5"
    | "E1" | "E2" | "E3" | "E4" | "E5"
    | "EX"
    | "ME";

type CompletionFilter = "ALL" | "COMPLETED" | "NOT_COMPLETED";
type MissionViewMode = "route" | "index";

interface StoryCheckpointCallout {
    id: string;
    afterMissionId: string;
    tone: "danger" | "amber" | "neutral";
    badge: string;
    title: string;
    summary: string;
    inlineMissionIds: readonly string[];
}

const STORY_CHRONOLOGICAL_IDS: readonly string[] = STORY_MAIN_MISSIONS.map(
    (mission) => mission.id,
);

const STORY_CHECKPOINTS_BY_MISSION_ID: Readonly<
    Record<string, readonly StoryCheckpointCallout[]>
> = {
    "B2-11": [
        {
            id: "checkpoint-auctions",
            afterMissionId: "B2-11",
            tone: "neutral",
            badge: "System Unlock",
            title: "Auction House Opens Across Jylland",
            summary:
                "Complete the introductory auction at Camoa or Graszton — its month sets your annual 20-day Auction Season (recurs every 240-day year, 20 CP per house). Win 1st place 5 times for Region Master (20% off local shop purchases, +20% sell price, 50% pub fee adjustment) and sweep a city's territories post-intro for Champions for Life and next year's Artifact Auctions (Grand Prizes: Ribbon, Ninja Tabi, Angel Ring, Tournesol; Cinquedea and Faerie Shoes are Camoa artifact lots). Save one day before Auction Season opens to reroll pools.",
            inlineMissionIds: [],
        },
    ],
    "C3-01": [
        {
            id: "checkpoint-brightmoon-tor-1",
            afterMissionId: "C3-01",
            tone: "neutral",
            badge: "Endgame Tower Unlock",
            title: "Brightmoon Tor Tower 1 — The Sun Seal Chain",
            summary:
                "Mountain Watch opens the final Seal quest for Brightmoon Tor Tower 1 in Graszton (Melby Point): clear A1-15 (The Star Seal) → A2-03 (The Moon Seal) and E1-02 (Bonga Bugle - Silversun), then complete A2-02 (The Sun Seal — Phase 1 bans Items, so do not use Phoenix Down) and read the Rumor \"The Mysterious Tower\". Bring a Thief with Steal Accessory to steal Orb of Minwu from Blackwinds on Floors 1–3, plus Faerie Shoes or a Gria for the Floor 3 Crimson Tear urn.",
            inlineMissionIds: ["A2-02", "E1-02"],
        },
    ],
    "D4-01": [
        {
            id: "checkpoint-flutegrass-ponr",
            afterMissionId: "D4-01",
            tone: "danger",
            badge: "Permanent Missable Cutoff",
            title: "Flutegrass Detour (ME-08) — Clear Inside Making Music Before Turn-In or Bazaar!",
            summary:
                "PERMANENT MISSABLE CUTOFF: Do NOT wait until D4-01 is turned in! Check Sant D'alsa Bluff (The Zegrots Stones) right after accepting Making Music — if not present yet, clear Aisenfield and travel STRAIGHT to Sant D'alsa Bluff BEFORE returning to Fluorgis to turn in Strawood or crafting Hurdy's Request in the Bazaar. Flutegrass is only used for Shining Lute; both Hurdy's Request crafts consume the single Strawood.",
            inlineMissionIds: ["ME-08"],
        },
    ],
    "D4-06": [
        {
            id: "checkpoint-hurdy-return",
            afterMissionId: "D4-06",
            tone: "amber",
            badge: "Story Checkpoint",
            title: "Hurdy's Return (ME-07) & Brightmoon Tor Tower 2",
            summary:
                "After Seeking the Stone, visit any town and travel to Fluorgis for Hurdy's return event (ME-07: I'm Back, Kupo!), and check Brightmoon Tor progress — clearing Tower 1 plus Seeking the Stone unlocks the pub Rumor \"The Mysterious Tower, Part 2\" for Tower 2 in Aisenfield.",
            inlineMissionIds: ["ME-07"],
        },
    ],
    "D4-16": [
        {
            id: "checkpoint-d4-07-ezel-card",
            afterMissionId: "D4-16",
            tone: "amber",
            badge: "Opens Now · Pre-E5-16 Window",
            title: "D4-07 (I've Been Had, Kupo!) Opens Now — Earn Ezel's Card Early",
            summary:
                "D4-07 opens immediately after A Request (visit any town → pub bill, Teamwork/Adaptability 28). Clearing it awards Ezel's protection card, which stops Illua from banishing the Judge on Turn 0 of E5-16 (The Ritual) so you can uphold Harming Males for My Judge!. (D4-07 remains playable later for side chains, but its E5-16 window must be prepared before entering E5-16.)",
            inlineMissionIds: ["D4-07"],
        },
        {
            id: "checkpoint-frimelda-ultima",
            afterMissionId: "D4-16",
            tone: "neutral",
            badge: "Recruit & Scion Chain",
            title: "Frimelda & Ultima Scion Chain (B5-03: Hunted — The Fallen Angel)",
            summary:
                "After clearing A Request (and B4-15: Show of Strength), accept B5-03: Hunted in Aisenfield (forced Luso, Cid, and Adelle — clear before Adelle's temporary departure after E5-01 if convenient). Protect undead Frimelda with Dark healing (not Cure), defeat Sir Luc Sardarc for The Fallen Angel and High Seraph's Plume (Ultima Scion), and advance Frimelda's recruitment chain.",
            inlineMissionIds: ["B5-03"],
        },
    ],
    "E5-06": [
        {
            id: "checkpoint-adelle-heritor",
            afterMissionId: "E5-06",
            tone: "neutral",
            badge: "Job Unlock & Recruit",
            title: "Adelle Heritor (ME-01, EX-03) & Frimelda Joins (B5-07)",
            summary:
                "Through Another's Eyes unlocks Adelle's personal Heritor questline — follow ME-01 (The Search) → EX-03 (Gifted) to unlock Adelle's exclusive Heritor job — and also opens B5-07 (Memories Forged, after B5-03) to recruit Frimelda (grab the Orb of Minwu chest on the Kthili Sands high ledge before ending the battle).",
            inlineMissionIds: ["ME-01", "EX-03", "B5-07"],
        },
    ],
    "E5-11": [
        {
            id: "checkpoint-sky-pirate",
            afterMissionId: "E5-11",
            tone: "neutral",
            badge: "Recruit Chain",
            title: "Sky Pirate Recruitment (ME-02, ME-04, ME-05 — Penelo & Vaan!)",
            summary:
                "Following Pirate Problems, visit Fluorgis for ME-02 (An Elegant Encounter — Penelo joins), complete ME-04 (Where Could He Be? — Vaan joins), and watch ME-05 (A Moment's Respite) to add both Sky Pirate and Dancer allies to your clan.",
            inlineMissionIds: ["ME-02", "ME-04", "ME-05"],
        },
        {
            id: "checkpoint-judge-cutoff",
            afterMissionId: "E5-11",
            tone: "danger",
            badge: "First-Clear Window",
            title: "Pre-E5-16 Check — Enter The Ritual With Ezel's Card (D4-07) & Uphold Harming Males",
            summary:
                "FINAL PRE-RITUAL CHECK: D4-07 itself is not lost after E5-16, but the first-clear My Judge! window requires clearing D4-07 (for Ezel's card) BEFORE entering E5-16 and then upholding Harming Males during The Ritual (leave the male Time Mage and Arcanist unharmed).",
            inlineMissionIds: ["D4-07"],
        },
    ],
    "EX-02": [
        {
            id: "checkpoint-postgame",
            afterMissionId: "EX-02",
            tone: "amber",
            badge: "Postgame Unlocks",
            title: "Postgame (Reload GAME COMPLETE): Tower 3, Al-Cid, Montblanc, Five Kings & Final Quest",
            summary:
                "Save GAME COMPLETE onto your up-to-date post-Ritual slot after the credits and reload to unlock postgame content: Brightmoon Tor Tower 3 (Zellea), Al-Cid recruitment (clear E5-15 → read An Elegant Letter → visit Targ Wood for ME-06), Montblanc (E5-12), The Five Kings (A5-14), ME-23 Of a Feather (defeat or mount Lv. 99 Redhawk for Armlet of Whispers), and after clearing all 300 Quest Report missions, read An Invitation to Combat → Sant D'alsa Bluff in Blackfrost for the 5-bout Lv. 99 Final Quest.",
            inlineMissionIds: ["E5-15", "ME-06", "E5-12", "A5-14", "ME-23"],
        },
    ],
};

const ARC_FILTERS: ArcFilter[] = [
    "ALL",
    "A1", "A2", "A3", "A4", "A5",
    "B1", "B2", "B3", "B4", "B5",
    "C1", "C2", "C3", "C4", "C5",
    "D1", "D2", "D3", "D4", "D5",
    "E1", "E2", "E3", "E4", "E5",
    "EX",
    "ME",
];

const TAG_FILTERS: MissionTag[] = [
    "story",
    "optional",
    "map-event",
    "ex-mission",
    "auction",
    "treasure",
    "missable",
    "job-unlock",
    "hunt",
    "notorious-mark",
    "multi-battle",
    "chain",
    "recruit",
    "boss",
    "collection",
    "puzzle",
    "escort",
    "protection",
    "timed",
    "law-sensitive",
    "story-cameo",
    "elite",
];

const TAG_LABELS: Partial<Record<MissionTag, string>> = {
    "job-unlock": "Job unlock",
    "map-event": "Map event",
    "ex-mission": "EX mission",
    "notorious-mark": "Mark hunt",
    "multi-battle": "Multi-battle",
    "law-sensitive": "Law sensitive",
    "story-cameo": "Story cameo",
};

const MOBILE_BATCH_SIZE = 30;
const DEFAULT_MISSION_TAGS: MissionTag[] = [];
const INPUT_DEBOUNCE_MS = 300;

function useIsDesktop(): boolean {
    const [isDesktop, setIsDesktop] = React.useState(() => {
        if (
            typeof window === "undefined" ||
            typeof window.matchMedia !== "function"
        ) {
            return false;
        }
        return window.matchMedia("(min-width: 1024px)").matches;
    });

    React.useEffect(() => {
        if (
            typeof window === "undefined" ||
            typeof window.matchMedia !== "function"
        ) {
            return;
        }
        const mediaQuery = window.matchMedia("(min-width: 1024px)");
        setIsDesktop(mediaQuery.matches);

        const handleChange = (event: MediaQueryListEvent) => {
            setIsDesktop(event.matches);
        };
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);

    return isDesktop;
}

function getTagLabel(tag: MissionTag): string {
    return TAG_LABELS[tag] ?? `${tag.charAt(0).toUpperCase()}${tag.slice(1)}`;
}

function getMissionSortKey(mission: Mission) {
    const raw = mission.id || mission.arc;
    const extraMatch = raw.match(/^(EX|ME)-?(\d+)?/i);

    if (extraMatch) {
        return {
            chapterLetter: extraMatch[1].toUpperCase() === "EX" ? "X" : "Y",
            arcNumber: 0,
            missionIndex: extraMatch[2] ? Number.parseInt(extraMatch[2], 10) : 0,
        };
    }

    const match = raw.match(/^([A-E])(\d)(?:-(\d+))?/i);
    if (!match) {
        return { chapterLetter: "Z", arcNumber: 99, missionIndex: 999 };
    }

    return {
        chapterLetter: match[1].toUpperCase(),
        arcNumber: Number.parseInt(match[2], 10),
        missionIndex: match[3] ? Number.parseInt(match[3], 10) : 0,
    };
}

function sortByArcAndIndex(left: Mission, right: Mission) {
    const leftKey = getMissionSortKey(left);
    const rightKey = getMissionSortKey(right);

    return (
        leftKey.chapterLetter.localeCompare(rightKey.chapterLetter) ||
        leftKey.arcNumber - rightKey.arcNumber ||
        leftKey.missionIndex - rightKey.missionIndex
    );
}

export function MissionTabs() {
    const { checked, setCheck } = useCheckedProgress();
    const { isChecklistEnabled, isScopeEnabled } = useChecklistPreferences();
    const { focusMode, setFocusMode, nextCutoff } = useCompanion();
    const [keepScreenAwake, setKeepScreenAwake] = React.useState(false);
    const wakeLock = useWakeLock(keepScreenAwake);
    const [focusStepIndex, setFocusStepIndex] = React.useState<number | null>(
        null,
    );
    const isDesktop = useIsDesktop();
    const [viewMode, setViewMode] = useGuidePreference<MissionViewMode>(
        "view.missions.mode",
        "route",
    );
    const [playthroughNotes, setPlaythroughNotes] = useGuidePreference(
        "notes.playthrough",
        "",
    );
    const [draftNotes, setDraftNotes] = React.useState(playthroughNotes);
    const notesTimerRef = React.useRef<number | null>(null);
    const lastCommittedNotesRef = React.useRef(playthroughNotes);

    React.useEffect(() => {
        if (playthroughNotes !== lastCommittedNotesRef.current) {
            lastCommittedNotesRef.current = playthroughNotes;
            setDraftNotes(playthroughNotes);
        }
    }, [playthroughNotes]);

    const flushNotes = React.useCallback(
        (value: string) => {
            if (notesTimerRef.current !== null) {
                window.clearTimeout(notesTimerRef.current);
                notesTimerRef.current = null;
            }
            if (value !== lastCommittedNotesRef.current) {
                lastCommittedNotesRef.current = value;
                setPlaythroughNotes(value);
            }
        },
        [setPlaythroughNotes],
    );

    const handleNotesChange = (value: string) => {
        setDraftNotes(value);
        if (notesTimerRef.current !== null) {
            window.clearTimeout(notesTimerRef.current);
        }
        notesTimerRef.current = window.setTimeout(() => {
            notesTimerRef.current = null;
            if (value !== lastCommittedNotesRef.current) {
                lastCommittedNotesRef.current = value;
                setPlaythroughNotes(value);
            }
        }, INPUT_DEBOUNCE_MS);
    };

    const [focusedStoryMissionId, setFocusedStoryMissionId] =
        React.useState<string>("");
    const [storyJump, setStoryJump] = React.useState<{ anchorId: string } | null>(null);
    const [activeArc, setActiveArc] = useGuidePreference<ArcFilter>(
        "filters.missions.arc",
        "ALL",
    );
    const [completionFilter, setCompletionFilter] =
        useGuidePreference<CompletionFilter>(
            "filters.missions.completion",
            "ALL",
        );
    const [filtersOpen, setFiltersOpen] = useGuidePreference(
        "disclosure.missions.filters",
        false,
    );
    const [missableRetrosOnly, setMissableRetrosOnly] = useGuidePreference(
        "filters.missions.missable-retros",
        false,
    );
    const [searchTerm, setSearchTerm] = useGuidePreference(
        "filters.missions.query",
        "",
    );
    const [draftSearch, setDraftSearch] = React.useState(searchTerm);
    const searchTimerRef = React.useRef<number | null>(null);
    const lastCommittedSearchRef = React.useRef(searchTerm);

    React.useEffect(() => {
        if (searchTerm !== lastCommittedSearchRef.current) {
            lastCommittedSearchRef.current = searchTerm;
            setDraftSearch(searchTerm);
        }
    }, [searchTerm]);

    const flushSearch = React.useCallback(
        (value: string) => {
            if (searchTimerRef.current !== null) {
                window.clearTimeout(searchTimerRef.current);
                searchTimerRef.current = null;
            }
            if (value !== lastCommittedSearchRef.current) {
                lastCommittedSearchRef.current = value;
                setSearchTerm(value);
            }
        },
        [setSearchTerm],
    );

    React.useEffect(
        () => () => {
            if (notesTimerRef.current !== null) {
                window.clearTimeout(notesTimerRef.current);
            }
            if (searchTimerRef.current !== null) {
                window.clearTimeout(searchTimerRef.current);
            }
        },
        [],
    );

    const [selectedMissionId, setSelectedMissionId] = useGuidePreference(
        "selection.missions.active",
        "",
    );
    const [selectedTags, setSelectedTags] = useGuidePreference<MissionTag[]>(
        "filters.missions.tags",
        DEFAULT_MISSION_TAGS,
    );
    const [visibleCount, setVisibleCount] = React.useState(MOBILE_BATCH_SIZE);
    const detailRef = React.useRef<HTMLDivElement>(null);
    const filterId = React.useId();

    React.useLayoutEffect(() => {
        if (!storyJump) return;
        const target = document.getElementById(storyJump.anchorId);
        if (!target) return;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: "instant", block: "start" });
    }, [storyJump]);

    const missionTrackingEnabled =
        isChecklistEnabled("missions") &&
        (isScopeEnabled("missions", "quest-report") ||
            isScopeEnabled("missions", "other-missions"));
    const normalizedSearch = draftSearch.trim().toLowerCase();

    const missableRetroMissionIds = React.useMemo(() => {
        const ids = new Set<string>();
        for (const [missionId, achievements] of Object.entries(
            RETRO_ACHIEVEMENTS_BY_MISSION_ID,
        )) {
            if (achievements.some((achievement) => achievement.missable)) {
                ids.add(missionId);
            }
        }
        return ids;
    }, []);

    const allMissions = React.useMemo(
        () => [...ALL_MISSIONS].sort(sortByArcAndIndex),
        [],
    );

    const missionsById = React.useMemo(() => {
        const map = new Map<string, Mission>();
        for (const mission of allMissions) {
            map.set(mission.id, mission);
        }
        return map;
    }, [allMissions]);

    const storyRouteMissions = React.useMemo(
        () =>
            STORY_CHRONOLOGICAL_IDS.map((id) => missionsById.get(id)).filter(
                (mission): mission is Mission => Boolean(mission),
            ),
        [missionsById],
    );

    const completedStoryCount = React.useMemo(
        () =>
            storyRouteMissions.reduce(
                (count, mission) =>
                    checked[`mission:${mission.id}`] ? count + 1 : count,
                0,
            ),
        [checked, storyRouteMissions],
    );

    const nextUncheckedStoryMission = React.useMemo(
        () =>
            storyRouteMissions.find(
                (mission) => !checked[`mission:${mission.id}`],
            ) ?? null,
        [checked, storyRouteMissions],
    );

    const missableMissionCount = React.useMemo(
        () =>
            allMissions.filter(
                (mission) =>
                    mission.missable ||
                    getMergedMissionTags(mission).includes("missable"),
            ).length,
        [allMissions],
    );

    const missions = React.useMemo(() => {
        let filtered = allMissions.flatMap((mission) => {
            if (activeArc !== "ALL" && mission.arc !== activeArc) return [];
            if (
                missableRetrosOnly &&
                !missableRetroMissionIds.has(mission.id)
            ) {
                return [];
            }

            const baseTags = getMergedMissionTags(mission);
            const mergedTags =
                mission.missable && !baseTags.includes("missable")
                    ? [...baseTags, "missable" as MissionTag]
                    : baseTags;
            if (
                selectedTags.length > 0 &&
                !mergedTags.some((tag) =>
                    selectedTags.includes(tag as MissionTag),
                )
            ) {
                return [];
            }

            let searchScore = 0;
            if (normalizedSearch) {
                const score = getMissionSearchScore(
                    mission,
                    normalizedSearch,
                    mergedTags,
                );
                if (score == null) return [];
                searchScore = score;
            }

            if (completionFilter !== "ALL") {
                if (!isScopeEnabled("missions", missionScopeId(mission))) {
                    return [];
                }
                const completed = Boolean(checked[`mission:${mission.id}`]);
                if (completionFilter === "COMPLETED" && !completed) return [];
                if (completionFilter === "NOT_COMPLETED" && completed) return [];
            }

            return [{ mission, searchScore }];
        });

        if (normalizedSearch) {
            const bestScore = filtered.reduce(
                (best, entry) => Math.max(best, entry.searchScore),
                0,
            );
            if (bestScore >= 900) {
                filtered = filtered.filter((entry) => entry.searchScore >= 820);
            }
            filtered.sort(
                (left, right) =>
                    right.searchScore - left.searchScore ||
                    sortByArcAndIndex(left.mission, right.mission),
            );
        }

        return filtered.map((entry) => entry.mission);
    }, [
        activeArc,
        allMissions,
        checked,
        completionFilter,
        isScopeEnabled,
        missableRetroMissionIds,
        missableRetrosOnly,
        normalizedSearch,
        selectedTags,
    ]);

    React.useEffect(() => {
        setVisibleCount(MOBILE_BATCH_SIZE);
    }, [activeArc, completionFilter, missableRetrosOnly, normalizedSearch, selectedTags]);

    React.useEffect(() => {
        if (!missionTrackingEnabled) setCompletionFilter("ALL");
    }, [missionTrackingEnabled, setCompletionFilter]);

    const selectedMission =
        missions.find((mission) => mission.id === selectedMissionId) ?? null;
    const visibleMissions = missions.slice(0, visibleCount);
    const remainingMissions = Math.max(
        0,
        missions.length - visibleMissions.length,
    );
    const activeFilterCount =
        (activeArc === "ALL" ? 0 : 1) +
        (completionFilter === "ALL" ? 0 : 1) +
        (missableRetrosOnly ? 1 : 0) +
        selectedTags.length;

    const toggleTag = (tag: MissionTag) => {
        if (viewMode === "route") {
            setViewMode("index");
        }
        setSelectedTags((current) =>
            current.includes(tag)
                ? current.filter((candidate) => candidate !== tag)
                : [...current, tag],
        );
    };

    const isFlutegrassCutoffPending =
        Boolean(checked["mission:D4-01"]) && !checked["mission:ME-08"];

    const defaultFocusIndex = React.useMemo(() => {
        if (storyRouteMissions.length === 0) return 0;
        if (isFlutegrassCutoffPending) {
            const d4Index = storyRouteMissions.findIndex(
                (mission) => mission.id === "D4-01",
            );
            if (d4Index >= 0) return d4Index;
        }
        const nextIdx = storyRouteMissions.findIndex(
            (mission) => !checked[`mission:${mission.id}`],
        );
        return nextIdx >= 0 ? nextIdx : storyRouteMissions.length - 1;
    }, [checked, isFlutegrassCutoffPending, storyRouteMissions]);

    const activeFocusIndex = Math.min(
        Math.max(0, focusStepIndex ?? defaultFocusIndex),
        Math.max(0, storyRouteMissions.length - 1),
    );
    const activeFocusMission = storyRouteMissions[activeFocusIndex] ?? null;

    const gateBeforeActiveFocus = React.useMemo(() => {
        if (!activeFocusMission) return null;
        return (
            PRE_CUTOFF_GATES.find(
                (gate) => gate.beforeMissionId === activeFocusMission.id,
            ) ?? null
        );
    }, [activeFocusMission]);

    const handleJumpToCutoff = () => {
        const { checkpointAnchorId, targetMissionId } = nextCutoff;
        if (focusMode) {
            const targetIndex = storyRouteMissions.findIndex(
                (mission) => mission.id === targetMissionId,
            );
            if (targetIndex < 0) return;
            setFocusStepIndex(targetIndex);
        } else if (!checkpointAnchorId) {
            setFocusedStoryMissionId(targetMissionId);
        }
        // Opening the preceding battle after a jump moves its checkpoint offscreen.
        setStoryJump({ anchorId: checkpointAnchorId ?? `story-mission-${targetMissionId}` });
    };

    const handleCompleteAndAdvance = () => {
        if (!activeFocusMission) return;
        setCheck(`mission:${activeFocusMission.id}`, true);
        if (activeFocusIndex < storyRouteMissions.length - 1) {
            setFocusStepIndex(activeFocusIndex + 1);
        }
    };

    const resetFilters = () => {
        setActiveArc("ALL");
        setCompletionFilter("ALL");
        setMissableRetrosOnly(false);
        setSelectedTags([]);
        setDraftSearch("");
        flushSearch("");
    };

    const selectMission = (missionId: string) => {
        setSelectedMissionId((current) =>
            current === missionId ? "" : missionId,
        );
        detailRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleResumeNextStory = () => {
        if (isFlutegrassCutoffPending) {
            setFocusedStoryMissionId("ME-08");
            setStoryJump({ anchorId: "checkpoint-flutegrass-ponr" });
            return;
        }
        const target = nextUncheckedStoryMission ?? storyRouteMissions[0];
        if (!target) return;
        setFocusedStoryMissionId(target.id);
        setStoryJump({ anchorId: `story-mission-${target.id}` });
    };

    const handleSearchChange = (value: string) => {
        setDraftSearch(value);
        if (searchTimerRef.current !== null) {
            window.clearTimeout(searchTimerRef.current);
        }
        searchTimerRef.current = window.setTimeout(() => {
            searchTimerRef.current = null;
            if (value !== lastCommittedSearchRef.current) {
                lastCommittedSearchRef.current = value;
                setSearchTerm(value);
            }
        }, INPUT_DEBOUNCE_MS);
        if (value.trim().length > 0 && viewMode === "route") {
            setViewMode("index");
        }
    };

    const missableSelected = selectedTags.includes("missable");
    const hasActiveSearchOrFilters =
        normalizedSearch.length > 0 || activeFilterCount > 0;

    return (
        <div className="space-y-4">
            {/* View Mode Switcher + Route Controls + Personal Playthrough Notes */}
            <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                        role="group"
                        aria-label="Missions view mode"
                        className="inline-flex flex-wrap gap-1 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] p-0.5"
                    >
                        <button
                            type="button"
                            aria-pressed={viewMode === "route"}
                            onClick={() => setViewMode("route")}
                            className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-800 sm:text-sm dark:focus-visible:ring-amber-300 ${
                                viewMode === "route"
                                    ? "bg-[var(--rift-vellum)] text-[color:var(--rift-ink)] underline decoration-[var(--rift-gold)] decoration-2 underline-offset-4"
                                    : "text-[color:var(--rift-muted)] hover:bg-[var(--rift-vellum)] hover:text-[color:var(--rift-ink)]"
                            }`}
                        >
                            {viewMode === "route" ? (
                                <CrimsonQuillCursor className="h-3.5 w-3.5 shrink-0 text-[color:var(--rift-gold)]" />
                            ) : null}
                            <JyllandCompassIcon className="h-4 w-4 shrink-0" />
                            <span>Story route</span>
                            {viewMode === "route" ? (
                                <span className="font-mono text-[11px] tabular-nums text-[color:var(--rift-muted)]">
                                    <span className="sr-only">completed:</span>
                                    {completedStoryCount}/{storyRouteMissions.length}
                                </span>
                            ) : null}
                        </button>
                        <button
                            type="button"
                            aria-pressed={viewMode === "index"}
                            onClick={() => setViewMode("index")}
                            className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-800 sm:text-sm dark:focus-visible:ring-amber-300 ${
                                viewMode === "index"
                                    ? "bg-[var(--rift-vellum)] text-[color:var(--rift-ink)] underline decoration-[var(--rift-gold)] decoration-2 underline-offset-4"
                                    : "text-[color:var(--rift-muted)] hover:bg-[var(--rift-vellum)] hover:text-[color:var(--rift-ink)]"
                            }`}
                        >
                            {viewMode === "index" ? (
                                <CrimsonQuillCursor className="h-3.5 w-3.5 shrink-0 text-[color:var(--rift-gold)]" />
                            ) : null}
                            <PubNoticeBoardIcon className="h-4 w-4 shrink-0" />
                            <span>All {allMissions.length} missions</span>
                        </button>
                    </div>

                    {viewMode === "route" ? (
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                aria-pressed={focusMode}
                                onClick={() => {
                                    if (!focusMode) {
                                        setFocusStepIndex(defaultFocusIndex);
                                    }
                                    setFocusMode(!focusMode);
                                }}
                                className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-800 dark:focus-visible:ring-amber-300 ${
                                    focusMode
                                        ? "border-[var(--rift-gold)] bg-[var(--rift-vellum)] text-[color:var(--rift-ink)]"
                                        : "border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] text-stone-800 hover:bg-[var(--rift-vellum)] dark:text-stone-200 dark:hover:bg-[#2a1c1f]"
                                }`}
                            >
                                <Focus
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0"
                                />
                                <span>
                                    {focusMode
                                        ? "Focus Mode: On"
                                        : "Focus Step"}
                                </span>
                            </button>

                            <button
                                type="button"
                                aria-pressed={keepScreenAwake}
                                disabled={!wakeLock.supported}
                                title={
                                    wakeLock.supported
                                        ? "Prevent phone or tablet screen from sleeping while playing side-by-side"
                                        : "This browser can't keep the screen awake"
                                }
                                onClick={() =>
                                    setKeepScreenAwake((current) => !current)
                                }
                                className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 disabled:cursor-not-allowed disabled:opacity-55 ${
                                    keepScreenAwake &&
                                    wakeLock.status === "active"
                                        ? "border-[var(--rift-gold)] bg-[var(--rift-vellum)] text-[color:var(--rift-ink)]"
                                        : "border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] text-stone-800 hover:bg-[var(--rift-vellum)] dark:text-stone-200 dark:hover:bg-[#2a1c1f]"
                                }`}
                            >
                                <Sun
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0"
                                />
                                <span>
                                    {!wakeLock.supported
                                        ? "Screen Awake Unavailable"
                                        : !keepScreenAwake
                                          ? "Keep Screen Awake"
                                          : wakeLock.status === "active"
                                            ? "Screen Awake"
                                            : wakeLock.status === "pending"
                                              ? "Waking Screen..."
                                              : "Couldn't Keep Screen Awake"}
                                </span>
                            </button>

                            {!focusMode ? (
                                <button
                                    type="button"
                                    onClick={handleResumeNextStory}
                                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 ${
                                        isFlutegrassCutoffPending
                                            ? "border-rose-400 bg-rose-50 text-rose-900 hover:bg-rose-100 focus-visible:ring-rose-600 dark:border-rose-600/70 dark:bg-rose-950/50 dark:text-rose-200 dark:hover:bg-rose-950/75"
                                            : "border-[var(--rift-gold)] bg-[var(--rift-vellum)] text-[color:var(--rift-ink)] hover:bg-[var(--rift-paper)] focus-visible:ring-amber-600"
                                    }`}
                                >
                                    {isFlutegrassCutoffPending ? (
                                        <AlertTriangle
                                            aria-hidden="true"
                                            className="h-3.5 w-3.5 shrink-0"
                                        />
                                    ) : (
                                        <Play
                                            aria-hidden="true"
                                            className="h-3.5 w-3.5 shrink-0"
                                        />
                                    )}
                                    <span>
                                        {isFlutegrassCutoffPending
                                            ? "Resume Flutegrass (ME-08)"
                                            : nextUncheckedStoryMission
                                              ? `Resume (${nextUncheckedStoryMission.id})`
                                              : "Story Complete"}
                                    </span>
                                </button>
                            ) : null}
                            {!nextCutoff.allCleared ? (
                                <button
                                    type="button"
                                    onClick={handleJumpToCutoff}
                                    className="min-h-11 rounded-sm px-2 text-xs font-semibold text-[color:var(--rift-ink)] underline decoration-[var(--rift-gold)] underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 dark:focus-visible:ring-amber-300"
                                >
                                    Jump to cutoff
                                </button>
                            ) : null}
                        </div>
                    ) : null}
                </div>

                <details className="group border-b border-[var(--rift-gold-soft)]">
                    <summary className="flex min-h-11 sm:min-h-9 cursor-pointer list-none items-center justify-between gap-2 px-2 py-2 text-xs font-semibold text-[color:var(--rift-ink)] transition-colors hover:bg-[var(--rift-vellum)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:focus-visible:ring-amber-300 [&::-webkit-details-marker]:hidden">
                        <span className="flex items-center gap-2">
                            <CrimsonQuillCursor className="h-4 w-4 shrink-0 text-[#8f1d22] dark:text-[#d9a443]" />
                            <span>Personal Playthrough Notes</span>
                            {draftNotes.trim().length > 0 ? (
                                <span className="grimoire-chip tabular-nums">
                                    {draftNotes.length.toLocaleString()} chars
                                </span>
                            ) : null}
                        </span>
                        <ChevronDown
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-stone-500 transition-transform group-open:rotate-180 dark:text-stone-400"
                        />
                    </summary>
                    <div className="space-y-2 border-t border-[var(--rift-gold-soft)] px-3 py-2.5">
                        <label className="block">
                            <span className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
                                <span>
                                    Saved automatically and included in backups.
                                </span>
                                <span className="font-mono text-[11px] tabular-nums">
                                    {draftNotes.length.toLocaleString()} /
                                    4,000
                                </span>
                            </span>
                            <textarea
                                value={draftNotes}
                                onChange={(event) =>
                                    handleNotesChange(event.target.value)
                                }
                                onBlur={(event) =>
                                    flushNotes(event.target.value)
                                }
                                maxLength={4000}
                                rows={4}
                                placeholder="Track your current party build, Bazaar targets, auction year, or side-quest reminders..."
                                className="w-full rounded-sm border border-stone-300 bg-[#fffdf8] px-3 py-2 text-sm text-stone-900 placeholder:text-stone-500 focus:border-[#9a6418] focus:outline-none focus:ring-2 focus:ring-amber-600/30 dark:border-zinc-700 dark:bg-[#140f10] dark:text-stone-100 dark:placeholder:text-stone-400"
                            />
                        </label>
                    </div>
                </details>
            </div>

            <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_auto]">
                <label className="relative block">
                    <span className="sr-only">Search missions</span>
                    <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500 dark:text-zinc-400"
                    />
                    <input
                        type="search"
                        value={draftSearch}
                        onChange={(event) =>
                            handleSearchChange(event.target.value)
                        }
                        onBlur={(event) => flushSearch(event.target.value)}
                        placeholder="Search missions, objectives, rewards, or recruits"
                        className="min-h-11 w-full rounded-sm border border-stone-300 bg-white py-2 pl-10 pr-3 text-base text-stone-900 placeholder:text-stone-500 focus:border-[#9a6418] focus:outline-none focus:ring-2 focus:ring-amber-600/30 sm:text-sm dark:border-zinc-700 dark:bg-[#171012] dark:text-stone-100 dark:placeholder:text-stone-400 dark:focus:border-amber-400"
                    />
                </label>
                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        aria-pressed={missableSelected}
                        onClick={() => toggleTag("missable")}
                        className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-sm border px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 dark:focus-visible:ring-amber-300 ${
                            missableSelected
                                ? "border-[var(--rift-gold)] bg-[var(--rift-vellum)] text-[color:var(--rift-ink)]"
                                : "border-stone-300 bg-white text-stone-800 hover:bg-stone-50 dark:border-zinc-700 dark:bg-[var(--rift-paper)] dark:text-stone-200 dark:hover:bg-[var(--rift-vellum)]"
                        }`}
                    >
                        <span>Missable</span>
                        <span className="tabular-nums text-[color:var(--rift-muted)]">
                            {missableMissionCount}
                        </span>
                    </button>
                    <button
                        type="button"
                        aria-controls={filtersOpen ? filterId : undefined}
                        aria-expanded={filtersOpen}
                        onClick={() => setFiltersOpen((open) => !open)}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-zinc-700 dark:bg-[#1e1416] dark:text-stone-200 dark:hover:bg-[#2a1c1f] dark:focus-visible:ring-amber-300"
                    >
                        <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
                        Filters
                        {activeFilterCount > 0 ? (
                            <span className="grimoire-chip grimoire-chip-highlight tabular-nums">
                                {activeFilterCount}
                            </span>
                        ) : null}
                    </button>
                </div>
            </div>

            {filtersOpen ? (
                <div
                    id={filterId}
                    className="border-y border-stone-200 py-3 dark:border-zinc-800"
                >
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <label className="text-xs font-semibold text-stone-600 dark:text-zinc-400">
                            Arc
                            <select
                                value={activeArc}
                                onChange={(event) => {
                                    const nextArc = event.target
                                        .value as ArcFilter;
                                    setActiveArc(nextArc);
                                    if (
                                        nextArc !== "ALL" &&
                                        viewMode === "route"
                                    ) {
                                        setViewMode("index");
                                    }
                                }}
                                className="mt-1 min-h-11 w-full rounded-sm border border-stone-300 bg-white px-3 py-2 text-base font-normal text-stone-900 focus:border-[#9a6418] focus:outline-none focus:ring-2 focus:ring-amber-600/30 sm:text-sm dark:border-zinc-700 dark:bg-[#171012] dark:text-stone-100 dark:focus:border-amber-400"
                            >
                                {ARC_FILTERS.map((arc) => (
                                    <option key={arc} value={arc}>
                                        {arc === "ALL" ? "All arcs" : arc}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {missionTrackingEnabled ? (
                            <label className="text-xs font-semibold text-stone-600 dark:text-zinc-400">
                                Completion
                                <select
                                    value={completionFilter}
                                    onChange={(event) =>
                                        setCompletionFilter(
                                            event.target.value as CompletionFilter,
                                        )
                                    }
                                    className="mt-1 min-h-11 w-full rounded-sm border border-stone-300 bg-white px-3 py-2 text-base font-normal text-stone-900 focus:border-[#9a6418] focus:outline-none focus:ring-2 focus:ring-amber-600/30 sm:text-sm dark:border-zinc-700 dark:bg-[#171012] dark:text-stone-100 dark:focus:border-amber-400"
                                >
                                    <option value="ALL">All missions</option>
                                    <option value="NOT_COMPLETED">Not completed</option>
                                    <option value="COMPLETED">Completed</option>
                                </select>
                            </label>
                        ) : null}

                        <label className="flex min-h-11 cursor-pointer items-center gap-2 self-end rounded-md px-2 text-sm text-stone-800 hover:bg-stone-100 focus-within:ring-2 focus-within:ring-amber-600 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:focus-within:ring-amber-300">
                            <input
                                type="checkbox"
                                checked={missableRetrosOnly}
                                onChange={(event) =>
                                    setMissableRetrosOnly(event.target.checked)
                                }
                                className="h-5 w-5 rounded border-stone-400 accent-amber-600 dark:border-zinc-500 dark:accent-amber-400"
                            />
                            Missable RetroAchievements
                        </label>

                        <button
                            type="button"
                            onClick={resetFilters}
                            disabled={activeFilterCount === 0}
                            className="inline-flex min-h-11 items-center justify-center gap-2 self-end rounded-md px-3 py-2 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-400"
                        >
                            <RotateCcw aria-hidden="true" className="h-4 w-4" />
                            Reset filters
                        </button>
                    </div>

                    <fieldset className="mt-4 border-t border-stone-200 pt-3 dark:border-zinc-800">
                        <legend className="px-1 text-xs font-semibold text-stone-600 dark:text-zinc-400">
                            Tags
                        </legend>
                        <div className="mt-2 grid grid-cols-2 gap-x-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                            {TAG_FILTERS.map((tag) => (
                                <label
                                    key={tag}
                                    className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-2 text-xs text-stone-800 transition-colors hover:bg-stone-100 focus-within:ring-2 focus-within:ring-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:focus-within:ring-emerald-300"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedTags.includes(tag)}
                                        onChange={() => toggleTag(tag)}
                                        className="h-4 w-4 shrink-0 rounded border-stone-400 accent-emerald-600 dark:border-zinc-500 dark:accent-emerald-400"
                                    />
                                    <span>{getTagLabel(tag)}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                </div>
            ) : null}

            {viewMode === "route" ? (
                <div className="space-y-4">
                    {hasActiveSearchOrFilters ? (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-vellum)] px-3.5 py-2.5 text-xs text-stone-900 dark:bg-[#23181a] dark:text-stone-100">
                            <span>
                                Active search/filters match{" "}
                                <strong className="tabular-nums">
                                    {missions.length}
                                </strong>{" "}
                                mission{missions.length === 1 ? "" : "s"} in the
                                full index.
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setViewMode("index")}
                                    className="inline-flex min-h-11 sm:min-h-9 items-center rounded-sm border border-[#8f1d22] bg-[#8f1d22] px-3 py-1.5 text-xs font-semibold text-[#fff9ec] hover:bg-[#76161a] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                                >
                                    View in All Missions Index
                                </button>
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex min-h-11 sm:min-h-9 items-center rounded-sm border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 dark:border-zinc-700 dark:bg-[#1b1315] dark:text-stone-200 dark:hover:bg-[#271b1e]"
                                >
                                    Clear filters
                                </button>
                            </div>
                        </div>
                    ) : null}

                    {focusMode && activeFocusMission ? (
                        <div
                            id={`story-mission-${activeFocusMission.id}`}
                            tabIndex={-1}
                            role="group"
                            aria-label={activeFocusMission.name}
                            className="scroll-mt-24 space-y-4 focus-visible:ring-2 focus-visible:ring-amber-700 dark:focus-visible:ring-amber-300"
                        >
                            {/* Focus Mode Thumb-Friendly Top Controls */}
                            <div className="grimoire-companion-strip flex flex-wrap items-center justify-between gap-2 rounded-sm p-3">
                                <button
                                    type="button"
                                    disabled={activeFocusIndex <= 0}
                                    onClick={() =>
                                        setFocusStepIndex(
                                            Math.max(0, activeFocusIndex - 1),
                                        )
                                    }
                                    className="inline-flex min-h-12 items-center gap-1.5 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] px-3.5 py-2 text-xs font-bold text-stone-900 transition-colors hover:bg-[var(--rift-vellum)] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-800 disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm dark:text-amber-50 dark:hover:bg-[#2a181c] dark:focus-visible:ring-amber-300"
                                >
                                    <ArrowLeft
                                        aria-hidden="true"
                                        className="h-4 w-4 shrink-0"
                                    />
                                    <span>Prev</span>
                                </button>

                                <div className="text-center">
                                    <div className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[#8e181d] dark:text-amber-300">
                                        Focus Step {activeFocusIndex + 1} of{" "}
                                        {storyRouteMissions.length}
                                    </div>
                                    <div className="font-display text-sm font-bold text-stone-950 dark:text-amber-50">
                                        {activeFocusMission.id} ·{" "}
                                        {activeFocusMission.name}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleCompleteAndAdvance}
                                    className="inline-flex min-h-12 items-center gap-1.5 rounded-sm border border-emerald-700 bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:text-sm dark:border-emerald-500 dark:bg-emerald-700 dark:hover:bg-emerald-600"
                                >
                                    <CheckCircle2
                                        aria-hidden="true"
                                        className="h-4 w-4 shrink-0"
                                    />
                                    <span>
                                        {activeFocusIndex >=
                                        storyRouteMissions.length - 1
                                            ? "Complete Final Step"
                                            : "Complete Step & Advance"}
                                    </span>
                                    {activeFocusIndex <
                                    storyRouteMissions.length - 1 ? (
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="h-4 w-4 shrink-0"
                                        />
                                    ) : null}
                                </button>
                            </div>

                            {/* Pre-Cutoff Gate guarding entry into the focused mission */}
                            {gateBeforeActiveFocus ? (
                                <PreCutoffGateCard
                                    gate={gateBeforeActiveFocus}
                                />
                            ) : null}

                            {/* Isolated Current Story Mission (expanded automatically for couch/phone readability) */}
                            <MissionCard
                                key={activeFocusMission.id}
                                mission={activeFocusMission}
                                mode="accordion"
                                forceOpen
                            />

                            {/* Live Pre-Cutoff Gate immediately following the focused mission */}
                            {PRE_CUTOFF_GATE_BY_AFTER_MISSION_ID[
                                activeFocusMission.id
                            ] ? (
                                <PreCutoffGateCard
                                    gate={
                                        PRE_CUTOFF_GATE_BY_AFTER_MISSION_ID[
                                            activeFocusMission.id
                                        ]!
                                    }
                                />
                            ) : null}

                            {/* Attached Story Checkpoints for the focused mission */}
                            {(
                                STORY_CHECKPOINTS_BY_MISSION_ID[
                                    activeFocusMission.id
                                ] ?? []
                            ).map((checkpoint) => {
                                const inlineMissions =
                                    checkpoint.inlineMissionIds
                                        .map((mid) => missionsById.get(mid))
                                        .filter((m): m is Mission =>
                                            Boolean(m),
                                        );
                                return (
                                    <aside
                                        key={checkpoint.id}
                                        id={checkpoint.id}
                                        tabIndex={-1}
                                        aria-label={checkpoint.title}
                                        className={`scroll-mt-24 space-y-2.5 rounded-sm border border-l-[3px] p-3.5 focus-visible:ring-2 focus-visible:ring-amber-700 dark:focus-visible:ring-amber-300 ${
                                            checkpoint.tone === "danger"
                                                ? "border-rose-300 border-l-[#9e1b20] bg-rose-50/60 dark:border-rose-800/70 dark:border-l-rose-500 dark:bg-rose-950/25"
                                                : checkpoint.tone === "amber"
                                                  ? "border-[var(--rift-gold-soft)] border-l-[#9a6418] bg-[#faf4e8] dark:border-l-[#d9a443] dark:bg-[#231719]"
                                                  : "border-stone-300/90 border-l-stone-500 bg-[#faf6ee] dark:border-zinc-700/80 dark:border-l-stone-400 dark:bg-[#1f1517]"
                                        }`}
                                    >
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className={`grimoire-chip ${
                                                checkpoint.tone === "danger" ? "grimoire-chip-cutoff" : ""
                                            }`}>
                                                {checkpoint.badge}
                                            </span>
                                            <h3 className="font-display text-sm font-bold tracking-wide text-stone-950 dark:text-amber-50">
                                                {checkpoint.title}
                                            </h3>
                                        </div>
                                        <p className="text-xs leading-relaxed text-stone-800 dark:text-zinc-200">
                                            {checkpoint.summary}
                                        </p>
                                        {inlineMissions.length > 0 ? (
                                            <div className="space-y-2 pt-1">
                                                {inlineMissions.map(
                                                    (inlineMission) => (
                                                        <MissionCard
                                                            key={
                                                                inlineMission.id
                                                            }
                                                            mission={
                                                                inlineMission
                                                            }
                                                            mode="accordion"
                                                            forceOpen={
                                                                inlineMission.id ===
                                                                    "ME-08" ||
                                                                inlineMission.id ===
                                                                    "D4-07"
                                                            }
                                                        />
                                                    ),
                                                )}
                                            </div>
                                        ) : null}
                                    </aside>
                                );
                            })}

                            {/* Thumb-Friendly Bottom Focus Bar */}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rift-gold-soft)] pt-3">
                                <button
                                    type="button"
                                    disabled={activeFocusIndex <= 0}
                                    onClick={() =>
                                        setFocusStepIndex(
                                            Math.max(0, activeFocusIndex - 1),
                                        )
                                    }
                                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] px-4 py-2 text-sm font-bold text-stone-900 transition-colors hover:bg-[var(--rift-vellum)] disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none dark:text-amber-50 dark:hover:bg-[#2a181c]"
                                >
                                    <ArrowLeft
                                        aria-hidden="true"
                                        className="h-4 w-4 shrink-0"
                                    />
                                    <span>Prev Step</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFocusMode(false)}
                                    className="inline-flex min-h-12 items-center justify-center rounded-sm border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                >
                                    Show Full 22-Step Route
                                </button>
                                <button
                                    type="button"
                                    onClick={handleCompleteAndAdvance}
                                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-sm border border-emerald-700 bg-emerald-700 px-4 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-800 sm:flex-none dark:border-emerald-500 dark:bg-emerald-700 dark:hover:bg-emerald-600"
                                >
                                    <CheckCircle2
                                        aria-hidden="true"
                                        className="h-4 w-4 shrink-0"
                                    />
                                    <span>
                                        {activeFocusIndex >=
                                        storyRouteMissions.length - 1
                                            ? "Complete Final Step"
                                            : "Complete Step & Advance"}
                                    </span>
                                    {activeFocusIndex <
                                    storyRouteMissions.length - 1 ? (
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="h-4 w-4 shrink-0"
                                        />
                                    ) : null}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <ol className="space-y-4">
                            {storyRouteMissions.map((mission, index) => {
                                const checkpoints =
                                    STORY_CHECKPOINTS_BY_MISSION_ID[
                                        mission.id
                                    ] ?? [];
                                const postMissionGate =
                                    PRE_CUTOFF_GATE_BY_AFTER_MISSION_ID[
                                        mission.id
                                    ];
                                const isFocused =
                                    focusedStoryMissionId === mission.id;
                                const isNextUp =
                                    nextUncheckedStoryMission?.id ===
                                    mission.id;
                                const isCompleted = Boolean(
                                    checked[`mission:${mission.id}`],
                                );

                                return (
                                    <li
                                        key={mission.id}
                                        id={`story-mission-${mission.id}`}
                                        tabIndex={-1}
                                        className="scroll-mt-24 space-y-3 focus-visible:ring-2 focus-visible:ring-amber-700 dark:focus-visible:ring-amber-300"
                                    >
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="font-mono text-[11px] font-medium text-[color:var(--rift-muted)]">
                                                        Step {index + 1} of{" "}
                                                        {
                                                            storyRouteMissions.length
                                                        }
                                                    </span>
                                                    {isNextUp ? (
                                                        <span className="grimoire-chip grimoire-chip-highlight">
                                                            <Sparkles
                                                                aria-hidden="true"
                                                                className="h-3 w-3 shrink-0"
                                                            />
                                                            Next Story Battle
                                                        </span>
                                                    ) : null}
                                                    {isCompleted ? (
                                                        <span className="grimoire-chip grimoire-chip-complete">
                                                            Completed
                                                        </span>
                                                    ) : null}
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setFocusStepIndex(
                                                            index,
                                                        );
                                                        setFocusMode(true);
                                                    }}
                                                    className="inline-flex min-h-8 items-center gap-1 rounded-sm border border-[var(--rift-gold-soft)] bg-[var(--rift-paper)] px-2 py-0.5 font-mono text-[11px] font-medium text-stone-700 transition-colors hover:bg-[var(--rift-vellum)] hover:text-stone-950 dark:text-stone-300 dark:hover:bg-[#2a1c1f] dark:hover:text-amber-100"
                                                >
                                                    <Focus
                                                        aria-hidden="true"
                                                        className="h-3 w-3 shrink-0"
                                                    />
                                                    <span>Focus Step</span>
                                                </button>
                                            </div>

                                            <MissionCard
                                                mission={mission}
                                                mode="accordion"
                                                forceOpen={isFocused}
                                            />
                                        </div>

                                        {postMissionGate ? (
                                            <PreCutoffGateCard
                                                gate={postMissionGate}
                                            />
                                        ) : null}

                                        {checkpoints.map((checkpoint) => {
                                            const inlineMissions =
                                                checkpoint.inlineMissionIds
                                                    .map((mid) =>
                                                        missionsById.get(mid),
                                                    )
                                                    .filter(
                                                        (m): m is Mission =>
                                                            Boolean(m),
                                                    );
                                            const isUrgentCutoff =
                                                checkpoint.id ===
                                                    "checkpoint-flutegrass-ponr" &&
                                                isFlutegrassCutoffPending;
                                            const calloutToneClass =
                                                checkpoint.tone === "danger"
                                                    ? `border-rose-300 border-l-[#9e1b20] bg-rose-50/60 dark:border-rose-800/70 dark:border-l-rose-500 dark:bg-rose-950/25${
                                                          isUrgentCutoff
                                                              ? " font-medium"
                                                              : ""
                                                      }`
                                                    : checkpoint.tone ===
                                                        "amber"
                                                      ? "border-[var(--rift-gold-soft)] border-l-[#9a6418] bg-[#faf4e8] dark:border-l-[#d9a443] dark:bg-[#231719]"
                                                      : "border-stone-300/90 border-l-stone-500 bg-[#faf6ee] dark:border-zinc-700/80 dark:border-l-stone-400 dark:bg-[#1f1517]";
                                            const badgeToneClass =
                                                checkpoint.tone === "danger"
                                                    ? "grimoire-chip-cutoff"
                                                    : checkpoint.tone === "amber"
                                                      ? "grimoire-chip-highlight"
                                                      : "";

                                            return (
                                                <aside
                                                    key={checkpoint.id}
                                                    id={checkpoint.id}
                                                    tabIndex={-1}
                                                    aria-label={
                                                        checkpoint.title
                                                    }
                                                    className={`ml-2 scroll-mt-24 space-y-2.5 rounded-sm border border-l-[3px] p-3.5 focus-visible:ring-2 focus-visible:ring-amber-700 sm:ml-4 dark:focus-visible:ring-amber-300 ${calloutToneClass}`}
                                                >
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span
                                                            className={`grimoire-chip ${badgeToneClass}`}
                                                        >
                                                            {checkpoint.tone ===
                                                            "danger" ? (
                                                                <AlertTriangle
                                                                    aria-hidden="true"
                                                                    className="h-3 w-3 shrink-0"
                                                                />
                                                            ) : (
                                                                <WingedGrimoireIcon className="h-3.5 w-3.5 shrink-0" />
                                                            )}
                                                            {checkpoint.badge}
                                                        </span>
                                                        <h3 className="font-display text-sm font-bold tracking-wide text-stone-950 dark:text-amber-50">
                                                            {checkpoint.title}
                                                        </h3>
                                                    </div>
                                                    <p className="text-xs leading-relaxed text-stone-800 dark:text-zinc-200">
                                                        {checkpoint.summary}
                                                    </p>
                                                    {inlineMissions.length >
                                                    0 ? (
                                                        <div className="space-y-2 pt-1">
                                                            {inlineMissions.map(
                                                                (
                                                                    inlineMission,
                                                                ) => (
                                                                    <MissionCard
                                                                        key={
                                                                            inlineMission.id
                                                                        }
                                                                        mission={
                                                                            inlineMission
                                                                        }
                                                                        mode="accordion"
                                                                        forceOpen={
                                                                            focusedStoryMissionId ===
                                                                            inlineMission.id
                                                                        }
                                                                    />
                                                                ),
                                                            )}
                                                        </div>
                                                    ) : null}
                                                </aside>
                                            );
                                        })}
                                    </li>
                                );
                            })}
                        </ol>
                    )}
                </div>
            ) : (
                <>
                    <div
                        className="flex flex-wrap items-center justify-between gap-2 border-y border-stone-200 py-2 text-xs text-stone-600 dark:border-zinc-800 dark:text-zinc-400"
                        aria-live="polite"
                    >
                        <span>
                            <span className="font-semibold tabular-nums text-stone-950 dark:text-zinc-100">
                                {missions.length}
                            </span>{" "}
                            result{missions.length === 1 ? "" : "s"}
                        </span>
                        {missions.length > visibleMissions.length ? (
                            <span className="tabular-nums lg:hidden">
                                Showing {visibleMissions.length}
                            </span>
                        ) : null}
                    </div>

                    {missions.length === 0 ? (
                        <p
                            role="status"
                            className="py-6 text-center text-sm text-stone-600 dark:text-zinc-400"
                        >
                            No missions match the current search and filters.
                        </p>
                    ) : !isDesktop ? (
                        <div className="space-y-2">
                            {visibleMissions.map((mission) => (
                                <MissionCard key={mission.id} mission={mission} />
                            ))}
                            {remainingMissions > 0 ? (
                                <div className="grid gap-2 border-t border-stone-200 pt-3 sm:grid-cols-2 dark:border-zinc-800">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setVisibleCount((count) =>
                                                Math.min(
                                                    count + MOBILE_BATCH_SIZE,
                                                    missions.length,
                                                ),
                                            )
                                        }
                                        className="inline-flex min-h-11 items-center justify-center rounded-sm border border-[var(--rift-gold)] bg-[var(--rift-vellum)] px-4 py-2 text-sm font-semibold text-[#6d1317] hover:bg-[#f1e5ce] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:bg-[#271b1e] dark:text-amber-200 dark:hover:bg-[#312125] dark:focus-visible:ring-amber-300"
                                    >
                                        Show next{" "}
                                        {Math.min(
                                            MOBILE_BATCH_SIZE,
                                            remainingMissions,
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setVisibleCount(missions.length)
                                        }
                                        className="inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-400"
                                    >
                                        Show all {missions.length}
                                    </button>
                                </div>
                            ) : null}
                        </div>
                    ) : (
                        <div className="grid h-[75vh] min-h-[38rem] max-h-[48rem] grid-cols-[minmax(18rem,0.85fr)_minmax(0,1.65fr)] overflow-hidden border-y border-stone-300 dark:border-zinc-800">
                            <nav
                                aria-label="Mission results"
                                className="min-h-0 overflow-y-auto border-r border-stone-300 bg-[#fffdf8] dark:border-zinc-800 dark:bg-transparent"
                            >
                                <ol>
                                    {missions.map((mission) => {
                                        const selected =
                                            selectedMission?.id === mission.id;
                                        const completed = Boolean(
                                            checked[`mission:${mission.id}`],
                                        );
                                        const rowTrackingEnabled =
                                            isScopeEnabled(
                                                "missions",
                                                missionScopeId(mission),
                                            );
                                        return (
                                            <li
                                                key={mission.id}
                                                className={`grid border-b border-stone-200 dark:border-zinc-800/80 ${
                                                    rowTrackingEnabled
                                                        ? "grid-cols-[3rem_minmax(0,1fr)]"
                                                        : "grid-cols-1"
                                                } ${
                                                    selected
                                                        ? "bg-[#f3e9d6] text-stone-950 dark:bg-[#2c1d20] dark:text-amber-50"
                                                        : "text-stone-900 hover:bg-stone-100/70 dark:text-stone-200 dark:hover:bg-[#23181a]"
                                                }`}
                                            >
                                                {rowTrackingEnabled ? (
                                                    <label className="flex min-h-16 cursor-pointer items-center justify-center border-r border-stone-200 focus-within:ring-2 focus-within:ring-inset focus-within:ring-emerald-600 dark:border-zinc-800/80 dark:focus-within:ring-emerald-300">
                                                        <input
                                                            type="checkbox"
                                                            checked={completed}
                                                            onChange={(event) =>
                                                                setCheck(
                                                                    `mission:${mission.id}`,
                                                                    event.target
                                                                        .checked,
                                                                )
                                                            }
                                                            className="h-5 w-5 rounded border-stone-400 accent-emerald-600 focus:ring-2 focus:ring-emerald-500 dark:border-zinc-500 dark:accent-emerald-500 dark:focus:ring-emerald-300"
                                                            aria-label={`Mark ${mission.name} complete`}
                                                        />
                                                    </label>
                                                ) : null}
                                                <button
                                                    type="button"
                                                    aria-current={
                                                        selected
                                                            ? "true"
                                                            : undefined
                                                    }
                                                    onClick={() =>
                                                        selectMission(
                                                            mission.id,
                                                        )
                                                    }
                                                    className="grid min-h-16 w-full min-w-0 grid-cols-1 items-center px-3 py-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-600 dark:focus-visible:ring-amber-300"
                                                >
                                                    <span className="min-w-0">
                                                        <span className="flex min-w-0 items-center gap-2">
                                                            <span className="grimoire-arc-plate shrink-0 px-1.5 py-px font-mono text-[11px] font-medium tabular-nums">
                                                                {mission.id}
                                                            </span>
                                                            <span className="min-w-0 truncate text-sm font-semibold">
                                                                {mission.name}
                                                            </span>
                                                            {mission.missable ? (
                                                                <span className={`grimoire-chip ml-auto shrink-0 ${
                                                                    MISSION_RECOVERY_META[mission.id]?.status === "recoverable"
                                                                        ? "grimoire-chip-highlight"
                                                                        : "grimoire-chip-cutoff"
                                                                }`}>
                                                                    Missable
                                                                </span>
                                                            ) : null}
                                                        </span>
                                                        <span className="mt-1 flex min-w-0 items-center gap-2 text-xs text-stone-600 dark:text-zinc-400">
                                                            <span className="min-w-0 flex-1 truncate">
                                                                {[
                                                                    mission.questType,
                                                                    mission.region,
                                                                ]
                                                                    .filter(
                                                                        Boolean,
                                                                    )
                                                                    .join(
                                                                        " | ",
                                                                    )}
                                                            </span>
                                                            {mission.rank !=
                                                            null ? (
                                                                <span
                                                                    aria-label={`Recommended level approximately ${mission.rank}`}
                                                                    className="shrink-0 rounded border border-stone-300 bg-[#faf5ea] px-1.5 py-0.5 font-semibold tabular-nums text-stone-800 dark:border-zinc-700/80 dark:bg-zinc-950/70 dark:text-zinc-300"
                                                                >
                                                                    Rec. Lv. ~
                                                                    {
                                                                        mission.rank
                                                                    }
                                                                </span>
                                                            ) : null}
                                                        </span>
                                                    </span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ol>
                            </nav>
                            <div
                                ref={detailRef}
                                className="min-h-0 min-w-0 overflow-y-auto bg-[#fffdf8] dark:bg-transparent"
                            >
                                {selectedMission ? (
                                    <MissionCard
                                        mission={selectedMission}
                                        mode="detail"
                                    />
                                ) : (
                                    <p
                                        role="status"
                                        className="grid min-h-full place-items-center p-6 text-sm font-medium text-stone-600 dark:text-zinc-400"
                                    >
                                        No mission selected.
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
