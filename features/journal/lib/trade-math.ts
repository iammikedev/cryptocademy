import type { TradeDirection } from "@/features/journal/types/trade";

/** Live risk-reward from planned levels (educational sizing helper). */
export function calculateRewardRiskRatio(
  direction: TradeDirection,
  entryPrice: number,
  stopLoss: number,
  takeProfit: number,
): number {
  const risk = Math.abs(entryPrice - stopLoss);
  if (risk <= 0) return 0;
  const reward = Math.abs(takeProfit - entryPrice);
  return Number((reward / risk).toFixed(2));
}

/** Gross PnL before fees for a simulated linear futures position. */
export function calculateGrossPnL(
  direction: TradeDirection,
  entryPrice: number,
  exitPrice: number,
  positionSize: number,
): number {
  const move = direction === "Long" ? exitPrice - entryPrice : entryPrice - exitPrice;
  return Number((move * positionSize).toFixed(2));
}

export function calculateNetPnL(grossPnL: number, fees: number, fundingFees: number): number {
  return Number((grossPnL - fees - fundingFees).toFixed(2));
}

/** Approximate position size from account risk and stop distance. */
export function calculatePositionSizeFromRisk(
  accountEquity: number,
  riskPercent: number,
  entryPrice: number,
  stopLoss: number,
): number {
  const riskDollars = accountEquity * (riskPercent / 100);
  const stopDistance = Math.abs(entryPrice - stopLoss);
  if (stopDistance <= 0) return 0;
  return Number((riskDollars / stopDistance).toFixed(4));
}

export function isWinningTrade(netPnL: number): boolean {
  return netPnL > 0;
}
