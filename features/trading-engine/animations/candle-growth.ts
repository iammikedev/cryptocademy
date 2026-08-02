import { easeOutCubic } from "./easing";

/**
 * Apply eased growth to a raw 0–1 candle progress value.
 * Reduced-motion callers should pass progress through unchanged (t === 1 instantly).
 */
export function easeCandleGrowth(progress: number, reducedMotion: boolean): number {
  if (reducedMotion) return progress >= 1 ? 1 : Math.min(progress * 4, 1);
  return easeOutCubic(Math.min(Math.max(progress, 0), 1));
}
