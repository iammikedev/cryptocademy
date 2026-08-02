import type { LessonManifest, Level } from "@/shared/content/lesson-schema";

/**
 * Simple gate: L1–L2 are always unlocked for learning. Every level above
 * that unlocks once the previous level has at least one completed lesson.
 */
export function isLevelUnlocked(level: Level, levelsWithCompletedLesson: ReadonlySet<Level>): boolean {
  if (level <= 2) {
    return true;
  }
  return levelsWithCompletedLesson.has((level - 1) as Level);
}

export function getLevelsWithCompletedLesson(
  completedLessonIds: readonly string[],
  lessons: readonly LessonManifest[],
): Set<Level> {
  const completed = new Set(completedLessonIds);
  const levels = new Set<Level>();

  for (const lesson of lessons) {
    if (completed.has(lesson.id)) {
      levels.add(lesson.level);
    }
  }

  return levels;
}
