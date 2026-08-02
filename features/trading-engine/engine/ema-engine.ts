import { EMA_PERIODS } from "./constants";
import type { EngineCandle } from "../types/candle";
import type { EmaSeries } from "../types/playback";

/**
 * Compute Exponential Moving Average for a close series.
 * Returns null until `period` bars are available.
 */
export function computeEma(closes: number[], period: number): Array<number | null> {
  const values: Array<number | null> = Array.from({ length: closes.length }, () => null);
  if (period <= 0 || closes.length === 0) return values;

  const multiplier = 2 / (period + 1);
  let ema: number | null = null;
  let sum = 0;

  for (let i = 0; i < closes.length; i += 1) {
    const close = closes[i];
    if (close === undefined) continue;

    if (i < period - 1) {
      sum += close;
      continue;
    }

    if (i === period - 1) {
      sum += close;
      ema = sum / period;
      values[i] = ema;
      continue;
    }

    if (ema === null) continue;
    ema = (close - ema) * multiplier + ema;
    values[i] = ema;
  }

  return values;
}

export function buildEmaSeries(candles: EngineCandle[], period: number): EmaSeries {
  const closes = candles.map((c) => c.close);
  return { period, values: computeEma(closes, period) };
}

export interface EmaBundle {
  ema20: EmaSeries;
  ema50: EmaSeries;
  ema200: EmaSeries;
}

/**
 * EMA engine — generates EMA 20 / 50 / 200 for educational overlays.
 */
export class EmaEngine {
  compute(candles: EngineCandle[]): EmaBundle {
    return {
      ema20: buildEmaSeries(candles, EMA_PERIODS.fast),
      ema50: buildEmaSeries(candles, EMA_PERIODS.mid),
      ema200: buildEmaSeries(candles, EMA_PERIODS.slow),
    };
  }

  /**
   * Slice EMA values to the currently revealed candle window (inclusive).
   */
  slice(bundle: EmaBundle, upToIndex: number): EmaBundle {
    const end = upToIndex + 1;
    return {
      ema20: { period: bundle.ema20.period, values: bundle.ema20.values.slice(0, end) },
      ema50: { period: bundle.ema50.period, values: bundle.ema50.values.slice(0, end) },
      ema200: { period: bundle.ema200.period, values: bundle.ema200.values.slice(0, end) },
    };
  }
}
