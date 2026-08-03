import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  createEmptyCounters,
  createEmptyStreakState,
  processProgressionEvent,
  todayIso,
} from "@/features/progress/engine/achievement-engine";
import { emitProgressionEvent, progressionBus } from "@/features/progress/engine/event-bus";
import { advanceMissions, ensureMissionWindows } from "@/features/progress/engine/mission-engine";
import { detectLevelUps } from "@/features/progress/engine/xp-engine";
import { XP_LESSON_COMPLETE, XP_QUIZ_CORRECT, XP_REWARDS } from "@/features/progress/data/xp-rewards";
import { useNotificationStore } from "@/features/progress/stores/notification-store";
import type { AchievementRuntimeState, BadgeId } from "@/features/progress/types/achievement";
import type { ExperiencePath } from "@/features/progress/types/experience";
import type { ProgressionEventMap, ProgressionEventName, StreakKind } from "@/features/progress/types/events";
import type { MissionRuntime } from "@/features/progress/types/mission";
import type { ProgressionCounters, StreakState } from "@/features/progress/types/progress";

export { XP_LESSON_COMPLETE, XP_QUIZ_CORRECT, XP_REWARDS };

interface ProgressState {
  completedLessonIds: string[];
  xp: number;
  streakDays: number;
  lastActiveDate: string | null;
  experiencePath: ExperiencePath | null;
  onboardingComplete: boolean;
  reducedMotion: boolean;
  dailyGoalDone: boolean;
  /** Total quiz questions answered correctly — legacy counter. */
  quizzesCorrect: number;
  /** Unlocked achievement ids (includes legacy badge ids). */
  unlockedBadgeIds: string[];
  hasHydrated: boolean;
  dailyGoalTarget: number;
  lessonsCompletedToday: number;
  weeklyGoalTarget: number;
  weeklyCompletions: number;
  weekStartDate: string | null;
  /** Event-driven achievement runtime progress. */
  achievementState: Record<string, AchievementRuntimeState>;
  counters: ProgressionCounters;
  streaks: StreakState;
  dailyMissions: MissionRuntime[];
  weeklyMissions: MissionRuntime[];
  favoriteModule: string | null;
  /** One-shot XP awards that should not repeat (e.g. first trade bonus). */
  awardedBonuses: string[];
}

interface ProgressActions {
  completeLesson: (lessonId: string) => void;
  addXp: (amount: number) => void;
  recordQuizCorrect: () => void;
  unlockBadge: (id: BadgeId | string) => void;
  setPath: (path: ExperiencePath) => void;
  completeOnboarding: () => void;
  resetProgress: () => void;
  setReducedMotion: (value: boolean) => void;
  bumpStreak: () => void;
  setHasHydrated: (value: boolean) => void;
  setDailyGoalTarget: (value: number) => void;
  setWeeklyGoalTarget: (value: number) => void;
  /** Primary entry — emit a typed progression event through the engine. */
  dispatch: <E extends ProgressionEventName>(event: E, payload: ProgressionEventMap[E]) => void;
  claimMission: (missionId: string) => void;
  refreshMissions: () => void;
  recordDailyLogin: () => void;
  setFavoriteModule: (module: string | null) => void;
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
  achievementState: {},
  counters: createEmptyCounters(),
  streaks: createEmptyStreakState(),
  dailyMissions: [],
  weeklyMissions: [],
  favoriteModule: null,
  awardedBonuses: [],
};

function isYesterday(dateIso: string, today: string): boolean {
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  return dateIso === yesterday.toISOString().slice(0, 10);
}

function daysSince(dateIso: string, today: string): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((new Date(today).getTime() - new Date(dateIso).getTime()) / msPerDay);
}

function notifyXp(amount: number, title: string, description: string) {
  if (amount <= 0) return;
  const store = useNotificationStore.getState();
  store.setLastXpFloat(amount);
  store.pushNotification({
    kind: "xp-gained",
    title,
    description,
    xp: amount,
  });
}

function notifyAchievement(title: string, description: string, xp: number) {
  useNotificationStore.getState().pushNotification({
    kind: "achievement-unlocked",
    title,
    description,
    xp,
  });
}

function applyXpGain(fromXp: number, gained: number): number {
  const toXp = fromXp + gained;
  const levelUps = detectLevelUps(fromXp, toXp);
  const latest = levelUps[levelUps.length - 1];
  if (latest) {
    useNotificationStore.getState().setPendingLevelUp(latest);
    useNotificationStore.getState().pushNotification({
      kind: "level-up",
      title: `Level ${latest.level} — ${latest.title}`,
      description: latest.reward,
      xp: gained,
    });
  }
  return toXp;
}

function bumpTypedStreak(
  streaks: StreakState,
  kind: StreakKind,
  today: string,
): StreakState {
  const lastKey =
    kind === "login"
      ? "lastLoginDate"
      : kind === "lesson"
        ? "lastLessonDate"
        : kind === "quiz"
          ? "lastQuizDate"
          : kind === "journal"
            ? "lastJournalDate"
            : "lastTradingDate";

  const countKey = kind;
  const last = streaks[lastKey];
  if (last === today) return streaks;

  const nextCount = last && isYesterday(last, today) ? streaks[countKey] + 1 : 1;
  const next: StreakState = {
    ...streaks,
    [countKey]: nextCount,
    [lastKey]: today,
  };

  if (kind === "login") {
    next.longestLogin = Math.max(streaks.longestLogin, nextCount);
  }

  return next;
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      completeLesson: (lessonId) => {
        const state = get();
        if (state.completedLessonIds.includes(lessonId)) return;
        set({ completedLessonIds: [...state.completedLessonIds, lessonId] });
        get().dispatch("LESSON_COMPLETED", { lessonId });
      },

      addXp: (amount) => {
        if (amount <= 0) return;
        set((state) => ({ xp: applyXpGain(state.xp, amount) }));
        notifyXp(amount, "XP gained", `+${amount} XP`);
      },

      recordQuizCorrect: () => {
        set((state) => ({
          quizzesCorrect: state.quizzesCorrect + 1,
          xp: applyXpGain(state.xp, XP_QUIZ_CORRECT),
        }));
      },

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
        const {
          lastActiveDate,
          streakDays,
          lessonsCompletedToday,
          weekStartDate,
          weeklyCompletions,
          streaks,
        } = get();

        const startNewWeek = !weekStartDate || daysSince(weekStartDate, today) >= 7;
        const nextWeekStartDate = startNewWeek ? today : weekStartDate;
        const nextWeeklyCompletions = startNewWeek ? 1 : weeklyCompletions + 1;

        let nextStreak = streakDays;
        let nextLessonsToday = lessonsCompletedToday;
        let nextLastActive = lastActiveDate;
        let nextStreaks = bumpTypedStreak(streaks, "lesson", today);
        nextStreaks = bumpTypedStreak(nextStreaks, "login", today);

        if (lastActiveDate === today) {
          nextLessonsToday = lessonsCompletedToday + 1;
        } else {
          nextStreak = lastActiveDate && isYesterday(lastActiveDate, today) ? streakDays + 1 : 1;
          nextLastActive = today;
          nextLessonsToday = 1;
        }

        set({
          streakDays: nextStreak,
          lastActiveDate: nextLastActive ?? today,
          dailyGoalDone: true,
          lessonsCompletedToday: nextLessonsToday,
          weekStartDate: nextWeekStartDate,
          weeklyCompletions: nextWeeklyCompletions,
          streaks: nextStreaks,
        });

        get().dispatch("STREAK_MILESTONE", { days: Math.max(nextStreak, nextStreaks.login), kind: "login" });
      },

      setHasHydrated: (value) => set({ hasHydrated: value }),
      setDailyGoalTarget: (value) => set({ dailyGoalTarget: Math.max(1, Math.round(value)) }),
      setWeeklyGoalTarget: (value) => set({ weeklyGoalTarget: Math.max(1, Math.round(value)) }),

      refreshMissions: () => {
        const today = todayIso();
        const { daily, weekly } = ensureMissionWindows(get().dailyMissions, get().weeklyMissions, today);
        set({ dailyMissions: daily, weeklyMissions: weekly });
      },

      recordDailyLogin: () => {
        const today = todayIso();
        const state = get();
        if (state.streaks.lastLoginDate === today) {
          get().refreshMissions();
          return;
        }

        const now = new Date();
        get().dispatch("DAILY_LOGIN", { hour: now.getHours(), dayOfWeek: now.getDay() });
        const streaks = bumpTypedStreak(get().streaks, "login", today);
        set({
          streaks,
          streakDays: Math.max(get().streakDays, streaks.login),
          lastActiveDate: get().lastActiveDate ?? today,
        });
        if (streaks.login > 0) {
          get().dispatch("STREAK_MILESTONE", { days: streaks.login, kind: "login" });
        }
        get().refreshMissions();
      },

      setFavoriteModule: (module) => set({ favoriteModule: module }),

      claimMission: (missionId) => {
        const state = get();
        const target =
          state.dailyMissions.find((mission) => mission.id === missionId) ??
          state.weeklyMissions.find((mission) => mission.id === missionId);

        if (!target || !target.completed || target.claimed) return;

        const claimIn = (missions: MissionRuntime[]) =>
          missions.map((mission) =>
            mission.id === missionId ? { ...mission, claimed: true } : mission,
          );

        const xp = target.xpReward;
        set({
          dailyMissions: claimIn(state.dailyMissions),
          weeklyMissions: claimIn(state.weeklyMissions),
          xp: applyXpGain(state.xp, xp),
        });
        notifyXp(xp, "Mission complete", target.title);
        useNotificationStore.getState().pushNotification({
          kind: "mission-complete",
          title: target.title,
          description: `Claimed +${xp} XP`,
          xp,
        });
        emitProgressionEvent("MISSION_COMPLETED", { missionId, xp });
      },

      dispatch: (event, payload) => {
        const full = emitProgressionEvent(event, payload);
        const state = get();
        const result = processProgressionEvent(full, state.counters, state.achievementState);

        let awardedBonuses = state.awardedBonuses;
        let bonusXp = 0;
        if (event === "TRADE_OPENED" && !awardedBonuses.includes("first-trade-xp")) {
          bonusXp += XP_REWARDS.FIRST_TRADE;
          awardedBonuses = [...awardedBonuses, "first-trade-xp"];
        }

        const missionDaily = advanceMissions(state.dailyMissions, full);
        const missionWeekly = advanceMissions(state.weeklyMissions, full);
        const newlyCompleted = [...missionDaily.newlyCompleted, ...missionWeekly.newlyCompleted];

        for (const mission of newlyCompleted) {
          useNotificationStore.getState().pushNotification({
            kind: "mission-complete",
            title: mission.title,
            description: "Ready to claim",
            xp: mission.xpReward,
          });
        }

        const unlockIds = result.unlocks.filter((u) => u.newlyUnlocked).map((u) => u.id);
        for (const unlock of result.unlocks) {
          if (unlock.newlyUnlocked) {
            notifyAchievement(unlock.definition.title, unlock.definition.description, unlock.xpReward);
          }
        }

        const totalXp = result.xpGained + bonusXp;
        const nextUnlocked = Array.from(new Set([...state.unlockedBadgeIds, ...unlockIds]));

        let nextStreaks = state.streaks;
        if (event === "JOURNAL_CREATED") nextStreaks = bumpTypedStreak(nextStreaks, "journal", todayIso());
        if (event === "QUIZ_PASSED") nextStreaks = bumpTypedStreak(nextStreaks, "quiz", todayIso());
        if (event === "TRADE_OPENED" || event === "TRADE_CORRECT") {
          nextStreaks = bumpTypedStreak(nextStreaks, "trading", todayIso());
        }

        set({
          counters: result.counters,
          achievementState: result.achievementState,
          unlockedBadgeIds: nextUnlocked,
          dailyMissions: missionDaily.missions,
          weeklyMissions: missionWeekly.missions,
          awardedBonuses,
          streaks: nextStreaks,
          xp: totalXp > 0 ? applyXpGain(state.xp, totalXp) : state.xp,
        });

        if (totalXp > 0) {
          notifyXp(totalXp, "XP gained", `+${totalXp} XP`);
        }
      },
    }),
    {
      name: "cfa-progress",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ hasHydrated: _hasHydrated, ...rest }) => rest,
      merge: (persisted, current) => {
        const stored = (persisted ?? {}) as Partial<ProgressState>;
        return {
          ...current,
          ...stored,
          counters: { ...createEmptyCounters(), ...stored.counters },
          streaks: { ...createEmptyStreakState(), ...stored.streaks },
          achievementState: stored.achievementState ?? {},
          dailyMissions: stored.dailyMissions ?? [],
          weeklyMissions: stored.weeklyMissions ?? [],
          awardedBonuses: stored.awardedBonuses ?? [],
          unlockedBadgeIds: stored.unlockedBadgeIds ?? [],
        };
      },
    },
  ),
);

/** Subscribe UI modules to the bus without going through React. */
export function subscribeProgressionBus(
  handler: Parameters<typeof progressionBus.onAny>[0],
): () => void {
  return progressionBus.onAny(handler);
}
