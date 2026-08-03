import { create } from "zustand";

import { DEFAULT_SMC_TOGGLES } from "../overlays";
import type { SmcToggleId } from "../types/smc";

interface ChartUiStoreState {
  showGrid: boolean;
  showVolume: boolean;
  showSmc: Record<SmcToggleId, boolean>;
  sidebarOpen: boolean;
  toggleGrid: () => void;
  toggleVolume: () => void;
  setSmcVisible: (id: SmcToggleId, visible: boolean) => void;
  toggleSmc: (id: SmcToggleId) => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  reset: () => void;
}

const DEFAULT_SMC: Record<SmcToggleId, boolean> = { ...DEFAULT_SMC_TOGGLES };

export const useChartUiStore = create<ChartUiStoreState>((set, get) => ({
  showGrid: true,
  showVolume: true,
  showSmc: { ...DEFAULT_SMC },
  sidebarOpen: true,
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleVolume: () => set((s) => ({ showVolume: !s.showVolume })),
  setSmcVisible: (id, visible) =>
    set({ showSmc: { ...get().showSmc, [id]: visible } }),
  toggleSmc: (id) =>
    set({ showSmc: { ...get().showSmc, [id]: !get().showSmc[id] } }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  reset: () =>
    set({
      showGrid: true,
      showVolume: true,
      showSmc: { ...DEFAULT_SMC },
      sidebarOpen: true,
    }),
}));
