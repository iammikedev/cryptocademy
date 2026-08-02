/**
 * Trading Engine — educational market simulation core.
 *
 * Layering: TradingEngine (pure) → ChartRenderer → React hooks/components.
 * Lessons import scenarios + the playground/canvas; they do not modify engine internals.
 */

export type {
  EngineCandle,
  CandleTag,
  CandleTrend,
  Annotation,
  AnnotationKind,
  Scenario,
  ScenarioArchetype,
  ScenarioCheckpoint,
  MarketBias,
  MarketStructureSnapshot,
  PlaybackStatus,
  PlaybackSpeed,
  TradingSnapshot,
  EngineEventMap,
} from "./types";

export { PLAYBACK_SPEEDS } from "./engine/constants";
export { TradingEngine } from "./engine/trading-engine";
export type { TradingEngineSnapshot } from "./engine/trading-engine";
export {
  MarketEngine,
  ScenarioEngine,
  AnnotationEngine,
  AnimationEngine,
  EmaEngine,
  VolumeEngine,
  MarketStructureEngine,
  EventBus,
  computeEma,
} from "./engine";

export { ChartRenderer } from "./renderer";

export {
  TradingEngineProvider,
  useTradingEngine,
  usePlayback,
  useScenario,
  useAnnotations,
  useMarketStructure,
  useChart,
  usePlaybackKeyboard,
} from "./hooks";

export {
  usePlaybackStore,
  useScenarioStore,
  useEngineChartStore,
  useTradingStore,
  useAnnotationStore,
  useEngineUiStore,
} from "./stores";

export {
  TradingCanvas,
  PlaybackToolbar,
  ScenarioProgress,
  LessonOverlay,
  ChartTooltip,
  EmaOverlayControls,
  MarketStructurePanel,
  ScenarioPicker,
  PriceScale,
  TimeScale,
  VolumeChart,
  AnnotationOverlay,
  Crosshair,
  TradingEnginePlayground,
} from "./components";

export { getDemoScenarios } from "./scenarios";
export {
  createTrendContinuationScenario,
  createBreakoutScenario,
  createLiquidityGrabScenario,
  createStopHuntScenario,
  createReversalScenario,
  createConsolidationScenario,
  createFalseBreakoutScenario,
} from "./scenarios";

export { buildCandlesFromSteps, repeatSteps, tags } from "./scenarios/generators";
export { buildVisibleSeries, interpolateCandle } from "./utils/candle-math";
export { formatPrice, formatVolume, formatTimestamp } from "./utils/format";
