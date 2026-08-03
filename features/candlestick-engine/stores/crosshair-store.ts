import { create } from "zustand";

import type { Crosshair } from "../types/chart";

interface CrosshairStoreState {
  crosshair: Crosshair;
  setCrosshair: (partial: Partial<Crosshair>) => void;
  hide: () => void;
  reset: () => void;
}

const DEFAULT_CROSSHAIR: Crosshair = {
  visible: false,
  x: 0,
  y: 0,
  candleIndex: 0,
  price: 0,
  snapToCandle: true,
};

export const useCrosshairStore = create<CrosshairStoreState>((set, get) => ({
  crosshair: DEFAULT_CROSSHAIR,
  setCrosshair: (partial) => set({ crosshair: { ...get().crosshair, ...partial } }),
  hide: () => set({ crosshair: { ...get().crosshair, visible: false } }),
  reset: () => set({ crosshair: DEFAULT_CROSSHAIR }),
}));
