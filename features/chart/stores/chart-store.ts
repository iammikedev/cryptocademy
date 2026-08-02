import { create } from "zustand";

export type ChartTool = "cursor" | "crosshair" | "measure";

interface ChartStoreState {
  selectedTool: ChartTool;
  overlaysVisible: boolean;
  setSelectedTool: (tool: ChartTool) => void;
  toggleOverlaysVisible: () => void;
}

export const useChartStore = create<ChartStoreState>((set) => ({
  selectedTool: "cursor",
  overlaysVisible: true,
  setSelectedTool: (tool) => set({ selectedTool: tool }),
  toggleOverlaysVisible: () => set((state) => ({ overlaysVisible: !state.overlaysVisible })),
}));
