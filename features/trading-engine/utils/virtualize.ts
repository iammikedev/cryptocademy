import { VIRTUALIZATION_OVERSCAN } from "../engine/constants";
import { clamp } from "./math";

export interface VirtualWindow {
  /** Inclusive start index to render. */
  start: number;
  /** Exclusive end index to render. */
  end: number;
}

/**
 * Compute which candle indices fall inside the viewport (+ overscan).
 */
export function computeVirtualWindow(
  totalCandles: number,
  startIndex: number,
  visibleCount: number,
  overscan: number = VIRTUALIZATION_OVERSCAN,
): VirtualWindow {
  if (totalCandles <= 0) return { start: 0, end: 0 };

  const start = clamp(Math.floor(startIndex) - overscan, 0, totalCandles);
  const end = clamp(Math.ceil(startIndex + visibleCount) + overscan, start, totalCandles);
  return { start, end };
}

/**
 * Candle body width from available plot width and visible count.
 */
export function candleSlotWidth(plotWidth: number, visibleCount: number): number {
  if (visibleCount <= 0 || plotWidth <= 0) return 1;
  return plotWidth / visibleCount;
}
