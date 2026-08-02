/**
 * Extensible educational candle model.
 * Tags are additive — future lessons can attach domain labels without
 * changing the core OHLC shape.
 */

/** Direction of a closed candle body. */
export type CandleTrend = "bullish" | "bearish" | "doji";

/**
 * Educational / SMC-oriented tags that may appear on a candle.
 * Keep values stable — scenarios and annotations key off these strings.
 */
export type CandleTag =
  | "liquidity"
  | "order-block"
  | "bos"
  | "choch"
  | "swing-high"
  | "swing-low"
  | "support"
  | "resistance"
  | "fvg"
  | "mitigation"
  | "volume-spike"
  | "equal-highs"
  | "equal-lows"
  | "inducement";

/** Optional zone metadata attached to a candle for lesson overlays. */
export interface CandleZoneMeta {
  /** Upper price of the zone. */
  high: number;
  /** Lower price of the zone. */
  low: number;
  /** Inclusive candle index where the zone starts (relative to scenario). */
  startIndex?: number;
  /** Inclusive candle index where the zone ends. */
  endIndex?: number;
  label?: string;
}

/**
 * Full educational candle.
 * `time` is Unix epoch milliseconds.
 * Index-level fields (`tags`, `zones`) are optional and scenario-authored.
 */
export interface EngineCandle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  /** Derived body direction; computed if omitted. */
  trend?: CandleTrend;
  /** Educational labels for this bar. */
  tags?: CandleTag[];
  /** Optional zone metadata keyed by tag. */
  zones?: Partial<Record<CandleTag, CandleZoneMeta>>;
  /** Free-form extension bag for future lesson modules. */
  meta?: Record<string, string | number | boolean>;
}

/** Mutable OHLC used during growth / interpolation animations. */
export interface InterpolatedCandle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  /** 0–1 growth progress for the forming candle. */
  progress: number;
}

/** Derive bullish / bearish / doji from OHLC. */
export function resolveCandleTrend(candle: Pick<EngineCandle, "open" | "close">): CandleTrend {
  const delta = candle.close - candle.open;
  if (Math.abs(delta) < Number.EPSILON) return "doji";
  return delta > 0 ? "bullish" : "bearish";
}

/** Normalize a candle so `trend` is always present. */
export function normalizeCandle(candle: EngineCandle): EngineCandle & { trend: CandleTrend } {
  return {
    ...candle,
    trend: candle.trend ?? resolveCandleTrend(candle),
    tags: candle.tags ?? [],
    volume: candle.volume ?? 0,
  };
}

/** True when close >= open (includes doji as non-bearish for volume coloring). */
export function isBullishCandle(candle: Pick<EngineCandle, "open" | "close">): boolean {
  return candle.close >= candle.open;
}
