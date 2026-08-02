import type { EngineCandle } from "../types/candle";
import { isBullishCandle } from "../types/candle";
import type { VolumeBucket } from "../types/playback";

export interface VolumeBar {
  index: number;
  volume: number;
  bullish: boolean;
  isSpike: boolean;
}

export interface VolumeSnapshot {
  bars: VolumeBar[];
  maxVolume: number;
  /** Simple fixed-bucket volume profile across visible price range. */
  profile: VolumeBucket[];
}

const DEFAULT_PROFILE_BUCKETS = 24;
const SPIKE_MULTIPLIER = 1.8;

/**
 * Volume engine — histogram bars + coarse volume profile for education.
 */
export class VolumeEngine {
  compute(candles: EngineCandle[], bucketCount: number = DEFAULT_PROFILE_BUCKETS): VolumeSnapshot {
    if (candles.length === 0) {
      return { bars: [], maxVolume: 1, profile: [] };
    }

    let sum = 0;
    let maxVolume = 0;
    for (const candle of candles) {
      sum += candle.volume;
      if (candle.volume > maxVolume) maxVolume = candle.volume;
    }
    const avg = sum / candles.length;
    const spikeThreshold = avg * SPIKE_MULTIPLIER;

    const bars: VolumeBar[] = candles.map((candle, index) => ({
      index,
      volume: candle.volume,
      bullish: isBullishCandle(candle),
      isSpike: candle.volume >= spikeThreshold,
    }));

    const profile = this.buildProfile(candles, bucketCount);

    return {
      bars,
      maxVolume: maxVolume > 0 ? maxVolume : 1,
      profile,
    };
  }

  private buildProfile(candles: EngineCandle[], bucketCount: number): VolumeBucket[] {
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;
    for (const candle of candles) {
      if (candle.low < min) min = candle.low;
      if (candle.high > max) max = candle.high;
    }
    if (!Number.isFinite(min) || !Number.isFinite(max) || min === max) {
      return [];
    }

    const step = (max - min) / bucketCount;
    const buckets: VolumeBucket[] = Array.from({ length: bucketCount }, (_, i) => ({
      priceLow: min + i * step,
      priceHigh: min + (i + 1) * step,
      volume: 0,
      buyVolume: 0,
      sellVolume: 0,
    }));

    for (const candle of candles) {
      const mid = (candle.high + candle.low) / 2;
      const idx = Math.min(Math.floor((mid - min) / step), bucketCount - 1);
      const bucket = buckets[idx];
      if (!bucket) continue;
      bucket.volume += candle.volume;
      if (isBullishCandle(candle)) {
        bucket.buyVolume += candle.volume;
      } else {
        bucket.sellVolume += candle.volume;
      }
    }

    return buckets;
  }
}
