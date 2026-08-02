import { breakoutEntryLesson } from "@/shared/content/lessons/breakout-entry";
import { changeOfCharacterLesson } from "@/shared/content/lessons/change-of-character";
import { emaTrendLesson } from "@/shared/content/lessons/ema-trend";
import { equalHighsLowsLesson } from "@/shared/content/lessons/equal-highs-lows";
import { falseBreakoutsLesson } from "@/shared/content/lessons/false-breakouts";
import { fearAndGreedLesson } from "@/shared/content/lessons/fear-and-greed";
import { fomoDisciplineLesson } from "@/shared/content/lessons/fomo-discipline";
import { fundingLesson } from "@/shared/content/lessons/funding";
import { hhHlLesson } from "@/shared/content/lessons/hh-hl";
import { howFuturesWorkLesson } from "@/shared/content/lessons/how-futures-work";
import { journalAndReviewLesson } from "@/shared/content/lessons/journal-and-review";
import { leverageLesson } from "@/shared/content/lessons/leverage";
import { lhLlLesson } from "@/shared/content/lessons/lh-ll";
import { liquidationLesson } from "@/shared/content/lessons/liquidation";
import { liquidityPoolsLesson } from "@/shared/content/lessons/liquidity-pools";
import { maxDailyLossLesson } from "@/shared/content/lessons/max-daily-loss";
import { openInterestLesson } from "@/shared/content/lessons/open-interest";
import { positionSizingDeepLesson } from "@/shared/content/lessons/position-sizing-deep";
import { preMarketAnalysisLesson } from "@/shared/content/lessons/pre-market-analysis";
import { rangeLesson } from "@/shared/content/lessons/range";
import { retestEntryLesson } from "@/shared/content/lessons/retest-entry";
import { revengeTradingLesson } from "@/shared/content/lessons/revenge-trading";
import { riskRewardLesson } from "@/shared/content/lessons/risk-reward";
import { sampleBosLesson } from "@/shared/content/lessons/sample-bos";
import { spotVsFuturesLesson } from "@/shared/content/lessons/spot-vs-futures";
import { stopHuntsLesson } from "@/shared/content/lessons/stop-hunts";
import { tradeChecklistLesson } from "@/shared/content/lessons/trade-checklist";
import { trendContinuationLesson } from "@/shared/content/lessons/trend-continuation";
import { trendContinuationEntryLesson } from "@/shared/content/lessons/trend-continuation-entry";
import { trendExhaustionLesson } from "@/shared/content/lessons/trend-exhaustion";
import { volumeBreakoutsLesson } from "@/shared/content/lessons/volume-breakouts";
import { volumeConfirmationLesson } from "@/shared/content/lessons/volume-confirmation";
import { lessonManifestSchema, type LessonManifest, type Level } from "@/shared/content/lesson-schema";

export * from "@/shared/content/curriculum";
export * from "@/shared/content/lesson-schema";

const RAW_LESSONS: LessonManifest[] = [
  // Level 1 — Derivatives Foundations
  howFuturesWorkLesson,
  spotVsFuturesLesson,
  leverageLesson,
  liquidationLesson,
  fundingLesson,
  openInterestLesson,
  // Level 2 — Market Structure
  hhHlLesson,
  lhLlLesson,
  rangeLesson,
  sampleBosLesson,
  changeOfCharacterLesson,
  // Level 3 — Trend
  emaTrendLesson,
  trendContinuationLesson,
  trendExhaustionLesson,
  // Level 4 — Liquidity
  liquidityPoolsLesson,
  stopHuntsLesson,
  equalHighsLowsLesson,
  // Level 5 — Volume
  volumeBreakoutsLesson,
  falseBreakoutsLesson,
  volumeConfirmationLesson,
  // Level 6 — Entries
  trendContinuationEntryLesson,
  breakoutEntryLesson,
  retestEntryLesson,
  // Level 7 — Risk
  positionSizingDeepLesson,
  riskRewardLesson,
  maxDailyLossLesson,
  // Level 8 — Psychology
  fearAndGreedLesson,
  revengeTradingLesson,
  fomoDisciplineLesson,
  // Level 9 — Professional Workflow
  preMarketAnalysisLesson,
  tradeChecklistLesson,
  journalAndReviewLesson,
];

const ALL_LESSONS: LessonManifest[] = RAW_LESSONS.map((lesson) => lessonManifestSchema.parse(lesson));

export function getAllLessons(): LessonManifest[] {
  return ALL_LESSONS;
}

export function getLessonsForLevel(level: Level): LessonManifest[] {
  return ALL_LESSONS.filter((lesson) => lesson.level === level);
}

export function getLesson(level: Level, slug: string): LessonManifest | undefined {
  return ALL_LESSONS.find((lesson) => lesson.level === level && lesson.slug === slug);
}

/** First lesson (by curriculum order) not yet in `completedLessonIds` — used for home's "next up" prompt. */
export function getNextLesson(completedLessonIds: readonly string[]): LessonManifest | undefined {
  const completed = new Set(completedLessonIds);
  return ALL_LESSONS.find((lesson) => !completed.has(lesson.id));
}
