import { create } from "zustand";

import { createDefaultIndicatorState } from "../types/indicator";
import type { IndicatorId } from "../types/indicator";

interface IndicatorStoreState {
  visibility: Record<IndicatorId, boolean>;
  setVisible: (id: IndicatorId, visible: boolean) => void;
  toggle: (id: IndicatorId) => void;
  reset: () => void;
}

const DEFAULT_VISIBILITY = createDefaultIndicatorState().toggles;

export const useIndicatorStore = create<IndicatorStoreState>((set, get) => ({
  visibility: { ...DEFAULT_VISIBILITY },
  setVisible: (id, visible) =>
    set({ visibility: { ...get().visibility, [id]: visible } }),
  toggle: (id) =>
    set({
      visibility: { ...get().visibility, [id]: !get().visibility[id] },
    }),
  reset: () => set({ visibility: { ...DEFAULT_VISIBILITY } }),
}));
