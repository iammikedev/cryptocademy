import type { EntryCandle, EntrySide, StopQuality, TradeLevels } from "../types";

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function isBullish(candle: EntryCandle): boolean {
  return candle.close >= candle.open;
}

export function computeEma(closes: readonly number[], period: number): (number | null)[] {
  if (period <= 0 || closes.length === 0) return closes.map(() => null);
  const k = 2 / (period + 1);
  const out: (number | null)[] = Array.from({ length: closes.length }, () => null);
  let ema: number | null = null;

  for (let i = 0; i < closes.length; i++) {
    const close = closes[i];
    if (close === undefined) continue;
    if (i < period - 1) {
      out[i] = null;
      continue;
    }
    if (i === period - 1) {
      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += closes[j] ?? 0;
      }
      ema = sum / period;
      out[i] = ema;
      continue;
    }
    if (ema === null) continue;
    ema = close * k + ema * (1 - k);
    out[i] = ema;
  }

  return out;
}

export function riskReward(levels: TradeLevels): number {
  const risk = Math.abs(levels.entry - levels.stop);
  const reward = Math.abs(levels.takeProfit - levels.entry);
  if (risk < 1e-9) return 0;
  return reward / risk;
}

/** Rough educational probability model — not a forecast. */
export function estimateProbability(rr: number, side: EntrySide, trendAligned: boolean): number {
  const base = trendAligned ? 0.58 : 0.42;
  const sideBias = side === "long" ? 0.01 : 0;
  const rrPenalty = clamp((rr - 1.5) * 0.04, -0.08, 0.12);
  return clamp(base + sideBias - rrPenalty * 0.5, 0.28, 0.72);
}

export function classifyStop(
  entry: number,
  stop: number,
  structureBuffer: number,
): StopQuality {
  const distance = Math.abs(entry - stop);
  if (distance < structureBuffer * 0.55) return "too-tight";
  if (distance > structureBuffer * 1.85) return "too-wide";
  return "good";
}

export function potentialGainPct(levels: TradeLevels): number {
  const move = Math.abs(levels.takeProfit - levels.entry);
  return (move / levels.entry) * 100;
}

export function formatPrice(price: number, digits = 1): string {
  return price.toLocaleString(undefined, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatRr(rr: number): string {
  return `${rr.toFixed(2)}R`;
}
