import { BASE_CANDLE_DURATION_MS, type PlaybackSpeed } from "./constants";
import { easeCandleGrowth } from "../animations/candle-growth";
import type { PlaybackStatus } from "../types/playback";

export interface AnimationEngineOptions {
  reducedMotion?: boolean;
  onFrame?: (frame: AnimationFrameState) => void;
}

export interface AnimationFrameState {
  index: number;
  progress: number;
  status: PlaybackStatus;
  speed: PlaybackSpeed;
  timestamp: number;
}

/**
 * Animation engine — rAF-driven playback clock with seek / speed / loop.
 * Does not know about React; callers subscribe via `onFrame`.
 */
export class AnimationEngine {
  private status: PlaybackStatus = "idle";
  private speed: PlaybackSpeed = 1;
  private index = 0;
  private progress = 1;
  private totalCandles = 0;
  private loop = false;
  private reducedMotion = false;
  private rafId: number | null = null;
  private lastTimestamp: number | null = null;
  private onFrame: ((frame: AnimationFrameState) => void) | null = null;
  private onIndexComplete: ((index: number) => void) | null = null;
  private onEnded: (() => void) | null = null;

  configure(options: AnimationEngineOptions): void {
    if (options.reducedMotion !== undefined) this.reducedMotion = options.reducedMotion;
    if (options.onFrame) this.onFrame = options.onFrame;
  }

  setHandlers(handlers: {
    onFrame?: (frame: AnimationFrameState) => void;
    onIndexComplete?: (index: number) => void;
    onEnded?: () => void;
  }): void {
    if (handlers.onFrame) this.onFrame = handlers.onFrame;
    if (handlers.onIndexComplete) this.onIndexComplete = handlers.onIndexComplete;
    if (handlers.onEnded) this.onEnded = handlers.onEnded;
  }

  setTotalCandles(count: number): void {
    this.totalCandles = Math.max(count, 0);
    if (this.index >= this.totalCandles) {
      this.index = Math.max(this.totalCandles - 1, 0);
    }
  }

  getState(): AnimationFrameState {
    return {
      index: this.index,
      progress: this.progress,
      status: this.status,
      speed: this.speed,
      timestamp: performance.now(),
    };
  }

  play(): void {
    if (this.totalCandles === 0) return;
    if (this.status === "ended") {
      this.index = 0;
      this.progress = 0;
    }
    if (this.progress >= 1 && this.index < this.totalCandles - 1) {
      // Starting a fresh candle after a completed one
      this.progress = 0;
    } else if (this.progress >= 1 && this.index >= this.totalCandles - 1) {
      this.index = 0;
      this.progress = 0;
    }
    this.status = "playing";
    this.lastTimestamp = null;
    this.startLoop();
    this.emit();
  }

  pause(): void {
    if (this.status !== "playing") return;
    this.status = "paused";
    this.stopLoop();
    this.emit();
  }

  resume(): void {
    if (this.status !== "paused") return;
    this.status = "playing";
    this.lastTimestamp = null;
    this.startLoop();
    this.emit();
  }

  replay(): void {
    this.stopLoop();
    this.index = 0;
    this.progress = 0;
    this.status = "playing";
    this.lastTimestamp = null;
    this.startLoop();
    this.emit();
  }

  next(): void {
    if (this.totalCandles === 0) return;
    this.stopLoop();
    if (this.index < this.totalCandles - 1) {
      this.index += 1;
      this.progress = 1;
      this.status = "paused";
      this.onIndexComplete?.(this.index);
    } else {
      this.progress = 1;
      this.status = "ended";
      this.onEnded?.();
    }
    this.emit();
  }

  previous(): void {
    if (this.totalCandles === 0) return;
    this.stopLoop();
    this.index = Math.max(this.index - 1, 0);
    this.progress = 1;
    this.status = "paused";
    this.emit();
  }

  seek(index: number): void {
    if (this.totalCandles === 0) return;
    this.stopLoop();
    this.index = Math.min(Math.max(Math.floor(index), 0), this.totalCandles - 1);
    this.progress = 1;
    this.status = this.index >= this.totalCandles - 1 ? "ended" : "paused";
    this.emit();
  }

  setSpeed(speed: PlaybackSpeed): void {
    this.speed = speed;
    this.emit();
  }

  setLoop(loop: boolean): void {
    this.loop = loop;
  }

  destroy(): void {
    this.stopLoop();
    this.onFrame = null;
    this.onIndexComplete = null;
    this.onEnded = null;
  }

  private startLoop(): void {
    if (this.rafId !== null) return;
    const tick = (timestamp: number) => {
      this.rafId = requestAnimationFrame(tick);
      this.advance(timestamp);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastTimestamp = null;
  }

  private advance(timestamp: number): void {
    if (this.status !== "playing") return;

    if (this.lastTimestamp === null) {
      this.lastTimestamp = timestamp;
      return;
    }

    const delta = timestamp - this.lastTimestamp;
    this.lastTimestamp = timestamp;

    const duration = BASE_CANDLE_DURATION_MS / this.speed;
    const rawDelta = this.reducedMotion ? 1 : delta / duration;
    this.progress = Math.min(this.progress + rawDelta, 1);

    const eased = easeCandleGrowth(this.progress, this.reducedMotion);
    this.onFrame?.({
      index: this.index,
      progress: eased,
      status: this.status,
      speed: this.speed,
      timestamp,
    });

    if (this.progress >= 1) {
      this.onIndexComplete?.(this.index);

      if (this.index >= this.totalCandles - 1) {
        if (this.loop) {
          this.index = 0;
          this.progress = 0;
          return;
        }
        this.status = "ended";
        this.stopLoop();
        this.onEnded?.();
        this.emit();
        return;
      }

      this.index += 1;
      this.progress = 0;
    }
  }

  private emit(): void {
    const eased = easeCandleGrowth(this.progress, this.reducedMotion);
    this.onFrame?.(this.getStateWithProgress(eased));
  }

  private getStateWithProgress(progress: number): AnimationFrameState {
    return {
      index: this.index,
      progress,
      status: this.status,
      speed: this.speed,
      timestamp: typeof performance !== "undefined" ? performance.now() : 0,
    };
  }
}
