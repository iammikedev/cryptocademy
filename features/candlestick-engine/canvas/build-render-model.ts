import type { CandlestickSnapshot } from "../core/candlestick-engine";
import type { Crosshair, Viewport } from "../types/chart";
import type { ChartViewport } from "../types/viewport";
import type { Candle } from "../types/candle";
import type { IndicatorId } from "../types/indicator";
import type { ChartRenderModel } from "./chart-renderer";

export interface BuildRenderModelOptions {
  chartViewport: ChartViewport;
  crosshair: Crosshair;
  indicatorVisibility: Partial<Record<IndicatorId, boolean>>;
  showGrid: boolean;
  showVolume: boolean;
  highContrast: boolean;
  reducedMotion?: boolean;
  nowMs?: number;
}

function resolvePriceRange(
  chartViewport: ChartViewport,
  candles: Candle[],
): { minPrice: number; maxPrice: number } {
  if (chartViewport.priceMin !== null && chartViewport.priceMax !== null) {
    return { minPrice: chartViewport.priceMin, maxPrice: chartViewport.priceMax };
  }

  const sliceStart = Math.max(Math.floor(chartViewport.startIndex), 0);
  const sliceEnd = Math.min(
    Math.ceil(chartViewport.startIndex + chartViewport.visibleCount),
    candles.length,
  );
  const source = candles.slice(sliceStart, sliceEnd);
  const data = source.length > 0 ? source : candles;

  if (data.length === 0) return { minPrice: 0, maxPrice: 1 };

  let min = Infinity;
  let max = -Infinity;
  for (const c of data) {
    if (c.low < min) min = c.low;
    if (c.high > max) max = c.high;
  }
  const pad = (max - min) * 0.05 || 1;
  return { minPrice: min - pad, maxPrice: max + pad };
}

export function chartViewportToViewport(
  chartViewport: ChartViewport,
  candles: Candle[],
): Viewport {
  const { minPrice, maxPrice } = resolvePriceRange(chartViewport, candles);
  return {
    startIndex: chartViewport.startIndex,
    endIndex: chartViewport.startIndex + chartViewport.visibleCount,
    minPrice,
    maxPrice,
    candleWidth: 0,
    offsetX: 0,
    offsetY: 0,
    zoom: 1,
  };
}

export function buildRenderModel(
  snapshot: CandlestickSnapshot,
  options: BuildRenderModelOptions,
): ChartRenderModel {
  const open = snapshot.tradeMetrics.openPosition;

  return {
    candles: snapshot.candles,
    viewport: chartViewportToViewport(options.chartViewport, snapshot.candles),
    crosshair: options.crosshair,
    indicators: snapshot.indicators,
    indicatorVisibility: options.indicatorVisibility,
    drawings: snapshot.drawings,
    smcOverlays: snapshot.smcOverlays,
    tradeMarkers: open
      ? {
          entryIndex: open.entryIndex,
          entryPrice: open.entryPrice,
          side: open.side,
          stopLoss: open.stopLoss ?? undefined,
          takeProfit: open.takeProfit ?? undefined,
        }
      : null,
    showGrid: options.showGrid,
    showVolume: options.showVolume,
    highContrast: options.highContrast,
    reducedMotion: options.reducedMotion ?? false,
    nowMs: options.nowMs,
  };
}
