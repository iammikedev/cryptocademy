import { create } from "zustand";

interface EngineUiStoreState {
  toolbarExpanded: boolean;
  lessonOverlayVisible: boolean;
  tooltipLocked: boolean;
  focusMode: boolean;
  setToolbarExpanded: (expanded: boolean) => void;
  setLessonOverlayVisible: (visible: boolean) => void;
  setTooltipLocked: (locked: boolean) => void;
  setFocusMode: (focus: boolean) => void;
  reset: () => void;
}

export const useEngineUiStore = create<EngineUiStoreState>((set) => ({
  toolbarExpanded: true,
  lessonOverlayVisible: true,
  tooltipLocked: false,
  focusMode: false,
  setToolbarExpanded: (toolbarExpanded) => set({ toolbarExpanded }),
  setLessonOverlayVisible: (lessonOverlayVisible) => set({ lessonOverlayVisible }),
  setTooltipLocked: (tooltipLocked) => set({ tooltipLocked }),
  setFocusMode: (focusMode) => set({ focusMode }),
  reset: () =>
    set({
      toolbarExpanded: true,
      lessonOverlayVisible: true,
      tooltipLocked: false,
      focusMode: false,
    }),
}));
