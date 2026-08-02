import type { LiquidityCandle } from "../types";

export interface ChartScale {
  width: number;
  height: number;
  paddingX: number;
  paddingY: number;
  minPrice: number;
  maxPrice: number;
  candleWidth: number;
  gap: number;
  toX: (index: number) => number;
  toY: (price: number) => number;
}

export function createChartScale(
  candles: readonly LiquidityCandle[],
  width: number,
  height: number,
  options?: { paddingX?: number; paddingY?: number; pricePadPct?: number },
): ChartScale {
  const paddingX = options?.paddingX ?? 28;
  const paddingY = options?.paddingY ?? 20;
  const pricePadPct = options?.pricePadPct ?? 0.08;

  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);
  const rawMax = highs.length ? Math.max(...highs) : 1;
  const rawMin = lows.length ? Math.min(...lows) : 0;
  const span = Math.max(rawMax - rawMin, 1e-6);
  const pad = span * pricePadPct;
  const maxPrice = rawMax + pad;
  const minPrice = rawMin - pad;
  const priceRange = Math.max(maxPrice - minPrice, 1e-6);

  const innerW = Math.max(width - paddingX * 2, 1);
  const innerH = Math.max(height - paddingY * 2, 1);
  const count = Math.max(candles.length, 1);
  const slot = innerW / count;
  const gap = Math.min(slot * 0.28, 6);
  const candleWidth = Math.max(slot - gap, 2);

  return {
    width,
    height,
    paddingX,
    paddingY,
    minPrice,
    maxPrice,
    candleWidth,
    gap,
    toX: (index: number) => paddingX + index * slot + slot / 2,
    toY: (price: number) => paddingY + ((maxPrice - price) / priceRange) * innerH,
  };
}
