import type { ComparisonRow, SectionId } from "../types";

export const ENTRY_SECTIONS: readonly {
  id: SectionId;
  title: string;
  shortTitle: string;
}[] = [
  { id: "hero", title: "Entry Models", shortTitle: "Hero" },
  { id: "overview", title: "What Is an Entry Model", shortTitle: "Overview" },
  { id: "trend-continuation", title: "Trend Continuation", shortTitle: "Trend" },
  { id: "breakout-retest", title: "Breakout Retest", shortTitle: "Breakout" },
  { id: "reversal", title: "Reversal", shortTitle: "Reversal" },
  { id: "liquidity-sweep", title: "Liquidity Sweep", shortTitle: "Sweep" },
  { id: "confirmation", title: "Entry Confirmation", shortTitle: "Confirm" },
  { id: "decision-engine", title: "Entry Decision Engine", shortTitle: "Engine" },
  { id: "comparison", title: "Model Comparison", shortTitle: "Compare" },
  { id: "simulator", title: "Entry Simulator", shortTitle: "Simulator" },
  { id: "quiz", title: "Entry Quiz", shortTitle: "Quiz" },
] as const;

export const QUIZ_PASS_THRESHOLD = 0.7;
export const MODULE_XP_BONUS = 200;

export const TREND_CHECKLIST = [
  "Higher timeframe bullish",
  "EMA aligned (price above EMA 20)",
  "Volume increasing on continuation",
  "Bullish rejection at pullback",
  "Risk/reward > 2",
] as const;

export const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    model: "Trend Continuation",
    difficulty: "Beginner",
    winRate: "Highest",
    frequency: "High",
    bestMarket: "Trending",
    risk: "Low–Med",
    recommended: true,
    tone: "bullish",
  },
  {
    model: "Breakout Retest",
    difficulty: "Intermediate",
    winRate: "High",
    frequency: "Medium",
    bestMarket: "Range → Trend",
    risk: "Medium",
    recommended: true,
    tone: "breakout",
  },
  {
    model: "Reversal",
    difficulty: "Advanced",
    winRate: "Lower",
    frequency: "Low",
    bestMarket: "Exhaustion",
    risk: "High",
    recommended: false,
    tone: "reversal",
  },
];
