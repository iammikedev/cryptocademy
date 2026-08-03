/**
 * Lesson scripting, quiz, and simulation scenario types.
 */

import type { ReplaySpeed } from "./chart";

/** Scripted lesson action — discriminated by `type`. */
export type LessonAction =
  | { type: "highlight-candle"; indices: number[]; color?: string }
  | { type: "highlight-swing"; index: number; kind: "high" | "low" }
  | { type: "animate-bos"; direction: "bullish" | "bearish"; index: number }
  | { type: "pause"; durationMs: number }
  | { type: "show-explanation"; title: string; body: string }
  | { type: "continue" }
  | { type: "wait-click"; hint?: string }
  | { type: "set-speed"; speed: ReplaySpeed };

/**
 * Lesson playback script.
 * Candles are supplied externally via scenario data — not embedded here.
 */
export interface LessonScript {
  id: string;
  title: string;
  /** Candles come from external data — never inline on the script. */
  candles?: never;
  actions: LessonAction[];
}

/** Interactive quiz question types for SMC practice. */
export type QuizQuestionType = "find-bos" | "find-liquidity" | "find-support" | "click-candle";

/** Quiz prompt with correct candle indices. */
export interface QuizQuestion {
  id: string;
  prompt: string;
  type: QuizQuestionType;
  correctIndices: number[];
  explanation: string;
}

/** Result of a single quiz question attempt. */
export interface QuizResult {
  questionId: string;
  selectedIndices: number[];
  correct: boolean;
  score: number;
}

/** Archetype for procedurally generated candle scenarios. */
export type SimulationScenarioKind =
  | "trend"
  | "range"
  | "crash"
  | "pump"
  | "whipsaw"
  | "liquidity-grab";

/** Parameters for seeded candle simulation. */
export interface SimulationConfig {
  kind: SimulationScenarioKind;
  seed: number;
  candleCount: number;
  startPrice: number;
}
