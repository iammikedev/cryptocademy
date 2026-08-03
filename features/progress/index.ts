export { AchievementGallery, BadgeGrid } from "@/features/progress/components/badge-grid";
export { DailyGoalCard } from "@/features/progress/components/daily-goal-card";
export { DailyMissionsCard, WeeklyMissionsCard } from "@/features/progress/components/mission-cards";
export { LevelUpModal } from "@/features/progress/components/level-up-modal";
export { ProfileCard } from "@/features/progress/components/profile-card";
export { ProgressHydrator } from "@/features/progress/components/progress-hydrator";
export { ProgressRing } from "@/features/progress/components/progress-ring";
export {
  AchievementStatsCard,
  LevelCards,
  OverallProgressCard,
  ProgressionDashboard,
  StreakStatsCard,
  XpCard,
} from "@/features/progress/components/progression-dashboard";
export { ProgressionProvider } from "@/features/progress/components/progression-provider";
export { ProgressionToasts } from "@/features/progress/components/progression-toasts";
export { StreakWidget } from "@/features/progress/components/streak-widget";
export { WeeklyGoalCard } from "@/features/progress/components/weekly-goal-card";
export { XpBar } from "@/features/progress/components/xp-bar";

export {
  ACHIEVEMENT_DEFINITIONS,
  getAchievementDefinition,
} from "@/features/progress/data/achievement-definitions";
export { BADGE_DEFINITIONS, getBadgeDefinition } from "@/features/progress/data/badge-definitions";
export { LEVEL_DEFINITIONS, getLevelDefinition } from "@/features/progress/data/level-definitions";
export { XP_REWARDS } from "@/features/progress/data/xp-rewards";

export { emitProgressionEvent, progressionBus } from "@/features/progress/engine/event-bus";
export { computeLevelProgress, detectLevelUps, getLevelForXp } from "@/features/progress/engine/xp-engine";

export { useAchievements } from "@/features/progress/hooks/use-achievements";
export { useLevel, useXp } from "@/features/progress/hooks/use-level";
export { useMissions } from "@/features/progress/hooks/use-missions";
export { useProgressSummary } from "@/features/progress/hooks/use-progress-summary";
export { useProgressionEvents } from "@/features/progress/hooks/use-progression-events";

export {
  useProgressStore,
  XP_LESSON_COMPLETE,
  XP_QUIZ_CORRECT,
  subscribeProgressionBus,
} from "@/features/progress/stores/progress-store";
export type { ProgressStore } from "@/features/progress/stores/progress-store";
export { useNotificationStore } from "@/features/progress/stores/notification-store";

export type {
  AchievementCategory,
  AchievementDefinition,
  AchievementDifficulty,
  AchievementId,
  AchievementStatus,
  AchievementViewModel,
  BadgeDefinition,
  BadgeId,
} from "@/features/progress/types/achievement";
export type { ExperiencePath } from "@/features/progress/types/experience";
export type {
  ProgressionEvent,
  ProgressionEventMap,
  ProgressionEventName,
} from "@/features/progress/types/events";
export type { LevelDefinition, LevelProgress } from "@/features/progress/types/level";
export type { MissionRuntime, ProgressSnapshot } from "@/features/progress/types/mission";

export { evaluateUnlockedBadges } from "@/features/progress/utils/evaluate-badges";
export type { BadgeProgressInput } from "@/features/progress/utils/evaluate-badges";
export { getLevelsWithCompletedLesson, isLevelUnlocked } from "@/features/progress/utils/unlock";
