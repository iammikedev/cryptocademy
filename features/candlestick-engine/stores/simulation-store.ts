import { create } from "zustand";

import type { SimulationConfig, SimulationScenarioKind } from "../types/lesson";

interface SimulationStoreState {
  config: SimulationConfig | null;
  active: boolean;
  kind: SimulationScenarioKind | null;
  setConfig: (config: SimulationConfig | null) => void;
  start: (config: SimulationConfig) => void;
  stop: () => void;
  reset: () => void;
}

export const useSimulationStore = create<SimulationStoreState>((set) => ({
  config: null,
  active: false,
  kind: null,
  setConfig: (config) => set({ config, kind: config?.kind ?? null }),
  start: (config) => set({ config, active: true, kind: config.kind }),
  stop: () => set({ active: false }),
  reset: () => set({ config: null, active: false, kind: null }),
}));
