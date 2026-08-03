import { create } from "zustand";

import { CHART_LAYOUT, DEFAULT_VISIBLE_CANDLE_COUNT, WHEEL_ZOOM_FACTOR } from "../utils/constants";
import type { ChartViewport } from "../types/viewport";

interface ViewportStoreState {
  viewport: ChartViewport;
  highContrast: boolean;
  setViewport: (viewport: Partial<ChartViewport>) => void;
  zoomAt: (deltaY: number, anchorIndex: number) => void;
  panBy: (dx: number, candleWidth: number) => void;
  fitToScreen: (candleCount: number, viewportWidth: number) => void;
  reset: (candleCount?: number) => void;
  setHighContrast: (enabled: boolean) => void;
  toggleHighContrast: () => void;
}

const DEFAULT_VIEWPORT: ChartViewport = {
  startIndex: 0,
  visibleCount: DEFAULT_VISIBLE_CANDLE_COUNT,
  priceMin: null,
  priceMax: null,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export const useViewportStore = create<ViewportStoreState>((set, get) => ({
  viewport: DEFAULT_VIEWPORT,
  highContrast: false,
  setViewport: (partial) =>
    set({ viewport: { ...get().viewport, ...partial } }),
  zoomAt: (deltaY, anchorIndex) => {
    const viewport = get().viewport;
    const direction = deltaY > 0 ? 1 : -1;
    const factor = 1 + direction * WHEEL_ZOOM_FACTOR;
    const nextCount = Math.round(viewport.visibleCount * factor);
    const clampedCount = clamp(nextCount, 5, DEFAULT_VISIBLE_CANDLE_COUNT * 4);
    const anchorRatio = anchorIndex - viewport.startIndex;
    const anchorOffset = anchorRatio / viewport.visibleCount;
    const nextStart = anchorIndex - anchorOffset * clampedCount;
    set({
      viewport: {
        ...viewport,
        startIndex: Math.max(0, nextStart),
        visibleCount: clampedCount,
      },
    });
  },
  panBy: (dx, candleWidth) => {
    if (candleWidth <= 0) return;
    const viewport = get().viewport;
    const indexDelta = dx / candleWidth;
    set({
      viewport: {
        ...viewport,
        startIndex: Math.max(0, viewport.startIndex - indexDelta),
      },
    });
  },
  fitToScreen: (candleCount, viewportWidth) => {
    const padding = CHART_LAYOUT.paddingLeft + CHART_LAYOUT.paddingRight;
    const available = Math.max(viewportWidth - padding, 1);
    const gap = CHART_LAYOUT.defaultCandleGap;
    const estimatedWidth = (available - gap) / candleCount - gap;
    const candleWidth = clamp(
      estimatedWidth,
      CHART_LAYOUT.minCandleWidth,
      CHART_LAYOUT.maxCandleWidth,
    );
    const visibleCount = Math.max(Math.floor(available / (candleWidth + gap)), 1);
    set({
      viewport: {
        startIndex: Math.max(candleCount - visibleCount, 0),
        visibleCount,
        priceMin: null,
        priceMax: null,
      },
    });
  },
  reset: (candleCount) => {
    const visibleCount = Math.min(
      DEFAULT_VISIBLE_CANDLE_COUNT,
      candleCount ?? DEFAULT_VISIBLE_CANDLE_COUNT,
    );
    const startIndex = candleCount ? Math.max(candleCount - visibleCount, 0) : 0;
    set({
      viewport: {
        startIndex,
        visibleCount,
        priceMin: null,
        priceMax: null,
      },
    });
  },
  setHighContrast: (highContrast) => set({ highContrast }),
  toggleHighContrast: () => set((s) => ({ highContrast: !s.highContrast })),
}));
