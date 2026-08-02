"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { TREND_LESSONS } from "../constants/lessons";
import type {
  ChartMode,
  EmaVisibility,
  LessonId,
  TrendProgressState,
} from "../types";

interface TrendStoreActions {
  setCurrentLesson: (lessonId: LessonId) => void;
  completeLesson: (lessonId: LessonId) => void;
  setQuizResult: (score: number, passed: boolean) => void;
  setPracticeResult: (score: number, total: number) => void;
  markCardVisited: (cardId: string) => void;
  setEmaVisibility: (patch: Partial<EmaVisibility>) => void;
  setChartMode: (mode: ChartMode) => void;
  setCurrentSection: (section: string | null) => void;
  touchVisit: () => void;
  resetModule: () => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

export type TrendStore = TrendProgressState & TrendStoreActions;

const FIRST_LESSON_ID: LessonId = TREND_LESSONS[0]?.id ?? "introduction";

const initialState: TrendProgressState = {
  currentLessonId: FIRST_LESSON_ID,
  completedLessonIds: [],
  quizScore: null,
  quizPassed: false,
  practiceScore: null,
  practiceTotal: 0,
  visitedCards: [],
  emaVisibility: { ema20: true, ema50: true, ema200: false },
  chartMode: "bullish",
  currentSection: null,
  lastVisitIso: null,
};

export const useTrendStore = create<TrendStore>()(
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
      setPracticeResult: (score, total) =>
        set({
          practiceScore: score,
          practiceTotal: total,
          lastVisitIso: new Date().toISOString(),
        }),
      markCardVisited: (cardId) => {
        const { visitedCards } = get();
        if (visitedCards.includes(cardId)) return;
        set({ visitedCards: [...visitedCards, cardId] });
      },
      setEmaVisibility: (patch) =>
        set({ emaVisibility: { ...get().emaVisibility, ...patch } }),
      setChartMode: (chartMode) => set({ chartMode }),
      setCurrentSection: (currentSection) => set({ currentSection }),
      touchVisit: () => set({ lastVisitIso: new Date().toISOString() }),
      resetModule: () => set({ ...initialState, hasHydrated: true }),
    }),
    {
      name: "trend-academy-progress",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentLessonId: state.currentLessonId,
        completedLessonIds: state.completedLessonIds,
        quizScore: state.quizScore,
        quizPassed: state.quizPassed,
        practiceScore: state.practiceScore,
        practiceTotal: state.practiceTotal,
        visitedCards: state.visitedCards,
        emaVisibility: state.emaVisibility,
        chartMode: state.chartMode,
        lastVisitIso: state.lastVisitIso,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
