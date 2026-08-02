export interface JournalRiskSignal {
  mistakeTags?: readonly string[];
  processScore?: number;
  createdAt: number;
}

export interface RevengePatternResult {
  detected: boolean;
  revengeReentryCount: number;
  /** Longest run of consecutive entries (by time) tagged "revenge-reentry" or scoring below 50. */
  consecutiveLossStreak: number;
}

const REVENGE_TAG = "revenge-reentry";
const REVENGE_TAG_THRESHOLD = 2;
const CONSECUTIVE_LOSS_THRESHOLD = 2;
/** Below this process score, a journal entry is treated as a "loss" for streak purposes — see ADR-007. */
const LOW_SCORE_THRESHOLD = 50;

function isLossLike(signal: JournalRiskSignal): boolean {
  if (signal.mistakeTags?.includes(REVENGE_TAG)) return true;
  return typeof signal.processScore === "number" && signal.processScore < LOW_SCORE_THRESHOLD;
}

/**
 * Flags a revenge-trading pattern from journal history — 2+ entries tagged
 * "revenge-reentry", or 2+ consecutive loss-like entries in a row. Pure —
 * takes plain data, no store or feature imports.
 */
export function detectRevengePattern(signals: readonly JournalRiskSignal[]): RevengePatternResult {
  const sorted = [...signals].sort((a, b) => a.createdAt - b.createdAt);

  const revengeReentryCount = sorted.filter((signal) => signal.mistakeTags?.includes(REVENGE_TAG)).length;

  let streak = 0;
  let longestStreak = 0;
  for (const signal of sorted) {
    if (isLossLike(signal)) {
      streak += 1;
      longestStreak = Math.max(longestStreak, streak);
    } else {
      streak = 0;
    }
  }

  return {
    detected: revengeReentryCount >= REVENGE_TAG_THRESHOLD || longestStreak >= CONSECUTIVE_LOSS_THRESHOLD,
    revengeReentryCount,
    consecutiveLossStreak: longestStreak,
  };
}
