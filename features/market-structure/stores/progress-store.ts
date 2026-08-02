"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { MODULE_01_LESSONS } from "../data/lessons";
import type { ModuleProgressState } from "../types/lesson";

interface ModuleProgressActions {
  setCurrentLesson: (lessonId: string) => void;
  completeLesson: (lessonId: string) => void;
  setQuizResult: (score: number, passed: boolean) => void;
  setPracticeScore: (lessonId: string, score: number) => void;
  setChallengeAccuracy: (accuracy: number) => void;
  touchVisit: () => void;
  resetModule: () => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

export type ModuleProgressStore = ModuleProgressState & ModuleProgressActions;

const FIRST_LESSON_ID = MODULE_01_LESSONS[0]?.id ?? "ms-00-intro";

const initialState: ModuleProgressState = {
  currentLessonId: FIRST_LESSON_ID,
  completedLessonIds: [],
  quizScore: null,
  quizPassed: false,
  practiceScores: {},
  challengeBestAccuracy: null,
  lastVisitIso: null,
};

export const useModuleProgressStore = create<ModuleProgressStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setCurrentLesson: (lessonId) =>
        set({
          currentLessonId: lessonId,
          lastVisitIso: new Date().toISOString(),
        }),
      completeLesson: (lessonId) => {
        const { completedLessonIds } = get();
        if (completedLessonIds.includes(lessonId)) {
          set({ currentLessonId: lessonId, lastVisitIso: new Date().toISOString() });
          return;
        }
        set({
          completedLessonIds: [...completedLessonIds, lessonId],
          currentLessonId: lessonId,
          lastVisitIso: new Date().toISOString(),
        });
      },
      setQuizResult: (score, passed) =>
        set({
          quizScore: score,
          quizPassed: passed,
          lastVisitIso: new Date().toISOString(),
        }),
      setPracticeScore: (lessonId, score) =>
        set({
          practiceScores: { ...get().practiceScores, [lessonId]: score },
          lastVisitIso: new Date().toISOString(),
        }),
      setChallengeAccuracy: (accuracy) => {
        const best = get().challengeBestAccuracy;
        set({
          challengeBestAccuracy: best === null ? accuracy : Math.max(best, accuracy),
          lastVisitIso: new Date().toISOString(),
        });
      },
      touchVisit: () => set({ lastVisitIso: new Date().toISOString() }),
      resetModule: () => set({ ...initialState, hasHydrated: true }),
    }),
    {
      name: "ms-module-01-progress",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentLessonId: state.currentLessonId,
        completedLessonIds: state.completedLessonIds,
        quizScore: state.quizScore,
        quizPassed: state.quizPassed,
        practiceScores: state.practiceScores,
        challengeBestAccuracy: state.challengeBestAccuracy,
        lastVisitIso: state.lastVisitIso,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
