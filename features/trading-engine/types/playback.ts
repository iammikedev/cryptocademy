/**
 * Playback + trading state shared across stores and engine.
 */

import type { PlaybackSpeed } from "../engine/constants";
import type { EngineCandle } from "./candle";
import type { MarketBias } from "./market-structure";

export type PlaybackStatus = "idle" | "playing" | "paused" | "ended";

export interface PlaybackState {
  status: PlaybackStatus;
  speed: PlaybackSpeed;
  /** Inclusive index of the latest revealed candle. */
  currentIndex: number;
  /** 0–1 growth progress of the forming candle when animating. */
  candleProgress: number;
  loop: boolean;
}

export interface TradingSnapshot {
  currentPrice: number;
  currentCandle: EngineCandle | null;
  bias: MarketBias;
  volumeProfile: VolumeBucket[];
  playback: PlaybackState;
  scenarioProgressPercent: number;
}

export interface VolumeBucket {
  priceLow: number;
  priceHigh: number;
  volume: number;
  buyVolume: number;
  sellVolume: number;
}

export interface EmaSeries {
  period: number;
  /** Value per candle index; null until enough bars exist. */
  values: Array<number | null>;
}

export interface ChartViewport {
  /** First visible candle index (may be fractional for smooth pan). */
  startIndex: number;
  /** Visible candle count. */
  visibleCount: number;
  /** Manual price override; null = auto-fit. */
  priceMin: number | null;
  priceMax: number | null;
}

export interface CrosshairState {
  visible: boolean;
  /** Candle index under cursor (snapped). */
  index: number | null;
  /** Price under cursor. */
  price: number | null;
  /** CSS pixel position relative to canvas. */
  x: number;
  y: number;
}
