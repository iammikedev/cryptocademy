export { BadgeGrid } from "@/features/progress/components/badge-grid";
export { DailyGoalCard } from "@/features/progress/components/daily-goal-card";
export { ProgressHydrator } from "@/features/progress/components/progress-hydrator";
export { ProgressRing } from "@/features/progress/components/progress-ring";
export { StreakWidget } from "@/features/progress/components/streak-widget";
export { WeeklyGoalCard } from "@/features/progress/components/weekly-goal-card";
export { BADGE_DEFINITIONS, getBadgeDefinition } from "@/features/progress/data/badge-definitions";
export {
  useProgressStore,
  XP_LESSON_COMPLETE,
  XP_QUIZ_CORRECT,
} from "@/features/progress/stores/progress-store";
export type { ProgressStore } from "@/features/progress/stores/progress-store";
export type { BadgeDefinition, BadgeId } from "@/features/progress/types/badge";
export type { ExperiencePath } from "@/features/progress/types/experience";
export { evaluateUnlockedBadges } from "@/features/progress/utils/evaluate-badges";
export type { BadgeProgressInput } from "@/features/progress/utils/evaluate-badges";
export { getLevelsWithCompletedLesson, isLevelUnlocked } from "@/features/progress/utils/unlock";
