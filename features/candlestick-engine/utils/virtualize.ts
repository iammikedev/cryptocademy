/**
 * Virtualization helpers for candle rendering.
 */

import type { Viewport } from "../types/chart";
import { VIRTUALIZATION_OVERSCAN } from "./constants";
import { clamp } from "./math";

/** Inclusive/exclusive index window for rendering. */
export interface VisibleRange {
  /** Inclusive start index. */
  start: number;
  /** Exclusive end index. */
  end: number;
}

/**
 * Compute which candle indices fall inside the viewport (+ overscan).
 */
export function getVisibleRange(
  total: number,
  viewport: Viewport,
  overscan: number = VIRTUALIZATION_OVERSCAN,
): VisibleRange {
  if (total <= 0) return { start: 0, end: 0 };

  const visibleCount = Math.max(viewport.endIndex - viewport.startIndex, 1);
  const start = clamp(Math.floor(viewport.startIndex) - overscan, 0, total);
  const end = clamp(Math.ceil(viewport.startIndex + visibleCount) + overscan, start, total);

  return { start, end };
}
