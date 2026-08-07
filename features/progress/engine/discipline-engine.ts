/**
 * Discipline score (0–100): rewards process adherence, penalizes reckless behavior.
 * Never factors PnL, win rate, or leverage size as positive signals.
 */
import type {
  DisciplineBreakdown,
  DisciplineInputs,
  DisciplineLabel,
  DisciplineScoreModel,
} from "@/features/progress/types/discipline";
import type { ProgressionCounters } from "@/features/progress/types/progress";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function ratioScore(count: number, softCap: number, weight: number): number {
  if (softCap <= 0) return 0;
  return (Math.min(count, softCap) / softCap) * weight;
}

export function computeDisciplineBreakdown(inputs: DisciplineInputs): DisciplineBreakdown {
  const positives = {
    checklist: ratioScore(inputs.checklistsFollowed, 40, 18),
    stopLoss: ratioScore(inputs.stopLossUses, 30, 16),
    riskReward: ratioScore(inputs.rrAboveTwo, 25, 14),
    positionSizing: ratioScore(inputs.positionSizesCorrect, 30, 14),
    journaling: ratioScore(inputs.journalEntries + inputs.journalReviews, 40, 14),
    revengeControl: ratioScore(inputs.revengeAvoided, 15, 12),
    overtradeControl: ratioScore(inputs.overtradingAvoided, 15, 12),
  };

  const trades = Math.max(1, inputs.tradesOpened);
  const penalties = {
    skippedStop: Math.min(20, (inputs.skippedStopLoss / trades) * 20),
    ignoredRisk: Math.min(20, (inputs.ignoredRisk / trades) * 20),
    randomEntries: Math.min(15, (inputs.randomEntries / trades) * 15),
    overtrading: Math.min(15, (inputs.overtrades / trades) * 15),
  };

  const positiveTotal = Object.values(positives).reduce((sum, n) => sum + n, 0);
  const penaltyTotal = Object.values(penalties).reduce((sum, n) => sum + n, 0);
  const raw = positiveTotal - penaltyTotal;
  const score = Math.round(clamp(raw, 0, 100));

  return { positives, penalties, raw, score };
}

export function disciplineLabel(score: number): DisciplineLabel {
  if (score >= 90) return "Process Master";
  if (score >= 75) return "Disciplined";
  if (score >= 55) return "Consistent";
  if (score >= 30) return "Building";
  return "Developing";
}

export function computeDisciplineScore(inputs: DisciplineInputs): DisciplineScoreModel {
  const breakdown = computeDisciplineBreakdown(inputs);
  return {
    score: breakdown.score,
    label: disciplineLabel(breakdown.score),
    breakdown,
  };
}

export function disciplineInputsFromCounters(counters: ProgressionCounters): DisciplineInputs {
  return {
    checklistsFollowed: counters.checklistsFollowed,
    stopLossUses: counters.stopLossUses,
    rrAboveTwo: counters.rrAboveTwo,
    positionSizesCorrect: counters.positionSizesCorrect,
    journalEntries: counters.journalEntries,
    journalReviews: counters.journalReviews,
    revengeAvoided: counters.revengeAvoided,
    overtradingAvoided: counters.overtradingAvoided,
    tradesOpened: counters.tradesOpened,
    skippedStopLoss: counters.skippedStopLoss,
    ignoredRisk: counters.ignoredRisk,
    randomEntries: counters.randomEntries,
    overtrades: counters.overtrades,
  };
}
