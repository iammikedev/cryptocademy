import { create } from "zustand";

import type { AnimatedAnnotation } from "../types/annotation";

interface AnnotationStoreState {
  annotations: AnimatedAnnotation[];
  selectedId: string | null;
  setAnnotations: (annotations: AnimatedAnnotation[]) => void;
  select: (id: string | null) => void;
  reset: () => void;
}

export const useAnnotationStore = create<AnnotationStoreState>((set) => ({
  annotations: [],
  selectedId: null,
  setAnnotations: (annotations) => set({ annotations }),
  select: (selectedId) => set({ selectedId }),
  reset: () => set({ annotations: [], selectedId: null }),
}));
