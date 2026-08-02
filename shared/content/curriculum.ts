import type { Level } from "@/shared/content/lesson-schema";

export interface CurriculumLevel {
  level: Level;
  slug: string;
  title: string;
  description: string;
}

/** Levels match architecture/crypto-futures-academy.md */
export const CURRICULUM_LEVELS: CurriculumLevel[] = [
  {
    level: 1,
    slug: "derivatives-foundations",
    title: "Derivatives Foundations",
    description: "How futures work, spot vs futures, leverage, liquidation, funding, and open interest.",
  },
  {
    level: 2,
    slug: "market-structure",
    title: "Market Structure",
    description: "Higher highs/lows, ranges, break of structure, and change of character.",
  },
  {
    level: 3,
    slug: "trend",
    title: "Trend",
    description: "EMA, moving averages, continuation, exhaustion, and momentum.",
  },
  {
    level: 4,
    slug: "liquidity",
    title: "Liquidity",
    description: "Stop hunts, liquidity pools, swing highs/lows, and equal highs/lows.",
  },
  {
    level: 5,
    slug: "volume",
    title: "Volume",
    description: "Breakouts, false breakouts, and volume confirmation.",
  },
  {
    level: 6,
    slug: "entries",
    title: "Entries",
    description: "Trend continuation, breakout, retest, and reversal entries.",
  },
  {
    level: 7,
    slug: "risk",
    title: "Risk",
    description: "Position sizing, risk reward, daily/weekly loss limits, scaling, and trade management.",
  },
  {
    level: 8,
    slug: "psychology",
    title: "Psychology",
    description: "Fear, greed, revenge trading, FOMO, discipline, patience, and confidence.",
  },
  {
    level: 9,
    slug: "professional-workflow",
    title: "Professional Workflow",
    description: "Pre-market analysis, trade checklist, execution, journal, and review.",
  },
];

export function getCurriculumLevel(level: Level): CurriculumLevel | undefined {
  return CURRICULUM_LEVELS.find((entry) => entry.level === level);
}
