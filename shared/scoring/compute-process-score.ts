import type {
  MistakeTag,
  ProcessScoreBreakdown,
  ProcessScoreInput,
  ProcessScoreResult,
} from "@/shared/scoring/types";

/**
 * ADR-007 weighting — risk adherence carries the most weight since blown
 * risk control is the single biggest driver of account destruction.
 */
const WEIGHTS = {
  riskAdherence: 0.4,
  planCompleteness: 0.2,
  ruleCompliance: 0.25,
  reviewDepth: 0.15,
} as const;

const FOLLOWED_RULES_PENALTY_SCORE = 30;
const NOT_REVIEWED_SCORE = 40;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function scoreRiskAdherence(input: ProcessScoreInput, mistakes: MistakeTag[]): number {
  if (!input.hadStop) {
    mistakes.push("no-stop");
    return 0;
  }

  if (input.maxRiskPercent > 0 && input.riskPercent > input.maxRiskPercent) {
    mistakes.push("oversized");
    const overshoot = (input.riskPercent - input.maxRiskPercent) / input.maxRiskPercent;
    return clamp(100 - overshoot * 100, 0, 100);
  }

  return 100;
}

function scorePlanCompleteness(input: ProcessScoreInput, mistakes: MistakeTag[]): number {
  if (!input.hadPlan) {
    mistakes.push("no-invalidation");
    return 0;
  }

  return 100;
}

/**
 * Computes the process score (0-100) for a single trade — the primary grade
 * per ADR-007. P&L is intentionally excluded from this calculation.
 */
export function computeProcessScore(input: ProcessScoreInput): ProcessScoreResult {
  const mistakes: MistakeTag[] = [];

  const riskAdherence = scoreRiskAdherence(input, mistakes);
  const planCompleteness = scorePlanCompleteness(input, mistakes);
  const ruleCompliance = input.followedRules ? 100 : FOLLOWED_RULES_PENALTY_SCORE;
  const reviewDepth = input.reviewed ? 100 : NOT_REVIEWED_SCORE;

  const breakdown: ProcessScoreBreakdown = {
    riskAdherence,
    planCompleteness,
    ruleCompliance,
    reviewDepth,
  };

  const score = Math.round(
    riskAdherence * WEIGHTS.riskAdherence +
      planCompleteness * WEIGHTS.planCompleteness +
      ruleCompliance * WEIGHTS.ruleCompliance +
      reviewDepth * WEIGHTS.reviewDepth,
  );

  return {
    score: clamp(score, 0, 100),
    breakdown,
    mistakes,
  };
}
