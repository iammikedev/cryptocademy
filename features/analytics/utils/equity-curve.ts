export interface ProcessScorePoint {
  processScore: number;
  createdAt: number;
}

export interface EquityCurvePoint {
  index: number;
  value: number;
  createdAt: number;
}

const STARTING_VALUE = 100;
/** A process score of 50 is neutral; each point above/below nudges the curve by this amount. */
const SCORE_TO_DELTA_DIVISOR = 5;

/**
 * Builds a synthetic "process equity" curve from journal process scores —
 * a cumulative index that rewards consistently disciplined execution over
 * time, independent of any single trade's real P&L (ADR-007: process is the
 * primary grade). Pure — no store or feature imports.
 */
export function buildEquityCurve(points: readonly ProcessScorePoint[]): EquityCurvePoint[] {
  const sorted = [...points].sort((a, b) => a.createdAt - b.createdAt);

  let running = STARTING_VALUE;
  return sorted.map((point, index) => {
    running += (point.processScore - 50) / SCORE_TO_DELTA_DIVISOR;
    return { index, value: Math.round(running * 100) / 100, createdAt: point.createdAt };
  });
}
