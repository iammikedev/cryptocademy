import { BASE_CANDLE_DURATION_MS } from "../utils/constants";
import { REPLAY_SPEEDS } from "../types/chart";
import type { Candle, InterpolatedCandle } from "../types/market";
import type { ReplaySpeed } from "../types/chart";

export type ReplayStatus = "idle" | "playing" | "paused";

export interface ReplayState {
  index: number;
  progress: number;
  status: ReplayStatus;
  speed: ReplaySpeed;
  loop: boolean;
}

export type ReplayListener = (state: ReplayState) => void;

function isReplaySpeed(value: number): value is ReplaySpeed {
  return (REPLAY_SPEEDS as readonly number[]).includes(value);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Candle replay with progress-based interpolation of the forming bar.
 */
export class ReplayEngine {
  private candles: Candle[] = [];
  private index = 0;
  private progress = 1;
  private status: ReplayStatus = "idle";
  private speed: ReplaySpeed = 1;
  private loop = false;
  private listeners = new Set<ReplayListener>();

  setCandles(candles: Candle[]): void {
    this.candles = candles;
    this.index = 0;
    this.progress = candles.length > 0 ? 0 : 1;
    this.status = "idle";
    this.notify();
  }

  getState(): ReplayState {
    return {
      index: this.index,
      progress: this.progress,
      status: this.status,
      speed: this.speed,
      loop: this.loop,
    };
  }

  play(): void {
    if (this.candles.length === 0) return;

    if (this.status === "idle" || (this.index >= this.candles.length - 1 && this.progress >= 1)) {
      if (this.index >= this.candles.length - 1 && !this.loop) {
        this.index = 0;
        this.progress = 0;
      } else if (this.progress >= 1 && this.index < this.candles.length - 1) {
        this.progress = 0;
      }
    }

    this.status = "playing";
    this.notify();
  }

  pause(): void {
    if (this.status !== "playing") return;
    this.status = "paused";
    this.notify();
  }

  toggle(): void {
    if (this.status === "playing") {
      this.pause();
    } else {
      this.play();
    }
  }

  next(): void {
    if (this.candles.length === 0) return;

    if (this.index < this.candles.length - 1) {
      this.index += 1;
      this.progress = 1;
    } else {
      this.progress = 1;
    }

    this.status = "paused";
    this.notify();
  }

  previous(): void {
    if (this.candles.length === 0) return;

    this.index = Math.max(this.index - 1, 0);
    this.progress = 1;
    this.status = "paused";
    this.notify();
  }

  seek(index: number): void {
    if (this.candles.length === 0) return;

    this.index = Math.min(Math.max(Math.floor(index), 0), this.candles.length - 1);
    this.progress = 1;
    this.status = "paused";
    this.notify();
  }

  setSpeed(speed: ReplaySpeed): void {
    if (!isReplaySpeed(speed)) return;
    this.speed = speed;
    this.notify();
  }

  setLoop(loop: boolean): void {
    this.loop = loop;
    this.notify();
  }

  tick(dtMs: number): void {
    if (this.status !== "playing" || this.candles.length === 0) return;

    const duration = BASE_CANDLE_DURATION_MS / this.speed;
    const delta = duration <= 0 ? 1 : dtMs / duration;
    this.progress = Math.min(this.progress + delta, 1);

    if (this.progress >= 1) {
      if (this.index >= this.candles.length - 1) {
        if (this.loop) {
          this.index = 0;
          this.progress = 0;
        } else {
          this.status = "idle";
        }
        this.notify();
        return;
      }

      this.index += 1;
      this.progress = 0;
    }

    this.notify();
  }

  getVisibleCandles(): InterpolatedCandle[] {
    if (this.candles.length === 0) return [];

    const result: InterpolatedCandle[] = [];

    for (let i = 0; i < this.index; i += 1) {
      const candle = this.candles[i];
      if (!candle) continue;
      result.push({ ...candle, progress: 1 });
    }

    const forming = this.candles[this.index];
    if (forming) {
      result.push(this.interpolateCandle(forming, this.progress));
    }

    return result;
  }

  getRevealedCandles(): Candle[] {
    return this.candles.slice(0, this.index + 1);
  }

  subscribe(listener: ReplayListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private interpolateCandle(candle: Candle, progress: number): InterpolatedCandle {
    const t = Math.max(0, Math.min(progress, 1));

    return {
      time: candle.time,
      open: candle.open,
      close: lerp(candle.open, candle.close, t),
      high: lerp(candle.open, candle.high, t),
      low: lerp(candle.open, candle.low, t),
      volume: candle.volume * t,
      progress: t,
    };
  }

  private notify(): void {
    const state = this.getState();
    for (const listener of this.listeners) {
      listener(state);
    }
  }
}
