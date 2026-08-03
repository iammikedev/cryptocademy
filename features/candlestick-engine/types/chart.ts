/**
 * Chart viewport, crosshair, and replay types.
 */

/** Visible chart window in index and price space. */
export interface Viewport {
  startIndex: number;
  endIndex: number;
  minPrice: number;
  maxPrice: number;
  candleWidth: number;
  offsetX: number;
  offsetY: number;
  zoom: number;
}

/** Crosshair pointer state in plot coordinates. */
export interface Crosshair {
  visible: boolean;
  x: number;
  y: number;
  candleIndex: number;
  price: number;
  snapToCandle: boolean;
}

/** Single frame in candle replay playback. */
export interface ReplayFrame {
  index: number;
  /** 0–1 progress through the current candle reveal. */
  progress: number;
  timestamp: number;
  speed: ReplaySpeed;
}

/** Supported replay speed multipliers. */
export type ReplaySpeed = 0.25 | 0.5 | 1 | 2 | 4 | 8 | 16;

/** Ordered list of selectable replay speeds. */
export const REPLAY_SPEEDS: readonly ReplaySpeed[] = [0.25, 0.5, 1, 2, 4, 8, 16] as const;
