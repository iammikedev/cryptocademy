/**
 * Candlestick Engine — public API for Crypto Futures Academy.
 * Educational chart platform: Canvas render, replay, drawings, indicators, SMC, trade/lesson/quiz.
 */

// Core engines + facade
export * from "./core";

// Types
export * from "./types";

// Stores
export * from "./stores";

// Hooks
export * from "./hooks";

// API controllers
export * from "./api";

// Components
export * from "./components";

// Canvas
export { ChartRenderer, buildRenderModel } from "./canvas";
export type { ChartRenderModel } from "./canvas";

// Data
export { generateBtcusdtCandles } from "./data/generate-btcusdt";
export type { GenerateBtcusdtOptions } from "./data/generate-btcusdt";

// Models + overlay contracts
export {
  createDrawingObject,
  createLessonScript,
  createQuizQuestion,
  createSimulationModel,
  createPlaygroundCandles,
} from "./models";
export { DEFAULT_SMC_TOGGLES, SMC_TOGGLE_LABELS, SMC_TOGGLE_ORDER } from "./overlays";

// Indicator compute helpers
export {
  computeEma,
  computeVwap,
  computeAtr,
  computeRsi,
  computeMacd,
  computeAll,
} from "./indicators/compute";

// Utils
export * from "./utils";
