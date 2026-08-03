import { getAchievementsByEvent } from "@/features/progress/data/achievement-definitions";
import { XP_REWARDS } from "@/features/progress/data/xp-rewards";
import type { AchievementDefinition, AchievementRuntimeState } from "@/features/progress/types/achievement";
import type { ProgressionEvent, ProgressionEventMap, ProgressionEventName } from "@/features/progress/types/events";
import type { ProgressionCounters } from "@/features/progress/types/progress";

export interface AchievementUnlockResult {
  id: string;
  definition: AchievementDefinition;
  xpReward: number;
  newlyUnlocked: boolean;
  progress: number;
}

export interface EventProcessResult {
  counters: ProgressionCounters;
  achievementState: Record<string, AchievementRuntimeState>;
  unlocks: AchievementUnlockResult[];
  xpGained: number;
}

function cloneCounters(counters: ProgressionCounters): ProgressionCounters {
  return { ...counters };
}

function ensureState(
  map: Record<string, AchievementRuntimeState>,
  id: string,
): AchievementRuntimeState {
  const existing = map[id];
  if (existing) return existing;
  const created: AchievementRuntimeState = {
    id,
    progress: 0,
    completed: false,
    dateUnlocked: null,
  };
  map[id] = created;
  return created;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function dayOfWeek(date = new Date()): number {
  return date.getDay();
}

/**
 * Pure reducer: apply one progression event to counters + achievement progress.
 * Achievements subscribe via `triggerEvents` on their definitions.
 */
export function processProgressionEvent(
  event: ProgressionEvent,
  counters: ProgressionCounters,
  achievementState: Record<string, AchievementRuntimeState>,
): EventProcessResult {
  const nextCounters = applyCounterUpdates(event, cloneCounters(counters));
  const nextState: Record<string, AchievementRuntimeState> = { ...achievementState };
  for (const [id, state] of Object.entries(achievementState)) {
    nextState[id] = { ...state };
  }

  const unlocks: AchievementUnlockResult[] = [];
  let xpGained = baseXpForEvent(event);

  const candidates = getAchievementsByEvent(event.type);
  for (const definition of candidates) {
    if (nextState[definition.id]?.completed) continue;

    const state = ensureState(nextState, definition.id);
    const delta = computeProgressDelta(definition, event, nextCounters, state);
    if (delta <= 0) continue;

    const progress = Math.min(definition.maxProgress, state.progress + delta);
    const completed = progress >= definition.maxProgress;
    const newlyUnlocked = completed && !state.completed;

    nextState[definition.id] = {
      id: definition.id,
      progress,
      completed,
      dateUnlocked: newlyUnlocked ? new Date().toISOString() : state.dateUnlocked,
    };

    if (newlyUnlocked) {
      xpGained += definition.xpReward;
      unlocks.push({
        id: definition.id,
        definition,
        xpReward: definition.xpReward,
        newlyUnlocked: true,
        progress,
      });
    } else {
      unlocks.push({
        id: definition.id,
        definition,
        xpReward: 0,
        newlyUnlocked: false,
        progress,
      });
    }
  }

  return {
    counters: nextCounters,
    achievementState: nextState,
    unlocks: unlocks.filter((u) => u.newlyUnlocked || u.progress > 0),
    xpGained,
  };
}

function applyCounterUpdates(
  event: ProgressionEvent,
  counters: ProgressionCounters,
): ProgressionCounters {
  switch (event.type) {
    case "LESSON_COMPLETED": {
      counters.lessonsCompleted += 1;
      const dow = dayOfWeek();
      if (dow === 0 || dow === 6) {
        counters.weekendLessonDays += 1;
      }
      const hour = new Date(event.at).getHours();
      if (hour < 5) {
        counters.nightStudySessions += 1;
      }
      break;
    }
    case "QUIZ_PASSED": {
      const payload = event.payload as ProgressionEventMap["QUIZ_PASSED"];
      counters.quizzesPassed += 1;
      if (payload.perfect) counters.quizzesPerfect += 1;
      counters.quizFailStreak = 0;
      break;
    }
    case "QUIZ_FAILED":
      counters.quizFailStreak += 1;
      break;
    case "SIMULATION_FINISHED":
      counters.simulationsFinished += 1;
      break;
    case "JOURNAL_CREATED":
      counters.journalEntries += 1;
      break;
    case "TRADE_OPENED": {
      const payload = event.payload as ProgressionEventMap["TRADE_OPENED"];
      counters.tradesOpened += 1;
      if (payload.riskPercent !== undefined && payload.riskPercent <= 2) {
        counters.lowRiskTrades += 1;
      }
      break;
    }
    case "TRADE_CORRECT": {
      const payload = event.payload as ProgressionEventMap["TRADE_CORRECT"];
      counters.tradesCorrect += 1;
      if (payload.riskReward !== undefined) {
        counters.bestRiskReward = Math.max(counters.bestRiskReward, payload.riskReward);
      }
      break;
    }
    case "TRADE_SKIPPED":
      counters.tradesSkipped += 1;
      break;
    case "LIQUIDITY_SWEEP_IDENTIFIED":
      counters.liquiditySweepsIdentified += 1;
      break;
    case "TREND_IDENTIFIED":
      counters.trendsIdentified += 1;
      break;
    case "CHECKLIST_FOLLOWED":
      counters.checklistsFollowed += 1;
      break;
    case "REVENGE_TRADE_AVOIDED":
      counters.revengeAvoided += 1;
      break;
    case "PLAN_HOLD_COMPLETE":
      counters.planHolds += 1;
      break;
    case "DAILY_CHECKLIST_COMPLETE":
      counters.dailyChecklists += 1;
      break;
    case "DAILY_LOGIN": {
      const payload = event.payload as ProgressionEventMap["DAILY_LOGIN"];
      if (payload.hour < 5) {
        counters.nightStudySessions += 1;
      }
      break;
    }
    case "WIN_RATE_UPDATED": {
      const payload = event.payload as ProgressionEventMap["WIN_RATE_UPDATED"];
      counters.winRate = payload.winRate;
      break;
    }
    case "ACADEMY_COMPLETED":
      counters.academyComplete = true;
      break;
    default:
      break;
  }
  return counters;
}

function baseXpForEvent(event: ProgressionEvent): number {
  switch (event.type) {
    case "LESSON_COMPLETED":
      return XP_REWARDS.LESSON_COMPLETED;
    case "QUIZ_PASSED": {
      const payload = event.payload as ProgressionEventMap["QUIZ_PASSED"];
      return payload.perfect ? XP_REWARDS.QUIZ_PERFECT : XP_REWARDS.QUIZ_PASSED;
    }
    case "SIMULATION_FINISHED":
      return XP_REWARDS.SIMULATION_FINISHED;
    case "JOURNAL_CREATED":
      return XP_REWARDS.JOURNAL_ENTRY;
    case "TRADE_CORRECT": {
      const payload = event.payload as ProgressionEventMap["TRADE_CORRECT"];
      let xp = XP_REWARDS.TRADE_CORRECT;
      if (payload.riskReward !== undefined && payload.riskReward >= 3) {
        xp += XP_REWARDS.RISK_REWARD_3;
      }
      return xp;
    }
    case "TRADE_OPENED":
      return 0;
    case "DAILY_CHECKLIST_COMPLETE":
      return XP_REWARDS.DAILY_CHECKLIST;
    case "STREAK_MILESTONE": {
      const payload = event.payload as ProgressionEventMap["STREAK_MILESTONE"];
      return payload.days === 7 && payload.kind === "login" ? XP_REWARDS.STREAK_7_DAY : 0;
    }
    case "WIN_RATE_UPDATED": {
      const payload = event.payload as ProgressionEventMap["WIN_RATE_UPDATED"];
      return payload.winRate > 0.6 && payload.tradeCount >= 10 ? XP_REWARDS.WIN_RATE_60 : 0;
    }
    case "MISSION_COMPLETED": {
      const payload = event.payload as ProgressionEventMap["MISSION_COMPLETED"];
      return payload.xp;
    }
    default:
      return 0;
  }
}

/**
 * Per-achievement progress rules. Keeps domain logic out of UI and feature call sites.
 */
function computeProgressDelta(
  definition: AchievementDefinition,
  event: ProgressionEvent,
  counters: ProgressionCounters,
  state: AchievementRuntimeState,
): number {
  switch (definition.id) {
    case "first-steps":
      return event.type === "LESSON_COMPLETED" ? 1 : 0;
    case "first-trade":
    case "first-sim-trade":
      return event.type === "TRADE_OPENED" ? 1 : 0;
    case "trend-hunter":
      return event.type === "TREND_IDENTIFIED" ? 1 : 0;
    case "risk-manager": {
      if (event.type !== "TRADE_OPENED") return 0;
      const payload = event.payload as ProgressionEventMap["TRADE_OPENED"];
      return payload.riskPercent !== undefined && payload.riskPercent <= 2 ? 1 : 0;
    }
    case "patient-trader":
      return event.type === "TRADE_SKIPPED" ? 1 : 0;
    case "liquidity-hunter":
      return event.type === "LIQUIDITY_SWEEP_IDENTIFIED" ? 1 : 0;
    case "perfect-week": {
      if (event.type !== "QUIZ_PASSED") return 0;
      const payload = event.payload as ProgressionEventMap["QUIZ_PASSED"];
      return payload.perfect ? 1 : 0;
    }
    case "cold-blooded":
      return event.type === "REVENGE_TRADE_AVOIDED" ? 1 : 0;
    case "diamond-hands":
      return event.type === "PLAN_HOLD_COMPLETE" ? 1 : 0;
    case "discipline-master":
      return event.type === "CHECKLIST_FOLLOWED" ? 1 : 0;
    case "professional":
      return event.type === "ACADEMY_COMPLETED" || counters.academyComplete ? 1 : 0;
    case "process-score-80": {
      if (event.type !== "SIMULATION_FINISHED") return 0;
      const payload = event.payload as ProgressionEventMap["SIMULATION_FINISHED"];
      return payload.processScore >= 80 ? 1 : 0;
    }
    case "journal-first":
      return event.type === "JOURNAL_CREATED" ? 1 : 0;
    case "quiz-starter":
      return event.type === "QUIZ_PASSED" ? 1 : 0;
    case "streak-3":
    case "streak-7": {
      if (event.type !== "STREAK_MILESTONE") return 0;
      const payload = event.payload as ProgressionEventMap["STREAK_MILESTONE"];
      if (payload.kind !== "login") return 0;
      const absolute = Math.min(payload.days, definition.maxProgress);
      return Math.max(0, absolute - state.progress);
    }
    case "win-rate-60": {
      if (event.type !== "WIN_RATE_UPDATED") return 0;
      const payload = event.payload as ProgressionEventMap["WIN_RATE_UPDATED"];
      return payload.winRate > 0.6 && payload.tradeCount >= 10 ? 1 : 0;
    }
    case "rr-above-3": {
      if (event.type !== "TRADE_CORRECT") return 0;
      const payload = event.payload as ProgressionEventMap["TRADE_CORRECT"];
      return payload.riskReward !== undefined && payload.riskReward >= 3 ? 1 : 0;
    }
    case "night-owl": {
      if (event.type === "DAILY_LOGIN") {
        const payload = event.payload as ProgressionEventMap["DAILY_LOGIN"];
        return payload.hour < 5 ? 1 : 0;
      }
      if (event.type === "LESSON_COMPLETED") {
        const hour = new Date(event.at).getHours();
        return hour < 5 ? 1 : 0;
      }
      return 0;
    }
    case "weekend-warrior": {
      if (event.type !== "LESSON_COMPLETED") return 0;
      const dow = dayOfWeek(new Date(event.at));
      // progress 0 → need Sat; progress 1 → need Sun (or vice versa via bit encoding in progress steps)
      if (dow === 6 && state.progress === 0) return 1;
      if (dow === 0 && state.progress === 1) return 1;
      if (dow === 0 && state.progress === 0) return 1;
      if (dow === 6 && state.progress === 1) return 1;
      return 0;
    }
    case "never-give-up": {
      if (event.type !== "QUIZ_PASSED") return 0;
      const payload = event.payload as ProgressionEventMap["QUIZ_PASSED"];
      const fails = payload.failCountBeforePass ?? 0;
      return fails >= 3 ? 1 : 0;
    }
    default:
      return event.type === (definition.triggerEvents[0] as ProgressionEventName) ? 1 : 0;
  }
}

export function createEmptyCounters(): ProgressionCounters {
  return {
    lessonsCompleted: 0,
    quizzesPassed: 0,
    quizzesPerfect: 0,
    quizFailStreak: 0,
    simulationsFinished: 0,
    journalEntries: 0,
    tradesOpened: 0,
    tradesCorrect: 0,
    tradesSkipped: 0,
    lowRiskTrades: 0,
    liquiditySweepsIdentified: 0,
    trendsIdentified: 0,
    checklistsFollowed: 0,
    revengeAvoided: 0,
    planHolds: 0,
    dailyChecklists: 0,
    weekendLessonDays: 0,
    nightStudySessions: 0,
    winRate: 0,
    bestRiskReward: 0,
    academyComplete: false,
  };
}

export function createEmptyStreakState() {
  return {
    login: 0,
    lesson: 0,
    quiz: 0,
    journal: 0,
    trading: 0,
    longestLogin: 0,
    lastLoginDate: null as string | null,
    lastLessonDate: null as string | null,
    lastQuizDate: null as string | null,
    lastJournalDate: null as string | null,
    lastTradingDate: null as string | null,
  };
}

export { todayIso };
