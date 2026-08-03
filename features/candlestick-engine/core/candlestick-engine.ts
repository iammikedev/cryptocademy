import type { Candle, InterpolatedCandle } from "../types/market";
import type { DrawingObject } from "../types/drawing";
import type { IndicatorId } from "../types/indicator";
import type { ReplaySpeed } from "../types/chart";
import type { SmcOverlay, SmcToggleId } from "../types/smc";
import type { TradeMetrics } from "../types/trade";
import type { ChartViewport } from "../types/viewport";

import { AnimationEngine } from "./animation-engine";
import { DataEngine } from "./data-engine";
import { DrawingEngine } from "./drawing-engine";
import { IndicatorEngine, type IndicatorBundle } from "./indicator-engine";
import { InteractionEngine } from "./interaction-engine";
import { RenderingEngine } from "./rendering-engine";
import { ReplayEngine, type ReplayState } from "./replay-engine";
import { SmcEngine } from "./smc-engine";
import { TradeEngine } from "./trade-engine";

export interface CandlestickEngineOptions {
  indicatorToggles?: Partial<Record<IndicatorId, boolean>>;
  smcToggles?: Partial<Record<SmcToggleId, boolean>>;
  prefersReducedMotion?: boolean;
  replayLoop?: boolean;
  chartWidth?: number;
}

export interface CandlestickSnapshot {
  candles: InterpolatedCandle[];
  allCandlesLength: number;
  replay: ReplayState;
  indicators: IndicatorBundle;
  drawings: DrawingObject[];
  smcOverlays: SmcOverlay[];
  tradeMetrics: TradeMetrics;
  viewport: ChartViewport;
}

export type SnapshotListener = (snapshot: CandlestickSnapshot) => void;

/**
 * Facade composing all pure TypeScript candlestick engines.
 */
export class CandlestickEngine {
  readonly data = new DataEngine();
  readonly replay = new ReplayEngine();
  readonly indicators = new IndicatorEngine();
  readonly drawings = new DrawingEngine();
  readonly smc = new SmcEngine();
  readonly trade = new TradeEngine();
  readonly animation = new AnimationEngine();
  readonly interaction = new InteractionEngine();
  readonly rendering = new RenderingEngine();

  private indicatorToggles: Partial<Record<IndicatorId, boolean>> = {};
  private smcToggles: Partial<Record<SmcToggleId, boolean>> = {};
  private listeners = new Set<SnapshotListener>();
  private rafId: number | null = null;
  private lastTickTime: number | null = null;
  private chartWidth = 800;

  constructor(options: CandlestickEngineOptions = {}) {
    this.indicatorToggles = options.indicatorToggles ?? {};
    this.smcToggles = options.smcToggles ?? {};
    this.chartWidth = options.chartWidth ?? 800;

    if (options.prefersReducedMotion !== undefined) {
      this.animation.prefersReducedMotion = options.prefersReducedMotion;
    }

    if (options.replayLoop !== undefined) {
      this.replay.setLoop(options.replayLoop);
    }

    this.replay.subscribe(() => this.emit());
    this.data.subscribe(() => this.emit());
  }

  bootstrap(candles: Candle[]): void {
    this.stopAnimationLoop();
    this.data.load(candles);
    this.replay.setCandles(candles);
    this.interaction.resetViewport(candles.length);
    this.emit();
  }

  play(): void {
    this.replay.play();
    this.startAnimationLoop();
    this.emit();
  }

  pause(): void {
    this.replay.pause();
    this.stopAnimationLoop();
    this.emit();
  }

  toggle(): void {
    const state = this.replay.getState();
    if (state.status === "playing") {
      this.pause();
    } else {
      this.play();
    }
  }

  next(): void {
    this.replay.next();
    this.processTradeOnCurrentCandle();
    this.emit();
  }

  previous(): void {
    this.replay.previous();
    this.emit();
  }

  seek(index: number): void {
    this.replay.seek(index);
    this.emit();
  }

  setSpeed(speed: ReplaySpeed): void {
    this.replay.setSpeed(speed);
    this.emit();
  }

  setLoop(loop: boolean): void {
    this.replay.setLoop(loop);
    this.emit();
  }

  setIndicatorToggle(id: IndicatorId, visible: boolean): void {
    this.indicatorToggles[id] = visible;
    this.emit();
  }

  setSmcToggle(id: SmcToggleId, visible: boolean): void {
    this.smcToggles[id] = visible;
    this.emit();
  }

  setChartWidth(width: number): void {
    this.chartWidth = width;
    this.emit();
  }

  tick(dtMs: number): void {
    this.replay.tick(dtMs);
    this.processTradeOnCurrentCandle();
    this.emit();
  }

  getSnapshot(): CandlestickSnapshot {
    const visible = this.replay.getVisibleCandles();
    const revealed = this.replay.getRevealedCandles();
    const indicatorSource = revealed.length > 0 ? revealed : this.data.getCandles();

    const prices = visible.flatMap((c) => [c.high, c.low]);
    const priceMin = prices.length > 0 ? Math.min(...prices) : 0;
    const priceMax = prices.length > 0 ? Math.max(...prices) : 1;

    const viewport = this.interaction.getViewport();
    this.rendering.setSize(this.chartWidth, 400);
    this.rendering.createScales(
      { width: this.chartWidth, height: 400 },
      viewport,
      priceMin,
      priceMax,
    );

    return {
      candles: visible,
      allCandlesLength: this.data.getLength(),
      replay: this.replay.getState(),
      indicators: this.indicators.computeAll(indicatorSource, this.indicatorToggles),
      drawings: this.drawings.getAll(),
      smcOverlays: this.smc.buildOverlays(indicatorSource, this.smcToggles),
      tradeMetrics: this.trade.getMetrics(),
      viewport,
    };
  }

  subscribe(listener: SnapshotListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  destroy(): void {
    this.stopAnimationLoop();
    this.animation.destroy();
    this.listeners.clear();
  }

  private emit(): void {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }

  private startAnimationLoop(): void {
    if (this.rafId !== null) return;

    const loop = (timestamp: number) => {
      this.rafId = requestAnimationFrame(loop);

      if (this.lastTickTime === null) {
        this.lastTickTime = timestamp;
        return;
      }

      const dt = timestamp - this.lastTickTime;
      this.lastTickTime = timestamp;

      if (this.replay.getState().status === "playing") {
        this.replay.tick(dt);
        this.processTradeOnCurrentCandle();
        this.emit();
      }
    };

    this.rafId = requestAnimationFrame(loop);
  }

  private stopAnimationLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastTickTime = null;
  }

  private processTradeOnCurrentCandle(): void {
    const state = this.replay.getState();
    const candle = this.data.getCandle(state.index);
    if (candle && state.progress >= 1) {
      this.trade.onCandle(candle, state.index);
    }
  }
}
