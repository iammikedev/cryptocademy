import { AnnotationEngine } from "./annotation-engine";
import { EmaEngine, type EmaBundle } from "./ema-engine";
import { EventBus } from "./event-bus";
import { MarketEngine } from "./market-engine";
import { MarketStructureEngine } from "./market-structure-engine";
import { ScenarioEngine } from "./scenario-engine";
import { VolumeEngine, type VolumeSnapshot } from "./volume-engine";
import type { PlaybackSpeed } from "./constants";
import type { AnimatedAnnotation } from "../types/annotation";
import type { EngineEventHandler, EngineEventName, Unsubscribe } from "../types/events";
import type { MarketStructureSnapshot } from "../types/market-structure";
import type { Scenario, ScenarioProgress } from "../types/scenario";
import type { TradingSnapshot } from "../types/playback";
import { buildVisibleSeries } from "../utils/candle-math";

export interface TradingEngineSnapshot {
  market: ReturnType<MarketEngine["getState"]>;
  trading: TradingSnapshot;
  structure: MarketStructureSnapshot;
  ema: EmaBundle;
  volume: VolumeSnapshot;
  annotations: AnimatedAnnotation[];
  progress: ScenarioProgress | null;
}

/**
 * TradingEngine — React-free facade composing all sub-engines.
 *
 * TradingEngine → Chart Renderer → Lesson Controller → React Components
 */
export class TradingEngine {
  readonly events: EventBus;
  readonly market: MarketEngine;
  readonly scenarios: ScenarioEngine;
  readonly annotations: AnnotationEngine;
  readonly ema: EmaEngine;
  readonly volume: VolumeEngine;
  readonly structure: MarketStructureEngine;

  private completedCheckpoints = new Set<string>();
  private cachedEma: EmaBundle | null = null;
  private cachedStructure: MarketStructureSnapshot | null = null;
  private cachedVolume: VolumeSnapshot | null = null;
  private lastCandleCount = 0;

  constructor() {
    this.events = new EventBus();
    this.market = new MarketEngine(this.events);
    this.scenarios = new ScenarioEngine();
    this.annotations = new AnnotationEngine();
    this.ema = new EmaEngine();
    this.volume = new VolumeEngine();
    this.structure = new MarketStructureEngine();

    this.events.on("onCheckpoint", ({ checkpoint }) => {
      this.completedCheckpoints.add(checkpoint.id);
    });
    this.events.on("onScenarioStart", () => {
      this.completedCheckpoints.clear();
      this.invalidateCaches();
    });
  }

  /** Register demo / lesson scenarios and optionally activate one. */
  bootstrap(scenarios: Scenario[], activeId?: string): void {
    this.scenarios.registerAll(scenarios);
    if (activeId) {
      this.loadScenario(activeId);
    } else if (scenarios[0]) {
      this.loadScenario(scenarios[0].meta.id);
    }
  }

  loadScenario(id: string): boolean {
    const scenario = this.scenarios.setActive(id);
    if (!scenario) return false;
    this.completedCheckpoints.clear();
    this.invalidateCaches();
    this.market.loadScenario(scenario);
    this.rebuildCaches(scenario.candles.length);
    return true;
  }

  setReducedMotion(enabled: boolean): void {
    this.market.setReducedMotion(enabled);
  }

  play(): void {
    this.market.play();
  }

  pause(): void {
    this.market.pause();
  }

  resume(): void {
    this.market.resume();
  }

  replay(): void {
    this.completedCheckpoints.clear();
    this.market.replay();
  }

  next(): void {
    this.market.next();
  }

  previous(): void {
    this.market.previous();
  }

  seek(index: number): void {
    this.market.seek(index);
  }

  setSpeed(speed: PlaybackSpeed): void {
    this.market.setSpeed(speed);
  }

  setLoop(loop: boolean): void {
    this.market.setLoop(loop);
  }

  on<E extends EngineEventName>(event: E, handler: EngineEventHandler<E>): Unsubscribe {
    return this.events.on(event, handler);
  }

  subscribe(listener: (snapshot: TradingEngineSnapshot) => void): () => void {
    return this.market.subscribe(() => {
      listener(this.getSnapshot());
    });
  }

  getSnapshot(): TradingEngineSnapshot {
    const market = this.market.getState();
    const scenario = this.scenarios.getActive();
    const visible = market.candles.slice(0, market.currentIndex + 1);

    if (market.candles.length !== this.lastCandleCount) {
      this.rebuildCaches(market.candles.length);
    }

    const emaFull = this.cachedEma ?? this.ema.compute(market.candles);
    const ema = this.ema.slice(emaFull, market.currentIndex);
    const structure = this.structure.detect(visible);
    const volume = this.volume.compute(visible);
    const annotations = scenario
      ? this.annotations.resolve(
          scenario.annotations,
          market.currentIndex,
          market.candleProgress,
          typeof performance !== "undefined" ? performance.now() : 0,
        )
      : [];

    const currentCandle = visible[visible.length - 1] ?? null;
    const progress = scenario
      ? this.scenarios.computeProgress(scenario, market.currentIndex, [
          ...this.completedCheckpoints,
        ])
      : null;

    const trading: TradingSnapshot = {
      currentPrice: currentCandle?.close ?? 0,
      currentCandle,
      bias: structure.bias,
      volumeProfile: volume.profile,
      playback: this.market.getPlaybackState(),
      scenarioProgressPercent: progress?.percentComplete ?? 0,
    };

    return {
      market,
      trading,
      structure,
      ema,
      volume,
      annotations,
      progress,
    };
  }

  /** Visible interpolated series for the renderer. */
  getRenderSeries() {
    const { candles, currentIndex, candleProgress } = this.market.getState();
    return buildVisibleSeries(candles, currentIndex, candleProgress);
  }

  destroy(): void {
    this.market.destroy();
    this.scenarios.clear();
    this.completedCheckpoints.clear();
    this.invalidateCaches();
  }

  private rebuildCaches(count: number): void {
    const candles = this.market.getState().candles;
    this.cachedEma = this.ema.compute(candles);
    this.cachedStructure = this.structure.detect(candles);
    this.cachedVolume = this.volume.compute(candles);
    this.lastCandleCount = count;
  }

  private invalidateCaches(): void {
    this.cachedEma = null;
    this.cachedStructure = null;
    this.cachedVolume = null;
    this.lastCandleCount = 0;
  }
}
