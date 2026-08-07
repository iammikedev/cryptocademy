/** Canonical XP rewards — process and learning only. Never PnL or leverage. */

export const XP_REWARDS = {
  LESSON_COMPLETED: 100,
  QUIZ_PASSED: 50,
  QUIZ_PERFECT: 100,
  SIMULATION_FINISHED: 150,
  /** Process-correct trade identification — not simulated PnL. */
  TRADE_PROCESS_CORRECT: 80,
  DAILY_CHECKLIST: 25,
  STREAK_7_DAY: 300,
  STREAK_30_DAY: 800,
  JOURNAL_ENTRY: 50,
  JOURNAL_REVIEW: 40,
  WEEKLY_REVIEW: 120,
  FIRST_TRADE_PROCESS: 100,
  MARKET_STRUCTURE: 35,
  BOS_IDENTIFIED: 40,
  CHOCH_IDENTIFIED: 45,
  FVG_IDENTIFIED: 40,
  LIQUIDITY_IDENTIFIED: 40,
  RR_CALCULATED: 25,
  RR_ABOVE_TWO: 35,
  POSITION_SIZED: 30,
  REPLAY_FINISHED: 90,
  REPLAY_PERFECT: 150,
  PSYCHOLOGY_MODULE: 100,
  MORNING_CHECK_IN: 15,
  EVENING_CHECK_IN: 20,
  DAILY_LEARNING: 30,
  RISK_REWARD_3: 100,
  /** Deprecated alias — prefer TRADE_PROCESS_CORRECT */
  TRADE_CORRECT: 80,
  /** Deprecated — win rate is informational, not a primary XP path */
  WIN_RATE_60: 0,
  FIRST_TRADE: 100,
} as const;

export type XpRewardKey = keyof typeof XP_REWARDS;

/** @deprecated Use XP_REWARDS.LESSON_COMPLETED */
export const XP_LESSON_COMPLETE = XP_REWARDS.LESSON_COMPLETED;

/** @deprecated Use XP_REWARDS.QUIZ_PASSED — legacy per-question bonus */
export const XP_QUIZ_CORRECT = 10;
