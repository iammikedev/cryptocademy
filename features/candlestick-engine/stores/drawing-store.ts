import { create } from "zustand";

import type { DrawingObject, DrawingPoint, DrawingTool } from "../types/drawing";

interface DraftState {
  tool: DrawingTool;
  points: DrawingPoint[];
}

interface DrawingStoreState {
  tool: DrawingTool;
  drawings: DrawingObject[];
  selectedId: string | null;
  draft: DraftState | null;
  setTool: (tool: DrawingTool) => void;
  setDrawings: (drawings: DrawingObject[]) => void;
  select: (id: string | null) => void;
  setDraft: (draft: DraftState | null) => void;
  clear: () => void;
  reset: () => void;
}

const INITIAL_TOOL: DrawingTool = "select";

export const useDrawingStore = create<DrawingStoreState>((set) => ({
  tool: INITIAL_TOOL,
  drawings: [],
  selectedId: null,
  draft: null,
  setTool: (tool) => set({ tool }),
  setDrawings: (drawings) => set({ drawings }),
  select: (selectedId) => set({ selectedId }),
  setDraft: (draft) => set({ draft }),
  clear: () => set({ drawings: [], selectedId: null, draft: null }),
  reset: () =>
    set({
      tool: INITIAL_TOOL,
      drawings: [],
      selectedId: null,
      draft: null,
    }),
}));
