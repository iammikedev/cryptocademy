/**
 * Discipline score rewards process adherence — never PnL or leverage.
 * Score range: 0–100.
 */
export interface DisciplineInputs {
  checklistsFollowed: number;
  stopLossUses: number;
  rrAboveTwo: number;
  positionSizesCorrect: number;
  journalEntries: number;
  journalReviews: number;
  revengeAvoided: number;
  overtradingAvoided: number;
  tradesOpened: number;
  skippedStopLoss: number;
  ignoredRisk: number;
  randomEntries: number;
  overtrades: number;
}

export interface DisciplineBreakdown {
  positives: {
    checklist: number;
    stopLoss: number;
    riskReward: number;
    positionSizing: number;
    journaling: number;
    revengeControl: number;
    overtradeControl: number;
  };
  penalties: {
    skippedStop: number;
    ignoredRisk: number;
    randomEntries: number;
    overtrading: number;
  };
  raw: number;
  score: number;
}

export interface DisciplineScoreModel {
  score: number;
  label: DisciplineLabel;
  breakdown: DisciplineBreakdown;
}

export type DisciplineLabel =
  | "Developing"
  | "Building"
  | "Consistent"
  | "Disciplined"
  | "Process Master";
