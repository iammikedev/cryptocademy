export type { CandleTag, CandleTrend, CandleZoneMeta, EngineCandle, InterpolatedCandle } from "./candle";
export { isBullishCandle, normalizeCandle, resolveCandleTrend } from "./candle";

export type {
  AnimatedAnnotation,
  Annotation,
  AnnotationAnimation,
  AnnotationKind,
  AnnotationPoint,
  AnnotationStyle,
} from "./annotation";

export type {
  ExpectedUserAction,
  Scenario,
  ScenarioArchetype,
  ScenarioCheckpoint,
  ScenarioEvent,
  ScenarioMetadata,
  ScenarioProgress,
} from "./scenario";

export type { EngineEventHandler, EngineEventMap, EngineEventName, Unsubscribe } from "./events";

export type {
  MarketBias,
  MarketStructureSnapshot,
  StructureLabel,
  StructurePoint,
  SwingKind,
  SwingPoint,
} from "./market-structure";

export type {
  ChartViewport,
  CrosshairState,
  EmaSeries,
  PlaybackState,
  PlaybackStatus,
  TradingSnapshot,
  VolumeBucket,
} from "./playback";

export type { PlaybackSpeed } from "../engine/constants";
export { PLAYBACK_SPEEDS } from "../engine/constants";
