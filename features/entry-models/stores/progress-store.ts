"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { EntryModelsProgressState, SectionId } from "../types";

interface EntryModelsProgressActions {
  completeSection: (sectionId: SectionId) => void;
  setQuizResult: (score: number, passed: boolean, xp: number) => void;
  markSimulatorCompleted: (won: boolean) => void;
  touchVisit: () => void;
  resetModule: () => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

export type EntryModelsProgressStore = EntryModelsProgressState & EntryModelsProgressActions;

const initialState: EntryModelsProgressState = {
  completedSectionIds: [],
  quizScore: null,
  quizPassed: false,
  quizXp: 0,
  simulatorCompleted: false,
  simulatorWins: 0,
  simulatorAttempts: 0,
  lastVisitIso: null,
};

export const useEntryModelsProgressStore = create<EntryModelsProgressStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      completeSection: (sectionId) => {
        const { completedSectionIds } = get();
        if (completedSectionIds.includes(sectionId)) {
          set({ lastVisitIso: new Date().toISOString() });
          return;
        }
        set({
          completedSectionIds: [...completedSectionIds, sectionId],
          lastVisitIso: new Date().toISOString(),
        });
      },
      setQuizResult: (score, passed, xp) =>
        set({
          quizScore: score,
          quizPassed: passed,
          quizXp: xp,
          lastVisitIso: new Date().toISOString(),
        }),
      markSimulatorCompleted: (won) =>
        set({
          simulatorCompleted: true,
          simulatorAttempts: get().simulatorAttempts + 1,
          simulatorWins: get().simulatorWins + (won ? 1 : 0),
          lastVisitIso: new Date().toISOString(),
        }),
      touchVisit: () => set({ lastVisitIso: new Date().toISOString() }),
      resetModule: () => set({ ...initialState, hasHydrated: true }),
    }),
    {
      name: "entry-models-academy-progress",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        completedSectionIds: state.completedSectionIds,
        quizScore: state.quizScore,
        quizPassed: state.quizPassed,
        quizXp: state.quizXp,
        simulatorCompleted: state.simulatorCompleted,
        simulatorWins: state.simulatorWins,
        simulatorAttempts: state.simulatorAttempts,
        lastVisitIso: state.lastVisitIso,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
