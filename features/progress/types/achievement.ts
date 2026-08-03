import type { ProgressionEventName } from "@/features/progress/types/events";

export type AchievementCategory =
  | "learning"
  | "simulation"
  | "journal"
  | "risk-management"
  | "psychology"
  | "consistency"
  | "discipline"
  | "profitability"
  | "exploration"
  | "secret";

export type AchievementDifficulty = "bronze" | "silver" | "gold" | "platinum" | "secret";

export type AchievementStatus = "locked" | "in-progress" | "unlocked" | "secret";

/** Stable string id — scales to hundreds of achievements without union churn. */
export type AchievementId = string;

/**
 * Legacy badge ids used by older evaluate helpers and export snapshots.
 * These map 1:1 onto achievement definitions.
 */
export type BadgeId = "first-sim-trade" | "process-score-80" | "journal-first";

export interface AchievementRequirement {
  description: string;
  event?: ProgressionEventName;
  target: number;
}

export interface AchievementDefinition {
  id: AchievementId;
  title: string;
  description: string;
  category: AchievementCategory;
  difficulty: AchievementDifficulty;
  /** Lucide icon name — string so data stays UI-free. */
  icon: string;
  xpReward: number;
  /** Hidden until unlocked (secret achievements). */
  hidden: boolean;
  maxProgress: number;
  requirements: AchievementRequirement[];
  /** Events that can advance this achievement. */
  triggerEvents: readonly ProgressionEventName[];
}

export interface AchievementRuntimeState {
  id: AchievementId;
  progress: number;
  completed: boolean;
  dateUnlocked: string | null;
}

export interface AchievementViewModel extends AchievementDefinition {
  progress: number;
  completed: boolean;
  dateUnlocked: string | null;
  status: AchievementStatus;
}

/** @deprecated Prefer AchievementDefinition — kept for export compatibility. */
export interface BadgeDefinition {
  id: BadgeId;
  title: string;
  description: string;
  icon: string;
}
