import { create } from "zustand";

import type { LessonAction, LessonScript } from "../types/lesson";

interface LessonStoreState {
  script: LessonScript | null;
  actionIndex: number;
  explanation: { title: string; body: string } | null;
  pausedForLesson: boolean;
  setScript: (script: LessonScript | null) => void;
  setActionIndex: (index: number) => void;
  nextAction: () => void;
  showExplanation: (title: string, body: string) => void;
  clearExplanation: () => void;
  setPausedForLesson: (paused: boolean) => void;
  getCurrentAction: () => LessonAction | null;
  reset: () => void;
}

export const useLessonStore = create<LessonStoreState>((set, get) => ({
  script: null,
  actionIndex: 0,
  explanation: null,
  pausedForLesson: false,
  setScript: (script) => set({ script, actionIndex: 0, explanation: null, pausedForLesson: false }),
  setActionIndex: (actionIndex) => set({ actionIndex }),
  nextAction: () => {
    const { script, actionIndex } = get();
    if (!script) return;
    const next = Math.min(actionIndex + 1, script.actions.length);
    set({ actionIndex: next });
  },
  showExplanation: (title, body) => set({ explanation: { title, body }, pausedForLesson: true }),
  clearExplanation: () => set({ explanation: null, pausedForLesson: false }),
  setPausedForLesson: (pausedForLesson) => set({ pausedForLesson }),
  getCurrentAction: () => {
    const { script, actionIndex } = get();
    if (!script) return null;
    return script.actions[actionIndex] ?? null;
  },
  reset: () =>
    set({
      script: null,
      actionIndex: 0,
      explanation: null,
      pausedForLesson: false,
    }),
}));
