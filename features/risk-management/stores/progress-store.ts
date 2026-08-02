"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { RiskProgressState, RiskSectionId } from "@/types/risk";

interface RiskProgressActions {
  completeSection: (sectionId: RiskSectionId) => void;
  setQuizResult: (score: number, passed: boolean) => void;
  toggleChecklistItem: (id: string) => void;
  setChecklist: (ids: string[]) => void;
  touchVisit: () => void;
  resetModule: () => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

export type RiskProgressStore = RiskProgressState & RiskProgressActions;

const initialState: RiskProgressState = {
  completedSectionIds: [],
  quizScore: null,
  quizPassed: false,
  checklistCompleted: [],
  lastVisitIso: null,
};

export const useRiskProgressStore = create<RiskProgressStore>()(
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
      setQuizResult: (score, passed) =>
        set({
          quizScore: score,
          quizPassed: passed,
          lastVisitIso: new Date().toISOString(),
        }),
      toggleChecklistItem: (id) => {
        const current = get().checklistCompleted;
        const next = current.includes(id)
          ? current.filter((item) => item !== id)
          : [...current, id];
        set({ checklistCompleted: next, lastVisitIso: new Date().toISOString() });
      },
      setChecklist: (ids) => set({ checklistCompleted: ids }),
      touchVisit: () => set({ lastVisitIso: new Date().toISOString() }),
      resetModule: () => set({ ...initialState, hasHydrated: true }),
    }),
    {
      name: "risk-management-academy-progress",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        completedSectionIds: state.completedSectionIds,
        quizScore: state.quizScore,
        quizPassed: state.quizPassed,
        checklistCompleted: state.checklistCompleted,
        lastVisitIso: state.lastVisitIso,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
