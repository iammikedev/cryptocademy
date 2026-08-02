import { create } from "zustand";

import type { Scenario, ScenarioProgress } from "../types/scenario";

interface ScenarioStoreState {
  scenarios: Scenario[];
  activeId: string | null;
  progress: ScenarioProgress | null;
  activeCheckpointId: string | null;
  setScenarios: (scenarios: Scenario[]) => void;
  setActiveId: (id: string | null) => void;
  setProgress: (progress: ScenarioProgress | null) => void;
  setActiveCheckpointId: (id: string | null) => void;
  getActive: () => Scenario | null;
  reset: () => void;
}

export const useScenarioStore = create<ScenarioStoreState>((set, get) => ({
  scenarios: [],
  activeId: null,
  progress: null,
  activeCheckpointId: null,
  setScenarios: (scenarios) => set({ scenarios }),
  setActiveId: (activeId) => set({ activeId }),
  setProgress: (progress) => set({ progress }),
  setActiveCheckpointId: (activeCheckpointId) => set({ activeCheckpointId }),
  getActive: () => {
    const { scenarios, activeId } = get();
    if (!activeId) return null;
    return scenarios.find((s) => s.meta.id === activeId) ?? null;
  },
  reset: () =>
    set({
      scenarios: [],
      activeId: null,
      progress: null,
      activeCheckpointId: null,
    }),
}));
