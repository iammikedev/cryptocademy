import {
  CHART_LAYOUT,
  DEFAULT_MOUSEMOVE_THROTTLE_MS,
  DEFAULT_VISIBLE_CANDLE_COUNT,
  WHEEL_ZOOM_FACTOR,
} from "../utils/constants";
import type { ChartViewport } from "../types/viewport";

/**
 * Pan/zoom viewport helpers for chart interaction.
 */
export class InteractionEngine {
  private viewport: ChartViewport = {
    startIndex: 0,
    visibleCount: DEFAULT_VISIBLE_CANDLE_COUNT,
    priceMin: null,
    priceMax: null,
  };

  getViewport(): ChartViewport {
    return { ...this.viewport };
  }

  setViewport(viewport: ChartViewport): void {
    this.viewport = { ...viewport };
  }

  wheelZoom(deltaY: number, anchorIndex: number, viewport: ChartViewport): ChartViewport {
    const direction = deltaY > 0 ? 1 : -1;
    const factor = 1 + direction * WHEEL_ZOOM_FACTOR;
    const nextCount = Math.round(viewport.visibleCount * factor);
    const clampedCount = clamp(nextCount, 5, DEFAULT_VISIBLE_CANDLE_COUNT * 4);

    const anchorRatio = anchorIndex - viewport.startIndex;
    const anchorOffset = anchorRatio / viewport.visibleCount;
    const nextStart = anchorIndex - anchorOffset * clampedCount;

    return {
      ...viewport,
      startIndex: Math.max(0, nextStart),
      visibleCount: clampedCount,
    };
  }

  panBy(dx: number, viewport: ChartViewport, candleWidth: number): ChartViewport {
    if (candleWidth <= 0) return viewport;

    const indexDelta = dx / candleWidth;
    return {
      ...viewport,
      startIndex: Math.max(0, viewport.startIndex - indexDelta),
    };
  }

  pinchZoom(scale: number, viewport: ChartViewport): ChartViewport {
    const safeScale = Math.max(scale, 0.1);
    const centerIndex = viewport.startIndex + viewport.visibleCount / 2;
    const nextCount = Math.round(viewport.visibleCount / safeScale);
    const clampedCount = clamp(nextCount, 5, DEFAULT_VISIBLE_CANDLE_COUNT * 4);
    const nextStart = centerIndex - clampedCount / 2;

    return {
      ...viewport,
      startIndex: Math.max(0, nextStart),
      visibleCount: clampedCount,
    };
  }

  fitToScreen(candleCount: number, viewportWidth: number): ChartViewport {
    const padding = CHART_LAYOUT.paddingLeft + CHART_LAYOUT.paddingRight;
    const available = Math.max(viewportWidth - padding, 1);
    const gap = CHART_LAYOUT.defaultCandleGap;
    const estimatedWidth = (available - gap) / candleCount - gap;
    const candleWidth = clamp(estimatedWidth, CHART_LAYOUT.minCandleWidth, CHART_LAYOUT.maxCandleWidth);
    const visibleCount = Math.max(Math.floor(available / (candleWidth + gap)), 1);

    return {
      startIndex: Math.max(candleCount - visibleCount, 0),
      visibleCount,
      priceMin: null,
      priceMax: null,
    };
  }

  resetViewport(candleCount?: number): ChartViewport {
    const visibleCount = Math.min(DEFAULT_VISIBLE_CANDLE_COUNT, candleCount ?? DEFAULT_VISIBLE_CANDLE_COUNT);
    const startIndex = candleCount ? Math.max(candleCount - visibleCount, 0) : 0;

    this.viewport = {
      startIndex,
      visibleCount,
      priceMin: null,
      priceMax: null,
    };

    return { ...this.viewport };
  }

  /** Returns a throttled version of a handler (default 16ms). */
  throttle<T extends (...args: never[]) => void>(
    handler: T,
    intervalMs = DEFAULT_MOUSEMOVE_THROTTLE_MS,
  ): (...args: Parameters<T>) => void {
    let lastCall = 0;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    return (...args: Parameters<T>) => {
      const now = Date.now();
      const remaining = intervalMs - (now - lastCall);

      if (remaining <= 0) {
        if (timeoutId !== null) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
        lastCall = now;
        handler(...args);
        return;
      }

      if (timeoutId === null) {
        timeoutId = setTimeout(() => {
          lastCall = Date.now();
          timeoutId = null;
          handler(...args);
        }, remaining);
      }
    };
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
