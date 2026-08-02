import type { EngineCandle, InterpolatedCandle } from "../types/candle";
import { lerp } from "./math";

/**
 * Interpolate a candle's growth from open → full OHLC.
 * Progress 0 = open tick only; 1 = fully formed.
 */
export function interpolateCandle(target: EngineCandle, progress: number): InterpolatedCandle {
  const t = Math.min(Math.max(progress, 0), 1);
  const open = target.open;

  // Grow high/low/close toward final values; volume scales with progress.
  const close = lerp(open, target.close, t);
  const extremeHigh = Math.max(open, target.high, close);
  const extremeLow = Math.min(open, target.low, close);

  // Wick grows slightly ahead of body for a natural feel.
  const wickT = Math.min(t * 1.15, 1);

  return {
    time: target.time,
    open,
    high: lerp(open, extremeHigh, wickT),
    low: lerp(open, extremeLow, wickT),
    close,
    volume: target.volume * t,
    progress: t,
  };
}

/**
 * Build the visible series: closed candles + optional forming candle.
 */
export function buildVisibleSeries(
  candles: EngineCandle[],
  currentIndex: number,
  candleProgress: number,
): InterpolatedCandle[] {
  if (candles.length === 0 || currentIndex < 0) return [];

  const closedEnd = Math.min(currentIndex, candles.length - 1);
  const series: InterpolatedCandle[] = [];

  for (let i = 0; i < closedEnd; i += 1) {
    const candle = candles[i];
    if (!candle) continue;
    series.push({
      time: candle.time,
      open: candle.open,
      high: candle.high,
      low: candle.low,
      close: candle.close,
      volume: candle.volume,
      progress: 1,
    });
  }

  const forming = candles[closedEnd];
  if (forming) {
    series.push(interpolateCandle(forming, candleProgress >= 1 ? 1 : candleProgress));
  }

  return series;
}

/** Min/max price across a candle list. */
export function priceExtent(candles: Array<Pick<EngineCandle, "high" | "low">>): {
  min: number;
  max: number;
} {
  if (candles.length === 0) return { min: 0, max: 1 };

  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;

  for (const candle of candles) {
    if (candle.low < min) min = candle.low;
    if (candle.high > max) max = candle.high;
  }

  if (!Number.isFinite(min) || !Number.isFinite(max)) return { min: 0, max: 1 };
  if (min === max) return { min: min * 0.999, max: max * 1.001 };
  return { min, max };
}

/** Peak volume in a series (for histogram scaling). */
export function maxVolume(candles: Array<Pick<EngineCandle, "volume">>): number {
  let peak = 0;
  for (const candle of candles) {
    if (candle.volume > peak) peak = candle.volume;
  }
  return peak > 0 ? peak : 1;
}
