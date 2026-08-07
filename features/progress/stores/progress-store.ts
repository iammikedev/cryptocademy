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
import type { DailyCheckInEntry } from "@/features/progress/types/check-in";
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
  gamificationOnboardingComplete: boolean;
  reducedMotion: boolean;
  dailyGoalDone: boolean;
  quizzesCorrect: number;
  unlockedBadgeIds: string[];
  hasHydrated: boolean;
  dailyGoalTarget: number;
  lessonsCompletedToday: number;
  weeklyGoalTarget: number;
  weeklyCompletions: number;
  weekStartDate: string | null;
  achievementState: Record<string, AchievementRuntimeState>;
  counters: ProgressionCounters;
  streaks: StreakState;
  dailyMissions: MissionRuntime[];
  weeklyMissions: MissionRuntime[];
  monthlyMissions: MissionRuntime[];
  favoriteModule: string | null;
  awardedBonuses: string[];
  /** ISO date → activity intensity (heatmap). */
  activityLog: Record<string, number>;
  checkIns: Record<string, DailyCheckInEntry>;
}

interface ProgressActions {
  completeLesson: (lessonId: string) => void;
  addXp: (amount: number) => void;
  recordQuizCorrect: () => void;
  unlockBadge: (id: BadgeId | string) => void;
  setPath: (path: ExperiencePath) => void;
  completeOnboarding: () => void;
  completeGamificationOnboarding: () => void;
  resetProgress: () => void;
  setReducedMotion: (value: boolean) => void;
  bumpStreak: () => void;
  setHasHydrated: (value: boolean) => void;
  setDailyGoalTarget: (value: number) => void;
  setWeeklyGoalTarget: (value: number) => void;
  dispatch: <E extends ProgressionEventName>(event: E, payload: ProgressionEventMap[E]) => void;
  claimMission: (missionId: string) => void;
  refreshMissions: () => void;
  recordDailyLogin: () => void;
  setFavoriteModule: (module: string | null) => void;
  submitCheckIn: (period: "morning" | "evening", text: string) => void;
  recordActivity: (weight?: number) => void;
}

export type ProgressStore = ProgressState & ProgressActions;

const initialState: ProgressState = {
  completedLessonIds: [],
  xp: 0,
  streakDays: 0,
  lastActiveDate: null,
  experiencePath: null,
  onboardingComplete: false,
  gamificationOnboardingComplete: false,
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
  monthlyMissions: [],
  favoriteModule: null,
  awardedBonuses: [],
  activityLog: {},
  checkIns: {},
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
    useNotificationStore.getState().pushNotification({
      kind: "lesson-unlocked",
      title: "New content unlocked",
      description: latest.unlocks.lessons.join(", ") || latest.reward,
    });
  }
  return toXp;
}

const STREAK_LAST_KEY: Record<StreakKind, keyof StreakState> = {
  login: "lastLoginDate",
  lesson: "lastLessonDate",
  quiz: "lastQuizDate",
  journal: "lastJournalDate",
  trading: "lastTradingDate",
  practice: "lastPracticeDate",
  replay: "lastReplayDate",
  weekly: "lastWeeklyDate",
};

const STREAK_LONGEST_KEY: Partial<Record<StreakKind, keyof StreakState>> = {
  login: "longestLogin",
  lesson: "longestLesson",
  practice: "longestPractice",
  journal: "longestJournal",
  replay: "longestReplay",
};

function bumpTypedStreak(streaks: StreakState, kind: StreakKind, today: string): StreakState {
  const lastKey = STREAK_LAST_KEY[kind];
  const last = streaks[lastKey] as string | null;
  if (last === today) return streaks;

  const nextCount = last && isYesterday(last, today) ? (streaks[kind] as number) + 1 : 1;
  const next: StreakState = {
    ...streaks,
    [kind]: nextCount,
    [lastKey]: today,
  };

  const longestKey = STREAK_LONGEST_KEY[kind];
  if (longestKey) {
    const prevLongest = Number(streaks[longestKey]);
    return {
      ...next,
      [longestKey]: Math.max(prevLongest, nextCount),
    } as StreakState;
  }

  return next;
}

function bumpActivity(log: Record<string, number>, today: string, weight = 1): Record<string, number> {
  return { ...log, [today]: (log[today] ?? 0) + weight };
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
      completeGamificationOnboarding: () => set({ gamificationOnboardingComplete: true }),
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
          activityLog,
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
          activityLog: bumpActivity(activityLog, today, 2),
        });

        get().dispatch("STREAK_MILESTONE", { days: Math.max(nextStreak, nextStreaks.login), kind: "login" });
      },

      setHasHydrated: (value) => set({ hasHydrated: value }),
      setDailyGoalTarget: (value) => set({ dailyGoalTarget: Math.max(1, Math.round(value)) }),
      setWeeklyGoalTarget: (value) => set({ weeklyGoalTarget: Math.max(1, Math.round(value)) }),

      refreshMissions: () => {
        const today = todayIso();
        const { daily, weekly, monthly } = ensureMissionWindows(
          get().dailyMissions,
          get().weeklyMissions,
          get().monthlyMissions,
          today,
        );
        const previousMonthlyIds = new Set(get().monthlyMissions.map((m) => m.id));
        const isNewMonthly = monthly.some((m) => !previousMonthlyIds.has(m.id));
        set({ dailyMissions: daily, weeklyMissions: weekly, monthlyMissions: monthly });
        if (isNewMonthly && monthly.length > 0) {
          useNotificationStore.getState().pushNotification({
            kind: "challenge-ready",
            title: "Monthly challenge ready",
            description: monthly[0]?.title ?? "New monthly objectives available",
          });
        }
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
          activityLog: bumpActivity(get().activityLog, today, 1),
        });
        if (streaks.login > 0) {
          get().dispatch("STREAK_MILESTONE", { days: streaks.login, kind: "login" });
        }
        get().refreshMissions();
      },

      setFavoriteModule: (module) => set({ favoriteModule: module }),

      recordActivity: (weight = 1) => {
        const today = todayIso();
        set((state) => ({ activityLog: bumpActivity(state.activityLog, today, weight) }));
      },

      submitCheckIn: (period, text) => {
        const trimmed = text.trim();
        if (!trimmed) return;
        const today = todayIso();
        const existing = get().checkIns[today] ?? {
          date: today,
          morningFocus: null,
          eveningReflection: null,
          morningXpAwarded: false,
          eveningXpAwarded: false,
        };

        if (period === "morning" && existing.morningXpAwarded) return;
        if (period === "evening" && existing.eveningXpAwarded) return;

        const next: DailyCheckInEntry = {
          ...existing,
          morningFocus: period === "morning" ? trimmed : existing.morningFocus,
          eveningReflection: period === "evening" ? trimmed : existing.eveningReflection,
          morningXpAwarded: period === "morning" ? true : existing.morningXpAwarded,
          eveningXpAwarded: period === "evening" ? true : existing.eveningXpAwarded,
        };

        set((state) => ({
          checkIns: { ...state.checkIns, [today]: next },
          activityLog: bumpActivity(state.activityLog, today, 1),
        }));

        get().dispatch("DAILY_CHECK_IN", {
          period,
          focus: period === "morning" ? trimmed : undefined,
          reflection: period === "evening" ? trimmed : undefined,
        });

        useNotificationStore.getState().pushNotification({
          kind: "check-in",
          title: period === "morning" ? "Morning focus set" : "Evening reflection saved",
          description: "Process logged. XP awarded for showing up.",
        });
      },

      claimMission: (missionId) => {
        const state = get();
        const target =
          state.dailyMissions.find((mission) => mission.id === missionId) ??
          state.weeklyMissions.find((mission) => mission.id === missionId) ??
          state.monthlyMissions.find((mission) => mission.id === missionId);

        if (!target || !target.completed || target.claimed) return;

        const claimIn = (missions: MissionRuntime[]) =>
          missions.map((mission) =>
            mission.id === missionId ? { ...mission, claimed: true } : mission,
          );

        const xp = target.xpReward;
        set({
          dailyMissions: claimIn(state.dailyMissions),
          weeklyMissions: claimIn(state.weeklyMissions),
          monthlyMissions: claimIn(state.monthlyMissions),
          xp: applyXpGain(state.xp, xp),
        });
        notifyXp(xp, "Challenge complete", target.title);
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
          bonusXp += XP_REWARDS.FIRST_TRADE_PROCESS;
          awardedBonuses = [...awardedBonuses, "first-trade-xp"];
        }

        const missionDaily = advanceMissions(state.dailyMissions, full);
        const missionWeekly = advanceMissions(state.weeklyMissions, full);
        const missionMonthly = advanceMissions(state.monthlyMissions, full);
        const newlyCompleted = [
          ...missionDaily.newlyCompleted,
          ...missionWeekly.newlyCompleted,
          ...missionMonthly.newlyCompleted,
        ];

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
        const today = todayIso();

        let nextStreaks = state.streaks;
        if (event === "JOURNAL_CREATED" || event === "JOURNAL_REVIEWED") {
          nextStreaks = bumpTypedStreak(nextStreaks, "journal", today);
        }
        if (event === "QUIZ_PASSED") nextStreaks = bumpTypedStreak(nextStreaks, "quiz", today);
        if (event === "LESSON_COMPLETED") nextStreaks = bumpTypedStreak(nextStreaks, "lesson", today);
        if (event === "TRADE_OPENED" || event === "TRADE_CORRECT" || event === "SIMULATION_FINISHED") {
          nextStreaks = bumpTypedStreak(nextStreaks, "trading", today);
          nextStreaks = bumpTypedStreak(nextStreaks, "practice", today);
        }
        if (event === "REPLAY_FINISHED" || event === "REPLAY_PERFECT") {
          nextStreaks = bumpTypedStreak(nextStreaks, "replay", today);
          nextStreaks = bumpTypedStreak(nextStreaks, "practice", today);
        }
        if (event === "WEEKLY_REVIEW_COMPLETED") {
          nextStreaks = bumpTypedStreak(nextStreaks, "weekly", today);
        }

        set({
          counters: result.counters,
          achievementState: result.achievementState,
          unlockedBadgeIds: nextUnlocked,
          dailyMissions: missionDaily.missions,
          weeklyMissions: missionWeekly.missions,
          monthlyMissions: missionMonthly.missions,
          awardedBonuses,
          streaks: nextStreaks,
          activityLog: bumpActivity(state.activityLog, today, 1),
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
          monthlyMissions: stored.monthlyMissions ?? [],
          awardedBonuses: stored.awardedBonuses ?? [],
          unlockedBadgeIds: stored.unlockedBadgeIds ?? [],
          activityLog: stored.activityLog ?? {},
          checkIns: stored.checkIns ?? {},
          gamificationOnboardingComplete: stored.gamificationOnboardingComplete ?? false,
        };
      },
    },
  ),
);

export function subscribeProgressionBus(
  handler: Parameters<typeof progressionBus.onAny>[0],
): () => void {
  return progressionBus.onAny(handler);
}
