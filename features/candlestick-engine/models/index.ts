/**
 * Domain model factories for the candlestick engine.
 * Keep constructors pure — no React, no I/O.
 */

import { createSimulation, type SimulationResult } from "../api/simulation-api";
import { generateBtcusdtCandles } from "../data/generate-btcusdt";
import {
  DEFAULT_DRAWING_STYLE,
  type DrawingObject,
  type DrawingPoint,
  type DrawingStyle,
  type DrawingTool,
} from "../types/drawing";
import type { LessonScript, QuizQuestion, SimulationConfig } from "../types/lesson";
import type { Candle } from "../types/market";

let drawingSeq = 0;

/** Create a drawing object with a stable unique id. */
export function createDrawingObject(
  tool: DrawingTool,
  points: DrawingPoint[],
  style: Partial<DrawingStyle> = {},
): DrawingObject {
  drawingSeq += 1;
  return {
    id: `drawing-${drawingSeq}-${Date.now()}`,
    tool,
    points,
    style: { ...DEFAULT_DRAWING_STYLE, ...style },
    selected: false,
    locked: false,
    createdAt: Date.now(),
  };
}

/** Build a lesson script shell. */
export function createLessonScript(
  partial: Omit<LessonScript, "actions"> & { actions?: LessonScript["actions"] },
): LessonScript {
  return {
    id: partial.id,
    title: partial.title,
    actions: partial.actions ?? [],
  };
}

/** Build a quiz question shell. */
export function createQuizQuestion(question: QuizQuestion): QuizQuestion {
  return { ...question, correctIndices: [...question.correctIndices] };
}

/** Resolve simulation candles from config (seeded). */
export function createSimulationModel(config: SimulationConfig): SimulationResult {
  return createSimulation(config);
}

/** Convenience: default playground series. */
export function createPlaygroundCandles(count = 2000, seed = 42): Candle[] {
  return generateBtcusdtCandles({ count, seed });
}
