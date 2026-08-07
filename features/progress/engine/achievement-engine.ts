import { getAchievementsByEvent } from "@/features/progress/data/achievement-definitions";
import { XP_REWARDS } from "@/features/progress/data/xp-rewards";
import type { AchievementDefinition, AchievementRuntimeState } from "@/features/progress/types/achievement";
import type { ProgressionEvent, ProgressionEventMap, ProgressionEventName } from "@/features/progress/types/events";
import type { ProgressionCounters, StreakState } from "@/features/progress/types/progress";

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
      counters.learningMinutes += 25;
      const dow = dayOfWeek();
      if (dow === 0 || dow === 6) counters.weekendLessonDays += 1;
      const hour = new Date(event.at).getHours();
      if (hour < 5) counters.nightStudySessions += 1;
      break;
    }
    case "QUIZ_PASSED": {
      const payload = event.payload as ProgressionEventMap["QUIZ_PASSED"];
      counters.quizzesPassed += 1;
      counters.quizScoreSum += payload.scorePercent;
      counters.quizScoreCount += 1;
      if (payload.perfect) counters.quizzesPerfect += 1;
      counters.quizFailStreak = 0;
      counters.learningMinutes += 10;
      break;
    }
    case "QUIZ_FAILED":
      counters.quizFailStreak += 1;
      break;
    case "SIMULATION_FINISHED":
      counters.simulationsFinished += 1;
      counters.learningMinutes += 20;
      break;
    case "JOURNAL_CREATED":
      counters.journalEntries += 1;
      counters.learningMinutes += 8;
      break;
    case "JOURNAL_REVIEWED":
      counters.journalReviews += 1;
      break;
    case "WEEKLY_REVIEW_COMPLETED":
      counters.weeklyReviews += 1;
      break;
    case "TRADE_OPENED": {
      const payload = event.payload as ProgressionEventMap["TRADE_OPENED"];
      counters.tradesOpened += 1;
      if (payload.riskPercent !== undefined && payload.riskPercent <= 2) {
        counters.lowRiskTrades += 1;
      }
      if (payload.usedStopLoss) counters.stopLossUses += 1;
      else if (payload.usedStopLoss === false) counters.skippedStopLoss += 1;
      if (payload.riskPercent !== undefined && payload.riskPercent > 2) {
        counters.ignoredRisk += 1;
      }
      break;
    }
    case "TRADE_CORRECT": {
      const payload = event.payload as ProgressionEventMap["TRADE_CORRECT"];
      counters.tradesCorrect += 1;
      if (payload.riskReward !== undefined) {
        counters.bestRiskReward = Math.max(counters.bestRiskReward, payload.riskReward);
        if (payload.riskReward >= 2) counters.rrAboveTwo += 1;
      }
      break;
    }
    case "TRADE_SKIPPED":
      counters.tradesSkipped += 1;
      break;
    case "MARKET_STRUCTURE_IDENTIFIED":
      counters.marketStructureIdentified += 1;
      break;
    case "BOS_IDENTIFIED":
      counters.bosIdentified += 1;
      break;
    case "CHOCH_IDENTIFIED":
      counters.chochIdentified += 1;
      break;
    case "FVG_IDENTIFIED":
      counters.fvgIdentified += 1;
      break;
    case "LIQUIDITY_SWEEP_IDENTIFIED":
      counters.liquiditySweepsIdentified += 1;
      break;
    case "TREND_IDENTIFIED":
      counters.trendsIdentified += 1;
      break;
    case "RR_CALCULATED": {
      const payload = event.payload as ProgressionEventMap["RR_CALCULATED"];
      counters.rrCalculations += 1;
      if (payload.ratio >= 2) counters.rrAboveTwo += 1;
      break;
    }
    case "POSITION_SIZED": {
      const payload = event.payload as ProgressionEventMap["POSITION_SIZED"];
      if (payload.riskPercent > 0 && payload.riskPercent <= 2) {
        counters.positionSizesCorrect += 1;
      } else {
        counters.ignoredRisk += 1;
      }
      break;
    }
    case "REPLAY_FINISHED": {
      const payload = event.payload as ProgressionEventMap["REPLAY_FINISHED"];
      counters.replaysFinished += 1;
      counters.replayAccuracySum += payload.accuracyPercent;
      counters.learningMinutes += 15;
      break;
    }
    case "REPLAY_PERFECT":
      counters.replaysPerfect += 1;
      counters.replaysFinished += 1;
      counters.replayAccuracySum += 100;
      break;
    case "PSYCHOLOGY_MODULE_COMPLETED":
      counters.psychologyModules += 1;
      counters.learningMinutes += 20;
      break;
    case "CHECKLIST_FOLLOWED":
      counters.checklistsFollowed += 1;
      break;
    case "REVENGE_TRADE_AVOIDED":
      counters.revengeAvoided += 1;
      break;
    case "OVERTRADING_AVOIDED":
      counters.overtradingAvoided += 1;
      break;
    case "PLAN_HOLD_COMPLETE":
      counters.planHolds += 1;
      break;
    case "DAILY_CHECKLIST_COMPLETE":
      counters.dailyChecklists += 1;
      break;
    case "DAILY_CHECK_IN": {
      const payload = event.payload as ProgressionEventMap["DAILY_CHECK_IN"];
      if (payload.period === "morning") counters.morningCheckIns += 1;
      else counters.eveningCheckIns += 1;
      break;
    }
    case "DAILY_LOGIN": {
      const payload = event.payload as ProgressionEventMap["DAILY_LOGIN"];
      if (payload.hour < 5) counters.nightStudySessions += 1;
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
    case "JOURNAL_REVIEWED":
      return XP_REWARDS.JOURNAL_REVIEW;
    case "WEEKLY_REVIEW_COMPLETED":
      return XP_REWARDS.WEEKLY_REVIEW;
    case "TRADE_CORRECT": {
      const payload = event.payload as ProgressionEventMap["TRADE_CORRECT"];
      let xp = XP_REWARDS.TRADE_PROCESS_CORRECT;
      if (payload.riskReward !== undefined && payload.riskReward >= 3) {
        xp += XP_REWARDS.RISK_REWARD_3;
      }
      return xp;
    }
    case "MARKET_STRUCTURE_IDENTIFIED":
      return XP_REWARDS.MARKET_STRUCTURE;
    case "BOS_IDENTIFIED":
      return XP_REWARDS.BOS_IDENTIFIED;
    case "CHOCH_IDENTIFIED":
      return XP_REWARDS.CHOCH_IDENTIFIED;
    case "FVG_IDENTIFIED":
      return XP_REWARDS.FVG_IDENTIFIED;
    case "LIQUIDITY_SWEEP_IDENTIFIED":
      return XP_REWARDS.LIQUIDITY_IDENTIFIED;
    case "RR_CALCULATED": {
      const payload = event.payload as ProgressionEventMap["RR_CALCULATED"];
      return payload.ratio >= 2 ? XP_REWARDS.RR_CALCULATED + XP_REWARDS.RR_ABOVE_TWO : XP_REWARDS.RR_CALCULATED;
    }
    case "POSITION_SIZED":
      return XP_REWARDS.POSITION_SIZED;
    case "REPLAY_FINISHED":
      return XP_REWARDS.REPLAY_FINISHED;
    case "REPLAY_PERFECT":
      return XP_REWARDS.REPLAY_PERFECT;
    case "PSYCHOLOGY_MODULE_COMPLETED":
      return XP_REWARDS.PSYCHOLOGY_MODULE;
    case "DAILY_CHECK_IN": {
      const payload = event.payload as ProgressionEventMap["DAILY_CHECK_IN"];
      return payload.period === "morning" ? XP_REWARDS.MORNING_CHECK_IN : XP_REWARDS.EVENING_CHECK_IN;
    }
    case "TRADE_OPENED":
      return 0;
    case "DAILY_CHECKLIST_COMPLETE":
      return XP_REWARDS.DAILY_CHECKLIST;
    case "STREAK_MILESTONE": {
      const payload = event.payload as ProgressionEventMap["STREAK_MILESTONE"];
      if (payload.kind !== "login") return 0;
      if (payload.days === 30) return XP_REWARDS.STREAK_30_DAY;
      if (payload.days === 7) return XP_REWARDS.STREAK_7_DAY;
      return 0;
    }
    case "WIN_RATE_UPDATED":
      return 0;
    case "MISSION_COMPLETED": {
      const payload = event.payload as ProgressionEventMap["MISSION_COMPLETED"];
      return payload.xp;
    }
    default:
      return 0;
  }
}

function computeProgressDelta(
  definition: AchievementDefinition,
  event: ProgressionEvent,
  counters: ProgressionCounters,
  state: AchievementRuntimeState,
): number {
  switch (definition.id) {
    case "risk-manager":
    case "risk-1pct": {
      if (event.type !== "TRADE_OPENED") return 0;
      const payload = event.payload as ProgressionEventMap["TRADE_OPENED"];
      const limit = definition.id === "risk-1pct" ? 1 : 2;
      return payload.riskPercent !== undefined && payload.riskPercent <= limit ? 1 : 0;
    }
    case "stop-loss-10": {
      if (event.type !== "TRADE_OPENED") return 0;
      const payload = event.payload as ProgressionEventMap["TRADE_OPENED"];
      return payload.usedStopLoss ? 1 : 0;
    }
    case "perfect-week":
    case "quiz-perfect-1": {
      if (event.type !== "QUIZ_PASSED") return 0;
      const payload = event.payload as ProgressionEventMap["QUIZ_PASSED"];
      return payload.perfect ? 1 : 0;
    }
    case "quiz-perfect-5": {
      if (event.type !== "QUIZ_PASSED") return 0;
      const payload = event.payload as ProgressionEventMap["QUIZ_PASSED"];
      return payload.perfect ? 1 : 0;
    }
    case "rr-above-2": {
      if (event.type !== "RR_CALCULATED") return 0;
      const payload = event.payload as ProgressionEventMap["RR_CALCULATED"];
      return payload.ratio >= 2 ? 1 : 0;
    }
    case "rr-above-3": {
      if (event.type !== "TRADE_CORRECT") return 0;
      const payload = event.payload as ProgressionEventMap["TRADE_CORRECT"];
      return payload.riskReward !== undefined && payload.riskReward >= 3 ? 1 : 0;
    }
    case "process-score-80": {
      if (event.type !== "SIMULATION_FINISHED") return 0;
      const payload = event.payload as ProgressionEventMap["SIMULATION_FINISHED"];
      return payload.processScore >= 80 ? 1 : 0;
    }
    case "professional":
    case "elite-student":
      return event.type === "ACADEMY_COMPLETED" || counters.academyComplete ? 1 : 0;
    case "streak-3":
    case "streak-7":
    case "streak-14":
    case "streak-30":
    case "streak-60":
    case "streak-100": {
      if (event.type !== "STREAK_MILESTONE") return 0;
      const payload = event.payload as ProgressionEventMap["STREAK_MILESTONE"];
      if (payload.kind !== "login") return 0;
      const absolute = Math.min(payload.days, definition.maxProgress);
      return Math.max(0, absolute - state.progress);
    }
    case "checkin-morning-7": {
      if (event.type !== "DAILY_CHECK_IN") return 0;
      const payload = event.payload as ProgressionEventMap["DAILY_CHECK_IN"];
      return payload.period === "morning" ? 1 : 0;
    }
    case "checkin-evening-7": {
      if (event.type !== "DAILY_CHECK_IN") return 0;
      const payload = event.payload as ProgressionEventMap["DAILY_CHECK_IN"];
      return payload.period === "evening" ? 1 : 0;
    }
    case "early-bird": {
      if (event.type !== "DAILY_CHECK_IN") return 0;
      const payload = event.payload as ProgressionEventMap["DAILY_CHECK_IN"];
      const hour = new Date(event.at).getHours();
      return payload.period === "morning" && hour < 7 ? 1 : 0;
    }
    case "win-rate-60": {
      if (event.type !== "WIN_RATE_UPDATED") return 0;
      const payload = event.payload as ProgressionEventMap["WIN_RATE_UPDATED"];
      return payload.winRate > 0.6 && payload.tradeCount >= 10 ? 1 : 0;
    }
    case "night-owl": {
      if (event.type === "DAILY_LOGIN") {
        const payload = event.payload as ProgressionEventMap["DAILY_LOGIN"];
        return payload.hour < 5 ? 1 : 0;
      }
      if (event.type === "LESSON_COMPLETED") {
        return new Date(event.at).getHours() < 5 ? 1 : 0;
      }
      return 0;
    }
    case "weekend-warrior": {
      if (event.type !== "LESSON_COMPLETED") return 0;
      const dow = dayOfWeek(new Date(event.at));
      if (dow === 6 && state.progress === 0) return 1;
      if (dow === 0 && state.progress === 1) return 1;
      if (dow === 0 && state.progress === 0) return 1;
      if (dow === 6 && state.progress === 1) return 1;
      return 0;
    }
    case "never-give-up": {
      if (event.type !== "QUIZ_PASSED") return 0;
      const payload = event.payload as ProgressionEventMap["QUIZ_PASSED"];
      return (payload.failCountBeforePass ?? 0) >= 3 ? 1 : 0;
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
    quizScoreSum: 0,
    quizScoreCount: 0,
    simulationsFinished: 0,
    journalEntries: 0,
    journalReviews: 0,
    weeklyReviews: 0,
    tradesOpened: 0,
    tradesCorrect: 0,
    tradesSkipped: 0,
    lowRiskTrades: 0,
    stopLossUses: 0,
    skippedStopLoss: 0,
    ignoredRisk: 0,
    randomEntries: 0,
    overtrades: 0,
    marketStructureIdentified: 0,
    bosIdentified: 0,
    chochIdentified: 0,
    fvgIdentified: 0,
    liquiditySweepsIdentified: 0,
    trendsIdentified: 0,
    rrCalculations: 0,
    rrAboveTwo: 0,
    positionSizesCorrect: 0,
    replaysFinished: 0,
    replaysPerfect: 0,
    replayAccuracySum: 0,
    psychologyModules: 0,
    checklistsFollowed: 0,
    revengeAvoided: 0,
    overtradingAvoided: 0,
    planHolds: 0,
    dailyChecklists: 0,
    morningCheckIns: 0,
    eveningCheckIns: 0,
    weekendLessonDays: 0,
    nightStudySessions: 0,
    learningMinutes: 0,
    winRate: 0,
    bestRiskReward: 0,
    academyComplete: false,
  };
}

export function createEmptyStreakState(): StreakState {
  return {
    login: 0,
    lesson: 0,
    quiz: 0,
    journal: 0,
    trading: 0,
    practice: 0,
    replay: 0,
    weekly: 0,
    longestLogin: 0,
    longestLesson: 0,
    longestPractice: 0,
    longestJournal: 0,
    longestReplay: 0,
    lastLoginDate: null,
    lastLessonDate: null,
    lastQuizDate: null,
    lastJournalDate: null,
    lastTradingDate: null,
    lastPracticeDate: null,
    lastReplayDate: null,
    lastWeeklyDate: null,
  };
}

export { todayIso };
