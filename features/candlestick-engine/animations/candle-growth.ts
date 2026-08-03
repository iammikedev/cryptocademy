import type { Candle } from "../types/market";
import type { InterpolatedCandle } from "../types/candle";
import { lerp } from "../utils/math";

/**
 * Interpolate OHLC values between two candles for replay growth animation.
 * `progress` 0 = prev, 1 = next (fully formed).
 */
export function interpolateCandleGrowth(
  prev: Candle,
  next: Candle,
  progress: number,
): InterpolatedCandle {
  const t = Math.min(Math.max(progress, 0), 1);

  return {
    time: next.time,
    open: prev.close,
    high: lerp(prev.close, next.high, t),
    low: lerp(prev.close, next.low, t),
    close: lerp(prev.close, next.close, t),
    volume: lerp(prev.volume, next.volume, t),
    progress: t,
  };
}
