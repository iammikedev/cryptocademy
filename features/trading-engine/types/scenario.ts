/**
 * Scenario model — scripted educational market stories.
 */

import type { Annotation } from "./annotation";
import type { EngineCandle } from "./candle";

/** Built-in scenario archetypes used by demo lessons. */
export type ScenarioArchetype =
  | "trend-continuation"
  | "breakout"
  | "liquidity-grab"
  | "stop-hunt"
  | "reversal"
  | "consolidation"
  | "false-breakout";

export type ExpectedUserAction =
  | "observe"
  | "identify-structure"
  | "mark-liquidity"
  | "wait"
  | "enter-long"
  | "enter-short"
  | "manage-risk"
  | "exit";

export interface ScenarioCheckpoint {
  id: string;
  /** Candle index where the checkpoint fires. */
  index: number;
  title: string;
  description: string;
  expectedAction: ExpectedUserAction;
}

export interface ScenarioEvent {
  id: string;
  /** Candle index when the event fires. */
  index: number;
  type: "narration" | "highlight" | "quiz-gate" | "audio-cue";
  payload: string;
}

export interface ScenarioMetadata {
  id: string;
  title: string;
  description: string;
  archetype: ScenarioArchetype;
  symbol: string;
  timeframe: string;
  difficulty: "intro" | "intermediate" | "advanced";
  tags: string[];
  /** Deterministic seed used when regenerating candles. */
  seed: number;
}

/**
 * Complete scripted lesson scenario.
 * Candles are ordered oldest → newest.
 */
export interface Scenario {
  meta: ScenarioMetadata;
  candles: EngineCandle[];
  annotations: Annotation[];
  events: ScenarioEvent[];
  checkpoints: ScenarioCheckpoint[];
}

export interface ScenarioProgress {
  scenarioId: string;
  currentIndex: number;
  totalCandles: number;
  completedCheckpoints: string[];
  percentComplete: number;
  isComplete: boolean;
}
