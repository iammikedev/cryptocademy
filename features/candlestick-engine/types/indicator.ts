/**
 * Technical indicator types for overlay series.
 */

/** Supported indicator identifiers. */
export type IndicatorId =
  | "ema20"
  | "ema50"
  | "ema200"
  | "vwap"
  | "volume"
  | "atr"
  | "rsi"
  | "macd";

/** Generic indicator line series aligned to candle indices. */
export interface IndicatorSeries {
  id: IndicatorId;
  values: (number | null)[];
  visible: boolean;
  color?: string;
}

/** MACD composite series (line, signal, histogram). */
export interface MacdSeries {
  macd: (number | null)[];
  signal: (number | null)[];
  histogram: (number | null)[];
}

/**
 * Runtime indicator state — visibility toggles and computed series.
 */
export interface IndicatorState {
  toggles: Record<IndicatorId, boolean>;
  series: Partial<Record<IndicatorId, IndicatorSeries>>;
  macd?: MacdSeries;
}

/** Default indicator visibility — volume and EMA20 on by default. */
export function createDefaultIndicatorState(): IndicatorState {
  return {
    toggles: {
      ema20: true,
      ema50: false,
      ema200: false,
      vwap: false,
      volume: true,
      atr: false,
      rsi: false,
      macd: false,
    },
    series: {},
  };
}
