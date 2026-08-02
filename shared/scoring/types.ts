/**
 * Process-score mistake taxonomy. See ADR-007 — process score is the primary
 * grade for simulated practice; P&L is contextual feedback only.
 */
export type MistakeTag =
  | "no-stop"
  | "oversized"
  | "moved-stop-away"
  | "fomo-entry"
  | "revenge-reentry"
  | "ignored-daily-limit"
  | "no-invalidation";

export interface ProcessScoreInput {
  hadStop: boolean;
  riskPercent: number;
  maxRiskPercent: number;
  hadPlan: boolean;
  followedRules: boolean;
  reviewed: boolean;
}

export interface ProcessScoreBreakdown {
  riskAdherence: number;
  planCompleteness: number;
  ruleCompliance: number;
  reviewDepth: number;
}

export interface ProcessScoreResult {
  score: number;
  breakdown: ProcessScoreBreakdown;
  mistakes: MistakeTag[];
}
