/**
 * Module 01 — Market Structure
 *
 * Visual education module built on the Trading Engine chart core.
 * Route: /learn/market-structure
 */

export { MarketStructureAcademy } from "./components/market-structure-academy";
export { MODULE_01_LESSONS, MODULE_01_META, getLessonById, getLessonBySlug } from "./data/lessons";
export { QUIZ_QUESTIONS, QUIZ_PASS_THRESHOLD } from "./data/quiz-questions";
export { STRUCTURE_GLOSSARY } from "./data/glossary";
export { useLesson } from "./hooks/use-lesson";
export { useModuleProgressStore } from "./stores/progress-store";
export {
  generateHigherHighMarket,
  generateHigherLowMarket,
  generateBosMarket,
  generateChochMarket,
  generateReplayMarket,
  toEngineCandles,
} from "./lib/market-generator";
export { marketToScenario } from "./lib/scenario-builder";
export type { StructureLessonDef, QuizQuestion, ModuleProgressState } from "./types/lesson";
export type {
  StructureLabel,
  MarketBias,
  GeneratedMarket,
  StructureMarker,
  OhlcBar,
} from "./types/market";
