import type { EmaPeriod, TrendCandle } from "../types";

/** Compute EMA series aligned 1:1 with candles (null until warm-up complete). */
export function computeEma(
  candles: readonly TrendCandle[],
  period: EmaPeriod,
): Array<number | null> {
  if (candles.length === 0) return [];
  const k = 2 / (period + 1);
  const out: Array<number | null> = [];
  let ema: number | null = null;
  let sum = 0;

  for (let i = 0; i < candles.length; i++) {
    const close = candles[i]!.close;
    if (i < period - 1) {
      sum += close;
      out.push(null);
      continue;
    }
    if (i === period - 1) {
      sum += close;
      ema = sum / period;
      out.push(ema);
      continue;
    }
    ema = (close - (ema ?? close)) * k + (ema ?? close);
    out.push(ema);
  }

  return out;
}

export function emaTone(price: number, ema: number | null): "above" | "below" | "flat" {
  if (ema === null) return "flat";
  const delta = price - ema;
  if (Math.abs(delta) < ema * 0.001) return "flat";
  return delta > 0 ? "above" : "below";
}

/** Rough strength from price distance to fast EMA + slope. */
export function estimateTrendStrength(
  candles: readonly TrendCandle[],
  ema20: readonly (number | null)[],
): number {
  if (candles.length < 5) return 0.35;
  const last = candles[candles.length - 1]!;
  const ema = ema20[candles.length - 1];
  if (ema === null || ema === undefined) return 0.35;

  const lookback = Math.min(8, candles.length - 1);
  const pastEma = ema20[candles.length - 1 - lookback];
  const slope =
    pastEma !== null && pastEma !== undefined && pastEma !== 0
      ? (ema - pastEma) / Math.abs(pastEma)
      : 0;
  const distance = Math.abs(last.close - ema) / Math.max(ema, 1e-6);

  const raw = Math.min(1, Math.max(0, Math.abs(slope) * 18 + distance * 6));
  return Number(raw.toFixed(3));
}
