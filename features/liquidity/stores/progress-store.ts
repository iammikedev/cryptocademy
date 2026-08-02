"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { LIQUIDITY_CHAPTERS } from "../constants/chapters";
import type { ChapterId, LiquidityProgressState } from "../types";

interface LiquidityProgressActions {
  setCurrentChapter: (chapterId: ChapterId) => void;
  completeChapter: (chapterId: ChapterId) => void;
  setQuizResult: (score: number, passed: boolean, xp: number) => void;
  setPracticeScore: (chapterId: string, score: number) => void;
  touchVisit: () => void;
  resetModule: () => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

export type LiquidityProgressStore = LiquidityProgressState & LiquidityProgressActions;

const FIRST_CHAPTER_ID: ChapterId = LIQUIDITY_CHAPTERS[0]?.id ?? "overview";

const initialState: LiquidityProgressState = {
  currentChapterId: FIRST_CHAPTER_ID,
  completedChapterIds: [],
  quizScore: null,
  quizPassed: false,
  quizXp: 0,
  practiceScores: {},
  lastVisitIso: null,
};

export const useLiquidityProgressStore = create<LiquidityProgressStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setCurrentChapter: (chapterId) =>
        set({
          currentChapterId: chapterId,
          lastVisitIso: new Date().toISOString(),
        }),
      completeChapter: (chapterId) => {
        const { completedChapterIds } = get();
        if (completedChapterIds.includes(chapterId)) {
          set({ currentChapterId: chapterId, lastVisitIso: new Date().toISOString() });
          return;
        }
        set({
          completedChapterIds: [...completedChapterIds, chapterId],
          currentChapterId: chapterId,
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
      setPracticeScore: (chapterId, score) =>
        set({
          practiceScores: { ...get().practiceScores, [chapterId]: score },
          lastVisitIso: new Date().toISOString(),
        }),
      touchVisit: () => set({ lastVisitIso: new Date().toISOString() }),
      resetModule: () => set({ ...initialState, hasHydrated: true }),
    }),
    {
      name: "liquidity-academy-progress",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentChapterId: state.currentChapterId,
        completedChapterIds: state.completedChapterIds,
        quizScore: state.quizScore,
        quizPassed: state.quizPassed,
        quizXp: state.quizXp,
        practiceScores: state.practiceScores,
        lastVisitIso: state.lastVisitIso,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
