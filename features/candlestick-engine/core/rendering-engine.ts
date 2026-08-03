import { CHART_LAYOUT } from "../utils/constants";
import type { ChartViewport } from "../types/viewport";

export interface ChartLayout {
  width: number;
  height: number;
  paddingTop?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  paddingRight?: number;
}

export interface ChartScales {
  indexToX: (index: number) => number;
  xToIndex: (x: number) => number;
  priceToY: (price: number) => number;
  yToPrice: (y: number) => number;
  candleWidth: number;
}

export interface FrameContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
  scales: ChartScales;
}

/**
 * Thin rendering orchestrator — stores layout dims and exposes scale helpers.
 * Full canvas drawing lives in `canvas/` layers (separate agent).
 */
export class RenderingEngine {
  private width = 0;
  private height = 0;
  private dpr = 1;
  private scales: ChartScales | null = null;

  setSize(width: number, height: number, dpr = 1): void {
    this.width = width;
    this.height = height;
    this.dpr = dpr;
  }

  getSize(): { width: number; height: number; dpr: number } {
    return { width: this.width, height: this.height, dpr: this.dpr };
  }

  createScales(
    layout: ChartLayout,
    viewport: ChartViewport,
    priceMin: number,
    priceMax: number,
  ): ChartScales {
    this.scales = createScales(layout, viewport, priceMin, priceMax);
    return this.scales;
  }

  getScales(): ChartScales | null {
    return this.scales;
  }

  beginFrame(ctx: CanvasRenderingContext2D): FrameContext | null {
    if (!this.scales) return null;

    const { width, height, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    return {
      ctx,
      width,
      height,
      dpr,
      scales: this.scales,
    };
  }
}

export function createScales(
  layout: ChartLayout,
  viewport: ChartViewport,
  priceMin: number,
  priceMax: number,
): ChartScales {
  const paddingTop = layout.paddingTop ?? CHART_LAYOUT.paddingTop;
  const paddingBottom = layout.paddingBottom ?? CHART_LAYOUT.paddingBottom;
  const paddingLeft = layout.paddingLeft ?? CHART_LAYOUT.paddingLeft;
  const paddingRight = layout.paddingRight ?? CHART_LAYOUT.paddingRight;

  const chartWidth = Math.max(layout.width - paddingLeft - paddingRight, 1);
  const chartHeight = Math.max(layout.height - paddingTop - paddingBottom, 1);
  const gap = CHART_LAYOUT.defaultCandleGap;

  const candleWidth = clamp(
    chartWidth / viewport.visibleCount - gap,
    CHART_LAYOUT.minCandleWidth,
    CHART_LAYOUT.maxCandleWidth,
  );

  const priceRange = Math.max(priceMax - priceMin, Number.EPSILON);

  const indexToX = (index: number): number => {
    const offset = index - viewport.startIndex;
    return paddingLeft + offset * (candleWidth + gap) + candleWidth / 2;
  };

  const xToIndex = (x: number): number => {
    const relative = x - paddingLeft - candleWidth / 2;
    return viewport.startIndex + relative / (candleWidth + gap);
  };

  const priceToY = (price: number): number => {
    const ratio = (priceMax - price) / priceRange;
    return paddingTop + ratio * chartHeight;
  };

  const yToPrice = (y: number): number => {
    const ratio = (y - paddingTop) / chartHeight;
    return priceMax - ratio * priceRange;
  };

  return { indexToX, xToIndex, priceToY, yToPrice, candleWidth };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
