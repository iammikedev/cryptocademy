/** OHLC candle for the Entry Models canvas engine. */
export interface EntryCandle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  /** Optional educational tag rendered as a callout. */
  label?: string;
}

export type EntrySide = "long" | "short";

export type StopQuality = "too-tight" | "good" | "too-wide";

export type SectionId =
  | "hero"
  | "overview"
  | "trend-continuation"
  | "breakout-retest"
  | "reversal"
  | "liquidity-sweep"
  | "confirmation"
  | "decision-engine"
  | "comparison"
  | "simulator"
  | "quiz";

export interface HorizontalLevel {
  id: string;
  price: number;
  kind: "support" | "resistance" | "ema";
  label?: string;
  fromIndex?: number;
  toIndex?: number;
}

export interface TradeLevels {
  entry: number;
  stop: number;
  takeProfit: number;
  side: EntrySide;
}

export interface ChartLabel {
  id: string;
  text: string;
  index: number;
  price: number;
  tone?: "neutral" | "bullish" | "bearish" | "warning" | "success";
}

export interface ChartArrow {
  id: string;
  fromIndex: number;
  fromPrice: number;
  toIndex: number;
  toPrice: number;
  tone?: "bullish" | "bearish" | "neutral";
}

export interface GlowNode {
  id: string;
  index: number;
  price: number;
  label: string;
  tone?: "retail" | "sweep" | "institution" | "reversal";
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  explain: string;
  xp: number;
}

export interface ComparisonRow {
  model: string;
  difficulty: string;
  winRate: string;
  frequency: string;
  bestMarket: string;
  risk: string;
  recommended: boolean;
  tone: "bullish" | "breakout" | "reversal";
}

export interface SimulatorResult {
  side: EntrySide;
  entry: number;
  stop: number;
  takeProfit: number;
  exit: number;
  outcome: "win" | "loss" | "scratch";
  rrAchieved: number;
  explanation: string;
}

export interface EntryModelsProgressState {
  completedSectionIds: SectionId[];
  quizScore: number | null;
  quizPassed: boolean;
  quizXp: number;
  simulatorCompleted: boolean;
  simulatorWins: number;
  simulatorAttempts: number;
  lastVisitIso: string | null;
}

export type ReplaySpeed = 0.5 | 1 | 1.5 | 2;
