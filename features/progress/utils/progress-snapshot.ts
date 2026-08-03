import type { ProgressSnapshot } from "@/features/progress/types/mission";
import type { ProgressionCounters } from "@/features/progress/types/progress";

const TARGETS = {
  lessons: 40,
  quizzes: 30,
  simulations: 20,
  journal: 25,
} as const;

function ratio(value: number, target: number): number {
  return Math.min(100, Math.round((value / target) * 100));
}

export function computeProgressSnapshot(
  counters: ProgressionCounters,
  completedLessonCount: number,
): ProgressSnapshot {
  const lessonProgress = ratio(Math.max(counters.lessonsCompleted, completedLessonCount), TARGETS.lessons);
  const quizProgress = ratio(counters.quizzesPassed, TARGETS.quizzes);
  const simulationProgress = ratio(counters.simulationsFinished, TARGETS.simulations);
  const journalProgress = ratio(counters.journalEntries, TARGETS.journal);
  const accuracy =
    counters.tradesOpened > 0
      ? Math.round((counters.tradesCorrect / counters.tradesOpened) * 100)
      : counters.quizzesPassed > 0
        ? Math.round((counters.quizzesPerfect / counters.quizzesPassed) * 100)
        : 0;

  const overallCompletion = Math.round(
    (lessonProgress + quizProgress + simulationProgress + journalProgress) / 4,
  );

  return {
    lessonProgress,
    quizProgress,
    simulationProgress,
    journalProgress,
    accuracy,
    overallCompletion,
  };
}
