import {
  DAILY_MISSION_POOL,
  MONTHLY_MISSION_POOL,
  WEEKLY_MISSION_POOL,
} from "@/features/progress/data/mission-templates";
import type { ProgressionEvent } from "@/features/progress/types/events";
import type { MissionDefinition, MissionKind, MissionRuntime } from "@/features/progress/types/mission";

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pickMissions(pool: readonly MissionDefinition[], seed: string, count: number): MissionDefinition[] {
  const scored = pool.map((mission, index) => ({
    mission,
    score: hashSeed(`${seed}:${mission.id}:${index}`),
  }));
  scored.sort((a, b) => a.score - b.score);
  return scored.slice(0, count).map((entry) => entry.mission);
}

function weekStartIso(dateIso: string): string {
  const date = new Date(`${dateIso}T00:00:00.000Z`);
  const day = date.getUTCDay();
  const diff = day === 0 ? 6 : day - 1;
  date.setUTCDate(date.getUTCDate() - diff);
  return date.toISOString().slice(0, 10);
}

function monthStartIso(dateIso: string): string {
  return `${dateIso.slice(0, 7)}-01`;
}

function toRuntime(definition: MissionDefinition, windowStart: string): MissionRuntime {
  return {
    id: `${definition.frequency}-${definition.id}-${windowStart}`,
    definitionId: definition.id,
    title: definition.title,
    description: definition.description,
    kind: definition.kind,
    frequency: definition.frequency,
    target: definition.target,
    progress: 0,
    xpReward: definition.xpReward,
    icon: definition.icon,
    completed: false,
    claimed: false,
    windowStart,
  };
}

export function generateDailyMissions(today: string, count = 3): MissionRuntime[] {
  return pickMissions(DAILY_MISSION_POOL, `daily:${today}`, count).map((m) => toRuntime(m, today));
}

export function generateWeeklyMissions(today: string, count = 2): MissionRuntime[] {
  const start = weekStartIso(today);
  return pickMissions(WEEKLY_MISSION_POOL, `weekly:${start}`, count).map((m) => toRuntime(m, start));
}

export function generateMonthlyMissions(today: string, count = 2): MissionRuntime[] {
  const start = monthStartIso(today);
  return pickMissions(MONTHLY_MISSION_POOL, `monthly:${start}`, count).map((m) => toRuntime(m, start));
}

export function ensureMissionWindows(
  daily: MissionRuntime[],
  weekly: MissionRuntime[],
  monthly: MissionRuntime[],
  today: string,
): { daily: MissionRuntime[]; weekly: MissionRuntime[]; monthly: MissionRuntime[] } {
  const weekStart = weekStartIso(today);
  const monthStart = monthStartIso(today);
  const dailyFresh = daily.length > 0 && daily.every((m) => m.windowStart === today);
  const weeklyFresh = weekly.length > 0 && weekly.every((m) => m.windowStart === weekStart);
  const monthlyFresh = monthly.length > 0 && monthly.every((m) => m.windowStart === monthStart);

  const nextWeekly = weeklyFresh ? weekly : generateWeeklyMissions(today);
  const nextMonthly = monthlyFresh ? monthly : generateMonthlyMissions(today);

  return {
    daily: dailyFresh ? daily : generateDailyMissions(today),
    weekly: nextWeekly,
    monthly: nextMonthly,
  };
}

function kindMatchesEvent(kind: MissionKind, event: ProgressionEvent): boolean {
  switch (kind) {
    case "complete-lesson":
      return event.type === "LESSON_COMPLETED";
    case "pass-quiz":
      return event.type === "QUIZ_PASSED";
    case "finish-simulation":
      return event.type === "SIMULATION_FINISHED";
    case "journal-entry":
      return event.type === "JOURNAL_CREATED";
    case "journal-review":
      return event.type === "JOURNAL_REVIEWED";
    case "follow-checklist":
      return event.type === "CHECKLIST_FOLLOWED" || event.type === "DAILY_CHECKLIST_COMPLETE";
    case "correct-trade":
      return event.type === "TRADE_CORRECT";
    case "login-streak":
      return event.type === "DAILY_LOGIN" || event.type === "STREAK_MILESTONE";
    case "identify-bos":
      return event.type === "BOS_IDENTIFIED";
    case "identify-choch":
      return event.type === "CHOCH_IDENTIFIED";
    case "calculate-rr":
      return event.type === "RR_CALCULATED";
    case "finish-replay":
      return event.type === "REPLAY_FINISHED" || event.type === "REPLAY_PERFECT";
    case "psychology-module":
      return event.type === "PSYCHOLOGY_MODULE_COMPLETED";
    case "daily-check-in":
      return event.type === "DAILY_CHECK_IN";
    case "position-size":
      return event.type === "POSITION_SIZED";
    default:
      return false;
  }
}

export function advanceMissions(
  missions: MissionRuntime[],
  event: ProgressionEvent,
): { missions: MissionRuntime[]; newlyCompleted: MissionRuntime[] } {
  const newlyCompleted: MissionRuntime[] = [];
  const next = missions.map((mission) => {
    if (mission.completed || mission.claimed) return mission;
    if (!kindMatchesEvent(mission.kind, event)) return mission;

    const progress = Math.min(mission.target, mission.progress + 1);
    const completed = progress >= mission.target;
    const updated: MissionRuntime = { ...mission, progress, completed };
    if (completed && !mission.completed) {
      newlyCompleted.push(updated);
    }
    return updated;
  });

  return { missions: next, newlyCompleted };
}
