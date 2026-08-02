import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { BadgeId } from "@/features/progress/types/badge";
import type { ExperiencePath } from "@/features/progress/types/experience";

export const XP_LESSON_COMPLETE = 50;
export const XP_QUIZ_CORRECT = 10;

interface ProgressState {
  completedLessonIds: string[];
  xp: number;
  streakDays: number;
  lastActiveDate: string | null;
  experiencePath: ExperiencePath | null;
  onboardingComplete: boolean;
  reducedMotion: boolean;
  dailyGoalDone: boolean;
  /** Total quiz questions answered correctly — powers the "quiz starter" achievement. */
  quizzesCorrect: number;
  /** Simulator/journal achievements — see `features/progress/data/badge-definitions.ts`. */
  unlockedBadgeIds: BadgeId[];
  /** True once the persisted store has rehydrated from `localStorage` on the client. */
  hasHydrated: boolean;
  /** Target number of lessons to complete per day — powers `DailyGoalCard`. */
  dailyGoalTarget: number;
  /** Lessons completed on `lastActiveDate`; resets when the date rolls over. */
  lessonsCompletedToday: number;
  /** Target number of lessons to complete per rolling 7-day week — powers `WeeklyGoalCard`. */
  weeklyGoalTarget: number;
  /** Lessons completed since `weekStartDate`; resets once 7 days have elapsed. */
  weeklyCompletions: number;
  /** ISO date the current weekly window started counting from. */
  weekStartDate: string | null;
}

interface ProgressActions {
  completeLesson: (lessonId: string) => void;
  addXp: (amount: number) => void;
  recordQuizCorrect: () => void;
  unlockBadge: (id: BadgeId) => void;
  setPath: (path: ExperiencePath) => void;
  completeOnboarding: () => void;
  resetProgress: () => void;
  setReducedMotion: (value: boolean) => void;
  bumpStreak: () => void;
  setHasHydrated: (value: boolean) => void;
  setDailyGoalTarget: (value: number) => void;
  setWeeklyGoalTarget: (value: number) => void;
}

export type ProgressStore = ProgressState & ProgressActions;

const initialState: ProgressState = {
  completedLessonIds: [],
  xp: 0,
  streakDays: 0,
  lastActiveDate: null,
  experiencePath: null,
  onboardingComplete: false,
  reducedMotion: false,
  dailyGoalDone: false,
  quizzesCorrect: 0,
  unlockedBadgeIds: [],
  hasHydrated: false,
  dailyGoalTarget: 1,
  lessonsCompletedToday: 0,
  weeklyGoalTarget: 5,
  weeklyCompletions: 0,
  weekStartDate: null,
};

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function isYesterday(dateIso: string, today: string): boolean {
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  return dateIso === yesterday.toISOString().slice(0, 10);
}

function daysSince(dateIso: string, today: string): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((new Date(today).getTime() - new Date(dateIso).getTime()) / msPerDay);
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      completeLesson: (lessonId) =>
        set((state) => {
          if (state.completedLessonIds.includes(lessonId)) {
            return state;
          }
          return {
            completedLessonIds: [...state.completedLessonIds, lessonId],
            xp: state.xp + XP_LESSON_COMPLETE,
          };
        }),
      addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
      recordQuizCorrect: () =>
        set((state) => ({
          xp: state.xp + XP_QUIZ_CORRECT,
          quizzesCorrect: state.quizzesCorrect + 1,
        })),
      unlockBadge: (id) =>
        set((state) =>
          state.unlockedBadgeIds.includes(id)
            ? state
            : { unlockedBadgeIds: [...state.unlockedBadgeIds, id] },
        ),
      setPath: (path) => set({ experiencePath: path }),
      completeOnboarding: () => set({ onboardingComplete: true }),
      resetProgress: () => set({ ...initialState, hasHydrated: true }),
      setReducedMotion: (value) => set({ reducedMotion: value }),
      bumpStreak: () => {
        const today = todayIso();
        const { lastActiveDate, streakDays, lessonsCompletedToday, weekStartDate, weeklyCompletions } = get();

        const startNewWeek = !weekStartDate || daysSince(weekStartDate, today) >= 7;
        const nextWeekStartDate = startNewWeek ? today : weekStartDate;
        const nextWeeklyCompletions = startNewWeek ? 1 : weeklyCompletions + 1;

        if (lastActiveDate === today) {
          set({
            dailyGoalDone: true,
            lessonsCompletedToday: lessonsCompletedToday + 1,
            weekStartDate: nextWeekStartDate,
            weeklyCompletions: nextWeeklyCompletions,
          });
          return;
        }

        const nextStreak = lastActiveDate && isYesterday(lastActiveDate, today) ? streakDays + 1 : 1;
        set({
          streakDays: nextStreak,
          lastActiveDate: today,
          dailyGoalDone: true,
          lessonsCompletedToday: 1,
          weekStartDate: nextWeekStartDate,
          weeklyCompletions: nextWeeklyCompletions,
        });
      },
      setHasHydrated: (value) => set({ hasHydrated: value }),
      setDailyGoalTarget: (value) => set({ dailyGoalTarget: Math.max(1, Math.round(value)) }),
      setWeeklyGoalTarget: (value) => set({ weeklyGoalTarget: Math.max(1, Math.round(value)) }),
    }),
    {
      name: "cfa-progress",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ hasHydrated: _hasHydrated, ...rest }) => rest,
    },
  ),
);
