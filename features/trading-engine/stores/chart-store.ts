import { create } from "zustand";

import type { ChartViewport, CrosshairState } from "../types/playback";

interface ChartStoreState {
  viewport: ChartViewport;
  crosshair: CrosshairState;
  showGrid: boolean;
  showVolume: boolean;
  showEma20: boolean;
  showEma50: boolean;
  showEma200: boolean;
  showAnnotations: boolean;
  setViewport: (viewport: Partial<ChartViewport>) => void;
  setCrosshair: (crosshair: Partial<CrosshairState>) => void;
  toggleGrid: () => void;
  toggleVolume: () => void;
  toggleEma: (period: 20 | 50 | 200) => void;
  toggleAnnotations: () => void;
  fitToData: (candleCount: number) => void;
  reset: () => void;
}

const DEFAULT_VIEWPORT: ChartViewport = {
  startIndex: 0,
  visibleCount: 60,
  priceMin: null,
  priceMax: null,
};

const DEFAULT_CROSSHAIR: CrosshairState = {
  visible: false,
  index: null,
  price: null,
  x: 0,
  y: 0,
};

export const useEngineChartStore = create<ChartStoreState>((set, get) => ({
  viewport: DEFAULT_VIEWPORT,
  crosshair: DEFAULT_CROSSHAIR,
  showGrid: true,
  showVolume: true,
  showEma20: true,
  showEma50: true,
  showEma200: false,
  showAnnotations: true,
  setViewport: (viewport) => set({ viewport: { ...get().viewport, ...viewport } }),
  setCrosshair: (crosshair) => set({ crosshair: { ...get().crosshair, ...crosshair } }),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleVolume: () => set((s) => ({ showVolume: !s.showVolume })),
  toggleEma: (period) =>
    set((s) => {
      if (period === 20) return { showEma20: !s.showEma20 };
      if (period === 50) return { showEma50: !s.showEma50 };
      return { showEma200: !s.showEma200 };
    }),
  toggleAnnotations: () => set((s) => ({ showAnnotations: !s.showAnnotations })),
  fitToData: (candleCount) => {
    const visibleCount = Math.min(Math.max(candleCount, 20), 80);
    const startIndex = Math.max(candleCount - visibleCount, 0);
    set({
      viewport: {
        startIndex,
        visibleCount,
        priceMin: null,
        priceMax: null,
      },
    });
  },
  reset: () =>
    set({
      viewport: DEFAULT_VIEWPORT,
      crosshair: DEFAULT_CROSSHAIR,
      showGrid: true,
      showVolume: true,
      showEma20: true,
      showEma50: true,
      showEma200: false,
      showAnnotations: true,
    }),
}));
