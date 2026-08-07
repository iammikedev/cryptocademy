import type { AchievementCategory, AchievementDifficulty, AchievementId } from "@/features/progress/types/achievement";
import type { LevelProgress } from "@/features/progress/types/level";
import type { MissionRuntime, ProgressSnapshot } from "@/features/progress/types/mission";

export interface StreakState {
  login: number;
  lesson: number;
  quiz: number;
  journal: number;
  trading: number;
  practice: number;
  replay: number;
  weekly: number;
  longestLogin: number;
  longestLesson: number;
  longestPractice: number;
  longestJournal: number;
  longestReplay: number;
  lastLoginDate: string | null;
  lastLessonDate: string | null;
  lastQuizDate: string | null;
  lastJournalDate: string | null;
  lastTradingDate: string | null;
  lastPracticeDate: string | null;
  lastReplayDate: string | null;
  lastWeeklyDate: string | null;
}

export interface ProgressionCounters {
  lessonsCompleted: number;
  quizzesPassed: number;
  quizzesPerfect: number;
  quizFailStreak: number;
  quizScoreSum: number;
  quizScoreCount: number;
  simulationsFinished: number;
  journalEntries: number;
  journalReviews: number;
  weeklyReviews: number;
  tradesOpened: number;
  tradesCorrect: number;
  tradesSkipped: number;
  lowRiskTrades: number;
  stopLossUses: number;
  skippedStopLoss: number;
  ignoredRisk: number;
  randomEntries: number;
  overtrades: number;
  marketStructureIdentified: number;
  bosIdentified: number;
  chochIdentified: number;
  fvgIdentified: number;
  liquiditySweepsIdentified: number;
  trendsIdentified: number;
  rrCalculations: number;
  rrAboveTwo: number;
  positionSizesCorrect: number;
  replaysFinished: number;
  replaysPerfect: number;
  replayAccuracySum: number;
  psychologyModules: number;
  checklistsFollowed: number;
  revengeAvoided: number;
  overtradingAvoided: number;
  planHolds: number;
  dailyChecklists: number;
  morningCheckIns: number;
  eveningCheckIns: number;
  weekendLessonDays: number;
  nightStudySessions: number;
  learningMinutes: number;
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
  monthlyMissions: MissionRuntime[];
  favoriteModule: string | null;
  disciplineScore: number;
  averageQuizScore: number;
  replayAccuracy: number;
  learningHours: number;
}

export interface AchievementFilterState {
  query: string;
  category: AchievementCategory | "all";
  difficulty: AchievementDifficulty | "all";
  status: "all" | "locked" | "unlocked" | "in-progress" | "secret";
}

export type { AchievementId };
