export interface RiskRewardInput {
  entry: number;
  stop: number;
  target: number;
}

export function calculateDailyMaxLoss(equity: number, dailyLossPercent: number): number {
  return equity * (dailyLossPercent / 100);
}

export function calculateWeeklyMaxLoss(equity: number, weeklyLossPercent: number): number {
  return equity * (weeklyLossPercent / 100);
}

/** Reward-to-risk ratio — how many R the target represents relative to stop distance. */
export function calculateRiskReward({ entry, stop, target }: RiskRewardInput): number {
  const risk = Math.abs(entry - stop);
  if (risk === 0) return 0;
  const reward = Math.abs(target - entry);
  return reward / risk;
}

export function calculatePositionRiskAmount(entry: number, stop: number, size: number): number {
  return Math.abs(entry - stop) * size;
}

/** Max contract size that keeps dollar risk within `riskPercent` of `equity`. */
export function calculateMaxPositionSize(
  equity: number,
  riskPercent: number,
  entry: number,
  stop: number,
): number {
  const distance = Math.abs(entry - stop);
  if (distance === 0) return 0;
  const riskAmount = equity * (riskPercent / 100);
  return riskAmount / distance;
}
