"use client";

import { useMemo } from "react";

import { useAchievements } from "@/features/progress/hooks/use-achievements";
import { useLevel } from "@/features/progress/hooks/use-level";
import { useMissions } from "@/features/progress/hooks/use-missions";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import type { ProgressionDashboardModel } from "@/features/progress/types/progress";
import { computeProgressSnapshot } from "@/features/progress/utils/progress-snapshot";

export function useProgressSummary(): ProgressionDashboardModel {
  const level = useLevel();
  const { unlockedCount, remainingCount, total } = useAchievements();
  const { dailyMissions, weeklyMissions } = useMissions();
  const counters = useProgressStore((state) => state.counters);
  const streaks = useProgressStore((state) => state.streaks);
  const completedLessonIds = useProgressStore((state) => state.completedLessonIds);
  const favoriteModule = useProgressStore((state) => state.favoriteModule);
  const streakDays = useProgressStore((state) => state.streakDays);

  return useMemo(() => {
    const progress = computeProgressSnapshot(counters, completedLessonIds.length);
    return {
      level,
      progress,
      streaks: {
        ...streaks,
        login: Math.max(streaks.login, streakDays),
      },
      achievementsUnlocked: unlockedCount,
      achievementsRemaining: remainingCount,
      achievementsTotal: total,
      dailyMissions,
      weeklyMissions,
      favoriteModule,
    };
  }, [
    level,
    counters,
    completedLessonIds.length,
    streaks,
    streakDays,
    unlockedCount,
    remainingCount,
    total,
    dailyMissions,
    weeklyMissions,
    favoriteModule,
  ]);
}
