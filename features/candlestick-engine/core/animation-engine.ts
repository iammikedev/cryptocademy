export type EasingFn = (t: number) => number;

/** Linear interpolation. */
export function linear(t: number): number {
  return t;
}

/** Cubic ease-out. */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/** Cubic ease-in-out. */
export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export interface TweenConfig {
  id: string;
  from: number;
  to: number;
  duration: number;
  easing?: EasingFn;
  onUpdate: (value: number) => void;
  onComplete?: () => void;
}

interface ActiveTween extends TweenConfig {
  easing: EasingFn;
  startTime: number;
}

/**
 * rAF-driven tween runner with reduced-motion support.
 */
export class AnimationEngine {
  private tweens = new Map<string, ActiveTween>();
  private rafId: number | null = null;
  private lastTimestamp: number | null = null;
  prefersReducedMotion = false;

  registerTween(config: TweenConfig): void {
    const now = this.now();
    const easing = config.easing ?? easeOutCubic;

    if (this.prefersReducedMotion) {
      config.onUpdate(config.to);
      config.onComplete?.();
      return;
    }

    this.tweens.set(config.id, {
      ...config,
      easing,
      startTime: now,
    });

    this.startLoop();
  }

  cancel(id: string): void {
    this.tweens.delete(id);
    if (this.tweens.size === 0) this.stopLoop();
  }

  destroy(): void {
    this.tweens.clear();
    this.stopLoop();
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
    if (this.lastTimestamp === null) {
      this.lastTimestamp = timestamp;
    }

    const completed: string[] = [];

    for (const [id, tween] of this.tweens) {
      const elapsed = timestamp - tween.startTime;
      const rawT = tween.duration <= 0 ? 1 : Math.min(elapsed / tween.duration, 1);
      const easedT = tween.easing(rawT);
      const value = tween.from + (tween.to - tween.from) * easedT;

      tween.onUpdate(value);

      if (rawT >= 1) {
        tween.onComplete?.();
        completed.push(id);
      }
    }

    for (const id of completed) {
      this.tweens.delete(id);
    }

    if (this.tweens.size === 0) {
      this.stopLoop();
    }
  }

  private now(): number {
    return typeof performance !== "undefined" ? performance.now() : Date.now();
  }
}
