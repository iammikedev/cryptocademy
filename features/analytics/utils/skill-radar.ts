import { getAllLessons } from "@/shared/content";
import type { Level } from "@/shared/content";

/** Minimal duck-typed journal signal — kept independent of `features/journal` types so this stays a pure util. */
export interface JournalScoreSignal {
  processScore?: number;
  createdAt: number;
}

export interface SkillRadarPoint {
  level: Level;
  label: string;
  /** 0-100, share of that level's lessons completed. */
  lessonScore: number;
  /** 0-100 average journal process score applied to this level, or null if not applicable/no data. */
  practiceScore: number | null;
  /** 0-100 blended score rendered on the radar. */
  score: number;
}

const LEVEL_LABELS: Record<Level, string> = {
  1: "Derivatives",
  2: "Structure",
  3: "Trend",
  4: "Liquidity",
  5: "Volume",
  6: "Entries",
  7: "Risk",
  8: "Psychology",
  9: "Workflow",
};

const ALL_LEVELS: Level[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Practice (simulator/journal) execution only feeds the "professional loop" levels — 6 through 9. */
const PRACTICE_APPLIES_FROM: Level = 6;

function average(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/**
 * Derives a 9-point skill radar from lesson completion (breadth of knowledge)
 * blended with average journal process score (real execution) for the
 * professional-loop levels. Pure — takes plain data, no store access.
 */
export function computeSkillRadar(
  completedLessonIds: readonly string[],
  journalSignals: readonly JournalScoreSignal[],
): SkillRadarPoint[] {
  const completed = new Set(completedLessonIds);
  const allLessons = getAllLessons();

  const processScores = journalSignals
    .map((signal) => signal.processScore)
    .filter((value): value is number => typeof value === "number");
  const avgProcessScore = average(processScores);

  return ALL_LEVELS.map((level) => {
    const lessonsForLevel = allLessons.filter((lesson) => lesson.level === level);
    const completedCount = lessonsForLevel.filter((lesson) => completed.has(lesson.id)).length;
    const lessonScore =
      lessonsForLevel.length > 0 ? Math.round((completedCount / lessonsForLevel.length) * 100) : 0;

    const practiceScore = level >= PRACTICE_APPLIES_FROM ? avgProcessScore : null;
    const score = practiceScore !== null ? Math.round(lessonScore * 0.5 + practiceScore * 0.5) : lessonScore;

    return { level, label: LEVEL_LABELS[level] ?? `Level ${level}`, lessonScore, practiceScore, score };
  });
}
