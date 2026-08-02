import type { PlaybackSpeed } from "./constants";
import { PLAYBACK_SPEEDS } from "./constants";
import { AnimationEngine } from "./animation-engine";
import { EventBus } from "./event-bus";
import type { EngineCandle } from "../types/candle";
import { normalizeCandle } from "../types/candle";
import type { Scenario, ScenarioCheckpoint } from "../types/scenario";
import type { PlaybackState, PlaybackStatus } from "../types/playback";

export interface MarketEngineState {
  candles: EngineCandle[];
  currentIndex: number;
  candleProgress: number;
  status: PlaybackStatus;
  speed: PlaybackSpeed;
  loop: boolean;
  scenarioId: string | null;
}

/**
 * Market engine — owns candle series + playback time control.
 * Delegates frame timing to AnimationEngine; emits lifecycle events.
 */
export class MarketEngine {
  private readonly bus: EventBus;
  private readonly animation: AnimationEngine;
  private candles: EngineCandle[] = [];
  private scenarioId: string | null = null;
  private checkpoints: ScenarioCheckpoint[] = [];
  private firedCheckpoints = new Set<string>();
  private loop = false;
  private speed: PlaybackSpeed = 1;
  private listeners = new Set<(state: MarketEngineState) => void>();

  constructor(bus?: EventBus) {
    this.bus = bus ?? new EventBus();
    this.animation = new AnimationEngine();
    this.wireAnimation();
  }

  get eventBus(): EventBus {
    return this.bus;
  }

  loadScenario(scenario: Scenario): void {
    this.animation.pause();
    this.candles = scenario.candles.map(normalizeCandle);
    this.scenarioId = scenario.meta.id;
    this.checkpoints = scenario.checkpoints;
    this.firedCheckpoints.clear();
    this.animation.setTotalCandles(this.candles.length);
    this.animation.seek(0);
    this.bus.emit("onScenarioStart", { scenarioId: scenario.meta.id });
    this.notify();
  }

  private wireAnimation(): void {
    this.animation.setHandlers({
      onFrame: (frame) => {
        this.notify();
        this.bus.emit("onTick", {
          time: frame.timestamp,
          index: frame.index,
          progress: frame.progress,
        });
      },
      onIndexComplete: (index) => {
        this.bus.emit("onAnimationComplete", { index });
        this.bus.emit("onCandle", { index });
        this.fireCheckpoints(index);
      },
      onEnded: () => {
        if (this.scenarioId) {
          this.bus.emit("onScenarioEnd", { scenarioId: this.scenarioId });
        }
        this.notify();
      },
    });
  }

  setReducedMotion(enabled: boolean): void {
    this.animation.configure({ reducedMotion: enabled });
  }

  play(): void {
    const before = this.animation.getState();
    if (before.status === "paused") {
      this.animation.resume();
      this.bus.emit("onResume", { index: before.index, speed: this.speed });
    } else {
      this.animation.play();
      this.bus.emit("onPlay", { index: this.animation.getState().index, speed: this.speed });
    }
    this.notify();
  }

  pause(): void {
    this.animation.pause();
    this.bus.emit("onPause", { index: this.animation.getState().index });
    this.notify();
  }

  resume(): void {
    this.animation.resume();
    this.bus.emit("onResume", { index: this.animation.getState().index, speed: this.speed });
    this.notify();
  }

  replay(): void {
    this.firedCheckpoints.clear();
    this.animation.replay();
    this.bus.emit("onPlay", { index: 0, speed: this.speed });
    if (this.scenarioId) {
      this.bus.emit("onScenarioStart", { scenarioId: this.scenarioId });
    }
    this.notify();
  }

  next(): void {
    this.animation.next();
    this.bus.emit("onNext", { index: this.animation.getState().index });
    this.fireCheckpoints(this.animation.getState().index);
    this.notify();
  }

  previous(): void {
    this.animation.previous();
    this.bus.emit("onPrevious", { index: this.animation.getState().index });
    this.notify();
  }

  seek(index: number): void {
    this.animation.seek(index);
    this.bus.emit("onSeek", { index: this.animation.getState().index });
    this.notify();
  }

  setSpeed(speed: PlaybackSpeed): void {
    if (!PLAYBACK_SPEEDS.includes(speed)) return;
    this.speed = speed;
    this.animation.setSpeed(speed);
    this.bus.emit("onSpeedChange", { speed });
    this.notify();
  }

  setLoop(loop: boolean): void {
    this.loop = loop;
    this.animation.setLoop(loop);
    this.notify();
  }

  getState(): MarketEngineState {
    const frame = this.animation.getState();
    return {
      candles: this.candles,
      currentIndex: frame.index,
      candleProgress: frame.progress,
      status: frame.status,
      speed: this.speed,
      loop: this.loop,
      scenarioId: this.scenarioId,
    };
  }

  getPlaybackState(): PlaybackState {
    const frame = this.animation.getState();
    return {
      status: frame.status,
      speed: this.speed,
      currentIndex: frame.index,
      candleProgress: frame.progress,
      loop: this.loop,
    };
  }

  getCurrentCandle(): EngineCandle | null {
    const { currentIndex } = this.getState();
    return this.candles[currentIndex] ?? null;
  }

  getVisibleCandles(): EngineCandle[] {
    const { currentIndex } = this.getState();
    return this.candles.slice(0, currentIndex + 1);
  }

  subscribe(listener: (state: MarketEngineState) => void): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  destroy(): void {
    this.animation.destroy();
    this.listeners.clear();
    this.bus.clear();
  }

  private fireCheckpoints(index: number): void {
    for (const checkpoint of this.checkpoints) {
      if (checkpoint.index === index && !this.firedCheckpoints.has(checkpoint.id)) {
        this.firedCheckpoints.add(checkpoint.id);
        this.bus.emit("onCheckpoint", { checkpoint });
      }
    }
  }

  private notify(): void {
    const state = this.getState();
    for (const listener of this.listeners) {
      listener(state);
    }
  }
}
