/**
 * Easing functions for candle / annotation animation.
 */

export type EasingFn = (t: number) => number;

export const easeLinear: EasingFn = (t) => t;

export const easeOutCubic: EasingFn = (t) => 1 - (1 - t) ** 3;

export const easeInOutCubic: EasingFn = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

export const easeOutQuad: EasingFn = (t) => 1 - (1 - t) * (1 - t);

/** Soft pulse wave oscillating 0→1→0. */
export function pulseWave(t: number): number {
  return 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
}
