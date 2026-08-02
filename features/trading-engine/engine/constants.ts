/**
 * Trading Engine constants — no magic numbers in engine logic.
 */

/** Supported playback multipliers. */
export const PLAYBACK_SPEEDS = [0.5, 1, 2, 4, 8] as const;

export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number];

/** Default candle interval for generated scenarios (1 minute). */
export const DEFAULT_INTERVAL_MS = 60_000;

/** Base duration (ms) to reveal one candle at 1× speed. */
export const BASE_CANDLE_DURATION_MS = 400;

/** EMA periods used by the EMA engine. */
export const EMA_PERIODS = {
  fast: 20,
  mid: 50,
  slow: 200,
} as const;

/** Swing lookback for market structure detection (bars each side). */
export const DEFAULT_SWING_LOOKBACK = 2;

/** Chart layout proportions. */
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

/** Annotation animation defaults (ms). */
export const ANNOTATION_ANIMATION = {
  fadeIn: 280,
  fadeOut: 220,
  pulseDuration: 1200,
  glowDuration: 900,
} as const;

/** Seeded scenario base timestamp (UTC, deterministic). */
export const SCENARIO_EPOCH_MS = Date.UTC(2024, 0, 1, 12, 0, 0);
