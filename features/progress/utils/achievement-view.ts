import { ACHIEVEMENT_DEFINITIONS } from "@/features/progress/data/achievement-definitions";
import type {
  AchievementRuntimeState,
  AchievementStatus,
  AchievementViewModel,
} from "@/features/progress/types/achievement";
import type { AchievementFilterState } from "@/features/progress/types/progress";

export function toAchievementStatus(
  definition: (typeof ACHIEVEMENT_DEFINITIONS)[number],
  state: AchievementRuntimeState | undefined,
): AchievementStatus {
  if (state?.completed) return "unlocked";
  if (definition.hidden && !state?.completed) return "secret";
  if (state && state.progress > 0) return "in-progress";
  return "locked";
}

export function buildAchievementViewModels(
  achievementState: Record<string, AchievementRuntimeState>,
  unlockedBadgeIds: readonly string[],
): AchievementViewModel[] {
  return ACHIEVEMENT_DEFINITIONS.map((definition) => {
    const runtime = achievementState[definition.id];
    const completed =
      runtime?.completed === true || unlockedBadgeIds.includes(definition.id);
    const progress = completed
      ? definition.maxProgress
      : (runtime?.progress ?? 0);
    const status = toAchievementStatus(definition, {
      id: definition.id,
      progress,
      completed,
      dateUnlocked: runtime?.dateUnlocked ?? null,
    });

    return {
      ...definition,
      progress,
      completed,
      dateUnlocked: runtime?.dateUnlocked ?? null,
      status,
    };
  });
}

export function filterAchievements(
  items: AchievementViewModel[],
  filters: AchievementFilterState,
): AchievementViewModel[] {
  const query = filters.query.trim().toLowerCase();

  return items.filter((item) => {
    if (filters.category !== "all" && item.category !== filters.category) return false;
    if (filters.difficulty !== "all" && item.difficulty !== filters.difficulty) return false;
    if (filters.status !== "all" && item.status !== filters.status) return false;
    if (!query) return true;
    if (item.hidden && item.status === "secret") {
      return "secret".includes(query) || "hidden".includes(query);
    }
    return (
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.includes(query)
    );
  });
}

export function computeCompletionPercent(items: AchievementViewModel[]): number {
  if (items.length === 0) return 0;
  const unlocked = items.filter((item) => item.completed).length;
  return Math.round((unlocked / items.length) * 100);
}
