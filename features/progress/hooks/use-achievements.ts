"use client";

import { useMemo, useState } from "react";

import { useProgressStore } from "@/features/progress/stores/progress-store";
import type { AchievementFilterState } from "@/features/progress/types/progress";
import {
  buildAchievementViewModels,
  computeCompletionPercent,
  filterAchievements,
} from "@/features/progress/utils/achievement-view";

const DEFAULT_FILTERS: AchievementFilterState = {
  query: "",
  category: "all",
  difficulty: "all",
  status: "all",
};

export function useAchievements() {
  const achievementState = useProgressStore((state) => state.achievementState);
  const unlockedBadgeIds = useProgressStore((state) => state.unlockedBadgeIds);
  const [filters, setFilters] = useState<AchievementFilterState>(DEFAULT_FILTERS);

  const all = useMemo(
    () => buildAchievementViewModels(achievementState, unlockedBadgeIds),
    [achievementState, unlockedBadgeIds],
  );

  const filtered = useMemo(() => filterAchievements(all, filters), [all, filters]);
  const completionPercent = useMemo(() => computeCompletionPercent(all), [all]);
  const unlockedCount = useMemo(() => all.filter((a) => a.completed).length, [all]);

  return {
    all,
    filtered,
    filters,
    setFilters,
    completionPercent,
    unlockedCount,
    remainingCount: all.length - unlockedCount,
    total: all.length,
  };
}
