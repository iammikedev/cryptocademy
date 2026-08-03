/**
 * Candlestick engine constants — no magic numbers in engine logic.
 */

/** Chart layout proportions and sizing. */
export const CHART_LAYOUT = {
  priceAreaRatio: 0.72,
  volumeAreaRatio: 0.18,
  timeScaleHeight: 28,
  priceScaleWidth: 64,
  paddingTop: 16,
  paddingBottom: 8,
  paddingLeft: 8,
  paddingRight: 8,
  minCandleWidth: 3,
  maxCandleWidth: 24,
  defaultCandleGap: 2,
  volumePaddingTop: 4,
} as const;

/** Virtualization overscan (extra candles rendered beyond viewport). */
export const VIRTUALIZATION_OVERSCAN = 4;

/** Crosshair snap threshold in CSS pixels. */
export const CROSSHAIR_SNAP_PX = 6;

/** Base duration (ms) to reveal one candle at 1× replay speed. */
export const BASE_CANDLE_DURATION_MS = 400;

/** Default candle interval (1 minute). */
export const DEFAULT_INTERVAL_MS = 60_000;

/** Seeded scenario base timestamp (UTC, deterministic). */
export const SCENARIO_EPOCH_MS = Date.UTC(2024, 0, 1, 12, 0, 0);

/** CSS variable names for bullish / bearish candle colors. */
export const COLORS = {
  bullish: "--chart-bullish",
  bearish: "--chart-bearish",
} as const;

/** ATR lookback period. */
export const ATR_PERIOD = 14;

/** RSI lookback period. */
export const RSI_PERIOD = 14;

/** MACD parameter set. */
export const MACD = {
  fast: 12,
  slow: 26,
  signal: 9,
} as const;

/** Aliases used by indicator engines. */
export const DEFAULT_ATR_PERIOD = ATR_PERIOD;
export const DEFAULT_RSI_PERIOD = RSI_PERIOD;
export const EMA_PERIODS = { fast: 20, mid: 50, slow: 200 } as const;
export const MACD_PARAMS = MACD;

/** Drawing hit-test radius in CSS pixels. */
export const HIT_TEST_THRESHOLD_PX = 8;

/** Interaction defaults. */
export const DEFAULT_VISIBLE_CANDLE_COUNT = 120;
export const DEFAULT_MOUSEMOVE_THROTTLE_MS = 16;
export const WHEEL_ZOOM_FACTOR = 1.08;

/** SMC detection defaults. */
export const DEFAULT_SWING_LOOKBACK = 2;
export const DEFAULT_EQUAL_LEVEL_TOLERANCE = 0.0015;

/** Re-export replay speeds from chart types for engine imports. */
export { REPLAY_SPEEDS } from "../types/chart";
