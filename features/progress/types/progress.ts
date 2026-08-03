import type { AchievementCategory, AchievementDifficulty, AchievementId } from "@/features/progress/types/achievement";
import type { LevelProgress } from "@/features/progress/types/level";
import type { MissionRuntime, ProgressSnapshot } from "@/features/progress/types/mission";

export interface StreakState {
  login: number;
  lesson: number;
  quiz: number;
  journal: number;
  trading: number;
  longestLogin: number;
  lastLoginDate: string | null;
  lastLessonDate: string | null;
  lastQuizDate: string | null;
  lastJournalDate: string | null;
  lastTradingDate: string | null;
}

export interface ProgressionCounters {
  lessonsCompleted: number;
  quizzesPassed: number;
  quizzesPerfect: number;
  quizFailStreak: number;
  simulationsFinished: number;
  journalEntries: number;
  tradesOpened: number;
  tradesCorrect: number;
  tradesSkipped: number;
  lowRiskTrades: number;
  liquiditySweepsIdentified: number;
  trendsIdentified: number;
  checklistsFollowed: number;
  revengeAvoided: number;
  planHolds: number;
  dailyChecklists: number;
  weekendLessonDays: number;
  nightStudySessions: number;
  winRate: number;
  bestRiskReward: number;
  academyComplete: boolean;
}

export interface ProgressionDashboardModel {
  level: LevelProgress;
  progress: ProgressSnapshot;
  streaks: StreakState;
  achievementsUnlocked: number;
  achievementsRemaining: number;
  achievementsTotal: number;
  dailyMissions: MissionRuntime[];
  weeklyMissions: MissionRuntime[];
  favoriteModule: string | null;
}

export interface AchievementFilterState {
  query: string;
  category: AchievementCategory | "all";
  difficulty: AchievementDifficulty | "all";
  status: "all" | "locked" | "unlocked" | "in-progress" | "secret";
}

export type { AchievementId };
