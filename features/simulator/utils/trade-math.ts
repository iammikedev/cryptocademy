import type { OrderSide, Position } from "@/features/simulator/types/position";

export function calculateRiskAmount(entry: number, stop: number | null, size: number): number {
  if (stop === null) return 0;
  return Math.abs(entry - stop) * size;
}

export function calculateRiskPercent(
  entry: number,
  stop: number | null,
  size: number,
  equity: number,
): number {
  if (equity <= 0) return 0;
  return (calculateRiskAmount(entry, stop, size) / equity) * 100;
}

export function calculatePnl(side: OrderSide, entry: number, exit: number, size: number): number {
  const direction = side === "long" ? 1 : -1;
  return (exit - entry) * direction * size;
}

export function calculateUnrealizedPnl(position: Position, markPrice: number): number {
  return calculatePnl(position.side, position.entry, markPrice, position.size);
}

/** True when a stop revision increases distance-to-entry on the adverse side (i.e. more risk). */
export function isStopMovedAway(
  side: OrderSide,
  previousStop: number | null,
  nextStop: number | null,
): boolean {
  if (previousStop === null || nextStop === null) return false;
  return side === "long" ? nextStop < previousStop : nextStop > previousStop;
}
