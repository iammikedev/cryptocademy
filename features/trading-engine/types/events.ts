/**
 * Engine event system types — fully event-driven playback lifecycle.
 */

import type { ScenarioCheckpoint } from "./scenario";

export type EngineEventMap = {
  onPlay: { index: number; speed: number };
  onPause: { index: number };
  onResume: { index: number; speed: number };
  onNext: { index: number };
  onPrevious: { index: number };
  onSeek: { index: number };
  onSpeedChange: { speed: number };
  onScenarioStart: { scenarioId: string };
  onScenarioEnd: { scenarioId: string };
  onCheckpoint: { checkpoint: ScenarioCheckpoint };
  onCandle: { index: number };
  onAnimationComplete: { index: number };
  onTick: { time: number; index: number; progress: number };
};

export type EngineEventName = keyof EngineEventMap;

export type EngineEventHandler<E extends EngineEventName> = (payload: EngineEventMap[E]) => void;

export type Unsubscribe = () => void;
