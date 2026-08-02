import type { LessonDef, LessonId } from "../types";

export const TREND_LESSONS: readonly LessonDef[] = [
  {
    id: "introduction",
    number: 0,
    title: "Understanding Market Trends",
    shortTitle: "Intro",
    subtitle: "The trend is your filter. Not your prediction.",
    kind: "hero",
    minutes: 2,
  },
  {
    id: "what-is-a-trend",
    number: 1,
    title: "What Is a Trend",
    shortTitle: "What Is Trend",
    subtitle: "Bullish, bearish, or range — watch structure speak.",
    kind: "interactive",
    minutes: 4,
  },
  {
    id: "anatomy",
    number: 2,
    title: "Anatomy of a Trend",
    shortTitle: "Anatomy",
    subtitle: "Impulse, pullback, continuation, expansion, consolidation.",
    kind: "split",
    minutes: 5,
  },
  {
    id: "higher-highs",
    number: 3,
    title: "Higher Highs & Higher Lows",
    shortTitle: "HH / HL",
    subtitle: "Drag swing points into a bullish staircase.",
    kind: "canvas",
    minutes: 5,
  },
  {
    id: "lower-highs",
    number: 4,
    title: "Lower Highs & Lower Lows",
    shortTitle: "LH / LL",
    subtitle: "Build the bearish staircase by hand.",
    kind: "canvas",
    minutes: 5,
  },
  {
    id: "range-detection",
    number: 5,
    title: "Range Detection",
    shortTitle: "Range",
    subtitle: "Trend or range? Score your reads.",
    kind: "game",
    minutes: 5,
  },
  {
    id: "ema-lesson",
    number: 6,
    title: "EMA as a Trend Filter",
    shortTitle: "EMA Basics",
    subtitle: "20 · 50 · 200 — toggle and see the story.",
    kind: "ema",
    minutes: 5,
  },
  {
    id: "ema-interactive",
    number: 7,
    title: "EMA Interactive Lab",
    shortTitle: "EMA Lab",
    subtitle: "Move price. Watch EMAs react. Feel strength.",
    kind: "ema",
    minutes: 5,
  },
  {
    id: "multi-timeframe",
    number: 8,
    title: "Multi-Timeframe Trend",
    shortTitle: "MTF",
    subtitle: "Daily → 4H → 1H → 15M. Context before entry.",
    kind: "flow",
    minutes: 5,
  },
  {
    id: "trend-alignment",
    number: 9,
    title: "Trend Alignment",
    shortTitle: "Alignment",
    subtitle: "When timeframes agree, probability rises.",
    kind: "dashboard",
    minutes: 4,
  },
  {
    id: "trend-conflict",
    number: 10,
    title: "Trend Conflict",
    shortTitle: "Conflict",
    subtitle: "Mixed signals mean patience — not force.",
    kind: "dashboard",
    minutes: 4,
  },
  {
    id: "trend-strength",
    number: 11,
    title: "Trend Strength",
    shortTitle: "Strength",
    subtitle: "Weak · Healthy · Strong · Exhausted.",
    kind: "meter",
    minutes: 4,
  },
  {
    id: "trend-reversal",
    number: 12,
    title: "Trend Reversal",
    shortTitle: "Reversal",
    subtitle: "HH → LH → break → new direction.",
    kind: "interactive",
    minutes: 5,
  },
  {
    id: "false-reversal",
    number: 13,
    title: "False Reversal",
    shortTitle: "Fake",
    subtitle: "Liquidity sweep, recovery, trap.",
    kind: "interactive",
    minutes: 5,
  },
  {
    id: "decision-flowchart",
    number: 14,
    title: "Trend Decision Flowchart",
    shortTitle: "Flowchart",
    subtitle: "A visual checklist before you enter.",
    kind: "flowchart",
    minutes: 5,
  },
  {
    id: "quiz",
    number: 15,
    title: "Trend Quiz",
    shortTitle: "Quiz",
    subtitle: "Bullish, bearish, or range — decide fast.",
    kind: "quiz",
    minutes: 5,
  },
  {
    id: "practice",
    number: 16,
    title: "Practice Mode",
    shortTitle: "Practice",
    subtitle: "Label 20 charts. Build pattern memory.",
    kind: "practice",
    minutes: 8,
  },
  {
    id: "summary",
    number: 17,
    title: "Summary",
    shortTitle: "Summary",
    subtitle: "Trade with the trend. Wait for confirmation.",
    kind: "summary",
    minutes: 3,
  },
] as const;

export const LESSON_ORDER: readonly LessonId[] = TREND_LESSONS.map((l) => l.id);

export function getLessonById(id: LessonId): LessonDef | undefined {
  return TREND_LESSONS.find((l) => l.id === id);
}

export function getNextLesson(id: LessonId): LessonDef | undefined {
  const index = TREND_LESSONS.findIndex((l) => l.id === id);
  if (index < 0) return undefined;
  return TREND_LESSONS[index + 1];
}

export function getPrevLesson(id: LessonId): LessonDef | undefined {
  const index = TREND_LESSONS.findIndex((l) => l.id === id);
  if (index <= 0) return undefined;
  return TREND_LESSONS[index - 1];
}

export const QUIZ_PASS_THRESHOLD = 0.7;
export const PRACTICE_ROUND_COUNT = 20;
export const TOTAL_MODULE_MINUTES = TREND_LESSONS.reduce((sum, l) => sum + l.minutes, 0);
