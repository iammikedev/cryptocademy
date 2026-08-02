export const TRADE_SIDES = ["long", "short"] as const;
export type TradeSide = (typeof TRADE_SIDES)[number];

export interface PositionSizeInput {
  side: TradeSide;
  equity: number;
  riskPercent: number;
  entry: number;
  stop: number;
}

export interface PositionSizeResult {
  riskAmount: number;
  stopDistance: number;
  positionSize: number;
  notionalValue: number;
  isStopValid: boolean;
}

/**
 * Pure position-size math: risk amount / stop distance = position size.
 * Stop distance must sit on the loss side of entry for the given trade side.
 */
export function calculatePositionSize(input: PositionSizeInput): PositionSizeResult {
  const { side, equity, riskPercent, entry, stop } = input;
  const riskAmount = equity * (riskPercent / 100);
  const stopDistance = side === "long" ? entry - stop : stop - entry;
  const isStopValid = Number.isFinite(stopDistance) && stopDistance > 0 && entry > 0;
  const positionSize = isStopValid ? riskAmount / stopDistance : 0;
  const notionalValue = positionSize * entry;

  return { riskAmount, stopDistance, positionSize, notionalValue, isStopValid };
}
