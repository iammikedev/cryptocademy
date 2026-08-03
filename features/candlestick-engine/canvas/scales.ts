import { CHART_LAYOUT } from "../utils/constants";
import { clamp, mapRange } from "../utils/math";
import type { Candle } from "../types/market";
import type { Viewport } from "../types/chart";
import type { ChartLayoutRects } from "./layout";

export interface ChartScales {
  indexToX: (index: number) => number;
  xToIndex: (x: number) => number;
  priceToY: (price: number) => number;
  yToPrice: (y: number) => number;
  toVolumeY: (volume: number, maxVolume: number) => number;
  candleWidth: number;
  slotWidth: number;
  priceMin: number;
  priceMax: number;
  startIndex: number;
  visibleCount: number;
}

function priceExtent(candles: Candle[]): { min: number; max: number } {
  if (candles.length === 0) return { min: 0, max: 1 };
  let min = Infinity;
  let max = -Infinity;
  for (const c of candles) {
    if (c.low < min) min = c.low;
    if (c.high > max) max = c.high;
  }
  return { min, max };
}

/**
 * Build price/time scales from layout, viewport, and visible series.
 */
export function createScales(
  layout: ChartLayoutRects,
  candles: Candle[],
  viewport: Viewport,
): ChartScales {
  const startIndex = viewport.startIndex;
  const visibleCount = Math.max(viewport.endIndex - viewport.startIndex, 1);
  const slotWidth = (layout.plot.width / visibleCount) * viewport.zoom;
  const candleWidth = clamp(
    slotWidth - CHART_LAYOUT.defaultCandleGap,
    CHART_LAYOUT.minCandleWidth,
    CHART_LAYOUT.maxCandleWidth,
  );

  const sliceStart = Math.max(Math.floor(startIndex), 0);
  const sliceEnd = Math.min(Math.ceil(startIndex + visibleCount), candles.length);
  const visibleSlice = candles.slice(sliceStart, sliceEnd);
  const auto = priceExtent(visibleSlice.length > 0 ? visibleSlice : candles);
  const pad = (auto.max - auto.min) * 0.05 || 1;
  const priceMin = viewport.minPrice ?? auto.min - pad;
  const priceMax = viewport.maxPrice ?? auto.max + pad;

  const indexToX = (index: number): number =>
    layout.plot.x + (index - startIndex + 0.5) * slotWidth + viewport.offsetX;

  const xToIndex = (x: number): number => {
    if (slotWidth <= 0) return startIndex;
    return startIndex + (x - layout.plot.x - viewport.offsetX) / slotWidth - 0.5;
  };

  const priceToY = (price: number): number =>
    mapRange(price, priceMin, priceMax, layout.plot.y + layout.plot.height, layout.plot.y) +
    viewport.offsetY;

  const yToPrice = (y: number): number => {
    const adjustedY = y - viewport.offsetY;
    return mapRange(
      adjustedY,
      layout.plot.y + layout.plot.height,
      layout.plot.y,
      priceMin,
      priceMax,
    );
  };

  const toVolumeY = (volume: number, maxVolume: number): number => {
    const h = layout.volume.height - CHART_LAYOUT.volumePaddingTop;
    const barH = (volume / Math.max(maxVolume, 1)) * h;
    return layout.volume.y + layout.volume.height - barH;
  };

  return {
    indexToX,
    xToIndex,
    priceToY,
    yToPrice,
    toVolumeY,
    candleWidth,
    slotWidth,
    priceMin,
    priceMax,
    startIndex,
    visibleCount,
  };
}

/** Nice round price ticks for the scale. */
export function nicePriceTicks(min: number, max: number, count = 6): number[] {
  if (max <= min) return [min];
  const range = max - min;
  const rough = range / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const candidates = [1, 2, 2.5, 5, 10].map((m) => m * power);
  let step = candidates[0] ?? rough;
  for (const candidate of candidates) {
    if (rough <= candidate) {
      step = candidate;
      break;
    }
    step = candidate;
  }

  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + step * 0.01; v += step) {
    ticks.push(v);
  }
  return ticks;
}

/** Adaptive time index step for grid labels. */
export function niceTimeStep(visibleCount: number, targetLabels = 6): number {
  const raw = visibleCount / targetLabels;
  const power = 10 ** Math.floor(Math.log10(Math.max(raw, 1)));
  const candidates = [1, 2, 5, 10].map((m) => m * power);
  for (const candidate of candidates) {
    if (raw <= candidate) return Math.max(Math.floor(candidate), 1);
  }
  return Math.max(Math.floor(candidates[candidates.length - 1] ?? raw), 1);
}
