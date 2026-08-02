import type { EntryCandle } from "../types";

export interface ChartScale {
  width: number;
  height: number;
  paddingX: number;
  paddingTop: number;
  paddingBottom: number;
  volumeHeight: number;
  minPrice: number;
  maxPrice: number;
  maxVolume: number;
  candleWidth: number;
  slot: number;
  toX: (index: number) => number;
  toY: (price: number) => number;
  toVolumeY: (volume: number) => number;
}

export function createChartScale(
  candles: readonly EntryCandle[],
  width: number,
  height: number,
  options?: {
    paddingX?: number;
    paddingTop?: number;
    paddingBottom?: number;
    volumeRatio?: number;
    pricePadPct?: number;
  },
): ChartScale {
  const paddingX = options?.paddingX ?? 36;
  const paddingTop = options?.paddingTop ?? 24;
  const paddingBottom = options?.paddingBottom ?? 16;
  const volumeRatio = options?.volumeRatio ?? 0.18;
  const pricePadPct = options?.pricePadPct ?? 0.1;

  const volumeHeight = Math.round(height * volumeRatio);
  const plotBottom = height - paddingBottom - volumeHeight;
  const plotTop = paddingTop;
  const plotH = Math.max(plotBottom - plotTop, 1);

  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);
  const vols = candles.map((c) => c.volume);
  const rawMax = highs.length ? Math.max(...highs) : 1;
  const rawMin = lows.length ? Math.min(...lows) : 0;
  const span = Math.max(rawMax - rawMin, 1e-6);
  const pad = span * pricePadPct;
  const maxPrice = rawMax + pad;
  const minPrice = rawMin - pad;
  const priceRange = Math.max(maxPrice - minPrice, 1e-6);
  const maxVolume = Math.max(...vols, 1);

  const innerW = Math.max(width - paddingX * 2, 1);
  const count = Math.max(candles.length, 1);
  const slot = innerW / count;
  const gap = Math.min(slot * 0.28, 5);
  const candleWidth = Math.max(slot - gap, 2);

  return {
    width,
    height,
    paddingX,
    paddingTop,
    paddingBottom,
    volumeHeight,
    minPrice,
    maxPrice,
    maxVolume,
    candleWidth,
    slot,
    toX: (index: number) => paddingX + index * slot + slot / 2,
    toY: (price: number) => plotTop + ((maxPrice - price) / priceRange) * plotH,
    toVolumeY: (volume: number) => {
      const h = (volume / maxVolume) * (volumeHeight - 4);
      return height - paddingBottom - h;
    },
  };
}
