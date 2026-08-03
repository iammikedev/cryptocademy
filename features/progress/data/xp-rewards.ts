/** Canonical XP rewards for the progression engine. */

export const XP_REWARDS = {
  LESSON_COMPLETED: 100,
  QUIZ_PASSED: 50,
  QUIZ_PERFECT: 100,
  SIMULATION_FINISHED: 150,
  TRADE_CORRECT: 200,
  DAILY_CHECKLIST: 25,
  STREAK_7_DAY: 300,
  JOURNAL_ENTRY: 50,
  FIRST_TRADE: 100,
  WIN_RATE_60: 250,
  RISK_REWARD_3: 100,
} as const;

export type XpRewardKey = keyof typeof XP_REWARDS;

/** @deprecated Use XP_REWARDS.LESSON_COMPLETED */
export const XP_LESSON_COMPLETE = XP_REWARDS.LESSON_COMPLETED;

/** @deprecated Use XP_REWARDS.QUIZ_PASSED — legacy per-question bonus */
export const XP_QUIZ_CORRECT = 10;
