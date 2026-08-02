import type { BadgeId } from "@/features/progress/types/badge";

export interface BadgeProgressInput {
  hasSimTrade: boolean;
  bestProcessScore: number;
  hasJournalEntry: boolean;
}

/** Lightweight XP/badge check — pure function, no store, so any feature can call it with its own state. */
export function evaluateUnlockedBadges(input: BadgeProgressInput): BadgeId[] {
  const unlocked: BadgeId[] = [];

  if (input.hasSimTrade) unlocked.push("first-sim-trade");
  if (input.bestProcessScore >= 80) unlocked.push("process-score-80");
  if (input.hasJournalEntry) unlocked.push("journal-first");

  return unlocked;
}
