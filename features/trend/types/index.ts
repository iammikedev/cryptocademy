export type TrendBias = "bullish" | "bearish" | "range";

export type TrendStrength = "weak" | "healthy" | "strong" | "exhausted";

export type TimeframeId = "daily" | "4h" | "1h" | "15m";

export type AnatomyPhase =
  | "impulse"
  | "pullback"
  | "continuation"
  | "expansion"
  | "consolidation";

export type ChartMode = "bullish" | "bearish" | "range" | "reversal" | "fake";

export type EmaPeriod = 20 | 50 | 200;

export type LessonId =
  | "introduction"
  | "what-is-a-trend"
  | "anatomy"
  | "higher-highs"
  | "lower-highs"
  | "range-detection"
  | "ema-lesson"
  | "ema-interactive"
  | "multi-timeframe"
  | "trend-alignment"
  | "trend-conflict"
  | "trend-strength"
  | "trend-reversal"
  | "false-reversal"
  | "decision-flowchart"
  | "quiz"
  | "practice"
  | "summary";

export type LessonKind =
  | "hero"
  | "interactive"
  | "split"
  | "canvas"
  | "game"
  | "ema"
  | "flow"
  | "dashboard"
  | "meter"
  | "flowchart"
  | "quiz"
  | "practice"
  | "summary";

export interface LessonDef {
  id: LessonId;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  kind: LessonKind;
  minutes: number;
}

export interface TrendCandle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface SwingPoint {
  id: string;
  index: number;
  price: number;
  kind: "high" | "low";
  label?: string;
}

export interface ChartLabel {
  id: string;
  index: number;
  price: number;
  text: string;
  tone?: "neutral" | "bullish" | "bearish" | "accent";
}

export interface TrendLineDef {
  id: string;
  fromIndex: number;
  fromPrice: number;
  toIndex: number;
  toPrice: number;
  tone?: "bullish" | "bearish" | "neutral" | "accent";
  dashed?: boolean;
}

export interface ZoneDef {
  id: string;
  priceHigh: number;
  priceLow: number;
  fromIndex: number;
  toIndex: number;
  tone?: "support" | "resistance" | "neutral";
  label?: string;
}

export interface EmaVisibility {
  ema20: boolean;
  ema50: boolean;
  ema200: boolean;
}

export interface AlignmentSlot {
  timeframe: TimeframeId;
  bias: TrendBias | "pullback";
}

export interface QuizItem {
  id: string;
  candles: TrendCandle[];
  answer: TrendBias;
  swings?: SwingPoint[];
}

export interface PracticeRound {
  id: string;
  candles: TrendCandle[];
  answer: TrendBias;
}

export interface TrendProgressState {
  currentLessonId: LessonId;
  completedLessonIds: LessonId[];
  quizScore: number | null;
  quizPassed: boolean;
  practiceScore: number | null;
  practiceTotal: number;
  visitedCards: string[];
  emaVisibility: EmaVisibility;
  chartMode: ChartMode;
  currentSection: string | null;
  lastVisitIso: string | null;
}
