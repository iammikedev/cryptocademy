import { CHART_LAYOUT } from "../engine/constants";
import type { ChartViewport } from "../types/playback";
import { priceExtent } from "../utils/candle-math";
import { clamp, mapRange } from "../utils/math";
import { candleSlotWidth } from "../utils/virtualize";
import type { InterpolatedCandle } from "../types/candle";
import type { ChartLayoutRects } from "./layout";

export interface ChartScales {
  toX: (index: number) => number;
  toY: (price: number) => number;
  toVolumeY: (volume: number) => number;
  fromX: (x: number) => number;
  fromY: (y: number) => number;
  candleWidth: number;
  slotWidth: number;
  priceMin: number;
  priceMax: number;
  startIndex: number;
  visibleCount: number;
}

/**
 * Build price/time scales from viewport + visible series.
 */
export function createScales(
  layout: ChartLayoutRects,
  candles: InterpolatedCandle[],
  viewport: ChartViewport,
  maxVolume: number,
): ChartScales {
  const startIndex = viewport.startIndex;
  const visibleCount = Math.max(viewport.visibleCount, 1);
  const slot = candleSlotWidth(layout.plot.width, visibleCount);
  const bodyWidth = clamp(
    slot - CHART_LAYOUT.defaultCandleGap,
    CHART_LAYOUT.minCandleWidth,
    CHART_LAYOUT.maxCandleWidth,
  );

  const visibleSlice = candles.slice(
    Math.max(Math.floor(startIndex), 0),
    Math.min(Math.ceil(startIndex + visibleCount), candles.length),
  );
  const auto = priceExtent(visibleSlice.length > 0 ? visibleSlice : candles);
  const pad = (auto.max - auto.min) * 0.05;
  const priceMin = viewport.priceMin ?? auto.min - pad;
  const priceMax = viewport.priceMax ?? auto.max + pad;

  const toX = (index: number) =>
    layout.plot.x + (index - startIndex + 0.5) * slot;

  const toY = (price: number) =>
    mapRange(price, priceMin, priceMax, layout.plot.y + layout.plot.height, layout.plot.y);

  const toVolumeY = (volume: number, peak: number) => {
    const h = layout.volume.height - CHART_LAYOUT.volumePaddingTop;
    const barH = (volume / Math.max(peak, 1)) * h;
    return layout.volume.y + layout.volume.height - barH;
  };

  const fromX = (x: number) => startIndex + (x - layout.plot.x) / slot - 0.5;

  const fromY = (y: number) =>
    mapRange(y, layout.plot.y + layout.plot.height, layout.plot.y, priceMin, priceMax);

  return {
    toX,
    toY,
    toVolumeY: (volume: number) => toVolumeY(volume, maxVolume),
    fromX,
    fromY,
    candleWidth: bodyWidth,
    slotWidth: slot,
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
