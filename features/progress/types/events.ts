/** Typed progression events — achievements and XP subscribe instead of hardcoding feature checks. */

export type ProgressionEventMap = {
  LESSON_COMPLETED: { lessonId: string };
  QUIZ_PASSED: { quizId: string; scorePercent: number; perfect: boolean; failCountBeforePass?: number };
  QUIZ_FAILED: { quizId: string };
  SIMULATION_FINISHED: { scenarioId: string; processScore: number };
  JOURNAL_CREATED: { entryId: string };
  JOURNAL_REVIEWED: { entryId?: string };
  WEEKLY_REVIEW_COMPLETED: Record<string, never>;
  TRADE_OPENED: { tradeId: string; riskPercent?: number; usedStopLoss?: boolean };
  TRADE_CORRECT: { tradeId: string; riskReward?: number };
  TRADE_SKIPPED: { reason?: string };
  MARKET_STRUCTURE_IDENTIFIED: { lessonId?: string };
  BOS_IDENTIFIED: { lessonId?: string };
  CHOCH_IDENTIFIED: { lessonId?: string };
  FVG_IDENTIFIED: { lessonId?: string };
  LIQUIDITY_SWEEP_IDENTIFIED: { lessonId?: string };
  TREND_IDENTIFIED: Record<string, never>;
  RR_CALCULATED: { ratio: number };
  POSITION_SIZED: { riskPercent: number };
  REPLAY_FINISHED: { replayId: string; accuracyPercent: number };
  REPLAY_PERFECT: { replayId: string };
  PSYCHOLOGY_MODULE_COMPLETED: { moduleId: string };
  CHECKLIST_FOLLOWED: Record<string, never>;
  REVENGE_TRADE_AVOIDED: Record<string, never>;
  PLAN_HOLD_COMPLETE: Record<string, never>;
  DAILY_CHECKLIST_COMPLETE: Record<string, never>;
  DAILY_CHECK_IN: { period: "morning" | "evening"; focus?: string; reflection?: string };
  DAILY_LOGIN: { hour: number; dayOfWeek: number };
  STREAK_MILESTONE: { days: number; kind: StreakKind };
  WIN_RATE_UPDATED: { winRate: number; tradeCount: number };
  ACADEMY_COMPLETED: Record<string, never>;
  MISSION_COMPLETED: { missionId: string; xp: number };
  OVERTRADING_AVOIDED: Record<string, never>;
};

export type StreakKind =
  | "login"
  | "lesson"
  | "quiz"
  | "journal"
  | "trading"
  | "practice"
  | "replay"
  | "weekly";

export type ProgressionEventName = keyof ProgressionEventMap;

export type ProgressionEvent<E extends ProgressionEventName = ProgressionEventName> = {
  type: E;
  payload: ProgressionEventMap[E];
  at: number;
};

export type Unsubscribe = () => void;

export type ProgressionEventHandler<E extends ProgressionEventName> = (
  payload: ProgressionEventMap[E],
  event: ProgressionEvent<E>,
) => void;
