"use client";

import { useMemo } from "react";

import { useAchievements } from "@/features/progress/hooks/use-achievements";
import { useDiscipline } from "@/features/progress/hooks/use-discipline";
import { useLevel } from "@/features/progress/hooks/use-level";
import { useMissions } from "@/features/progress/hooks/use-missions";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import type { ProgressionDashboardModel } from "@/features/progress/types/progress";
import { computeProgressSnapshot } from "@/features/progress/utils/progress-snapshot";

export function useProgressSummary(): ProgressionDashboardModel {
  const level = useLevel();
  const { unlockedCount, remainingCount, total } = useAchievements();
  const { dailyMissions, weeklyMissions, monthlyMissions } = useMissions();
  const { score: disciplineScore } = useDiscipline();
  const counters = useProgressStore((state) => state.counters);
  const streaks = useProgressStore((state) => state.streaks);
  const completedLessonIds = useProgressStore((state) => state.completedLessonIds);
  const favoriteModule = useProgressStore((state) => state.favoriteModule);
  const streakDays = useProgressStore((state) => state.streakDays);

  return useMemo(() => {
    const progress = computeProgressSnapshot(counters, completedLessonIds.length);
    const averageQuizScore =
      counters.quizScoreCount > 0
        ? Math.round(counters.quizScoreSum / counters.quizScoreCount)
        : 0;
    const replayAccuracy =
      counters.replaysFinished > 0
        ? Math.round(counters.replayAccuracySum / counters.replaysFinished)
        : 0;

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
      monthlyMissions,
      favoriteModule,
      disciplineScore,
      averageQuizScore,
      replayAccuracy,
      learningHours: Math.round((counters.learningMinutes / 60) * 10) / 10,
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
    monthlyMissions,
    favoriteModule,
    disciplineScore,
  ]);
}
