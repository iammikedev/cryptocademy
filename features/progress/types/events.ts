/** Typed progression events — achievements and XP subscribe instead of hardcoding feature checks. */

export type ProgressionEventMap = {
  LESSON_COMPLETED: { lessonId: string };
  QUIZ_PASSED: { quizId: string; scorePercent: number; perfect: boolean; failCountBeforePass?: number };
  QUIZ_FAILED: { quizId: string };
  SIMULATION_FINISHED: { scenarioId: string; processScore: number };
  JOURNAL_CREATED: { entryId: string };
  TRADE_OPENED: { tradeId: string; riskPercent?: number };
  TRADE_CORRECT: { tradeId: string; riskReward?: number };
  TRADE_SKIPPED: { reason?: string };
  LIQUIDITY_SWEEP_IDENTIFIED: { lessonId?: string };
  TREND_IDENTIFIED: Record<string, never>;
  CHECKLIST_FOLLOWED: Record<string, never>;
  REVENGE_TRADE_AVOIDED: Record<string, never>;
  PLAN_HOLD_COMPLETE: Record<string, never>;
  DAILY_CHECKLIST_COMPLETE: Record<string, never>;
  DAILY_LOGIN: { hour: number; dayOfWeek: number };
  STREAK_MILESTONE: { days: number; kind: StreakKind };
  WIN_RATE_UPDATED: { winRate: number; tradeCount: number };
  ACADEMY_COMPLETED: Record<string, never>;
  MISSION_COMPLETED: { missionId: string; xp: number };
};

export type StreakKind = "login" | "lesson" | "quiz" | "journal" | "trading";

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
