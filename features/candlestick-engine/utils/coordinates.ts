/**
 * Coordinate transforms between price/index space and pixel space.
 */

import type { Viewport } from "../types/chart";
import { mapRange } from "./math";

/** Plot rectangle within the chart canvas. */
export interface ChartPlotLayout {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Precomputed scale helpers for coordinate conversion. */
export interface CoordinateScales {
  slotWidth: number;
  priceMin: number;
  priceMax: number;
}

/**
 * Build scale helpers from layout and viewport.
 */
export function createCoordinateScales(
  layout: ChartPlotLayout,
  viewport: Viewport,
): CoordinateScales {
  const visibleCount = Math.max(viewport.endIndex - viewport.startIndex, 1);
  const slotWidth = (layout.width / visibleCount) * viewport.zoom;

  return {
    slotWidth,
    priceMin: viewport.minPrice,
    priceMax: viewport.maxPrice,
  };
}

/**
 * Convert a price to canvas Y coordinate.
 */
export function priceToY(
  price: number,
  layout: ChartPlotLayout,
  viewport: Viewport,
  scales?: CoordinateScales,
): number {
  const { priceMin, priceMax } = scales ?? createCoordinateScales(layout, viewport);
  return (
    mapRange(price, priceMin, priceMax, layout.y + layout.height, layout.y) + viewport.offsetY
  );
}

/**
 * Convert canvas Y coordinate to price.
 */
export function yToPrice(
  y: number,
  layout: ChartPlotLayout,
  viewport: Viewport,
  scales?: CoordinateScales,
): number {
  const { priceMin, priceMax } = scales ?? createCoordinateScales(layout, viewport);
  const adjustedY = y - viewport.offsetY;
  return mapRange(adjustedY, layout.y + layout.height, layout.y, priceMin, priceMax);
}

/**
 * Convert a candle index to canvas X coordinate (center of slot).
 */
export function indexToX(
  index: number,
  layout: ChartPlotLayout,
  viewport: Viewport,
  scales?: CoordinateScales,
): number {
  const { slotWidth } = scales ?? createCoordinateScales(layout, viewport);
  return layout.x + (index - viewport.startIndex + 0.5) * slotWidth + viewport.offsetX;
}

/**
 * Convert canvas X coordinate to nearest candle index.
 */
export function xToIndex(
  x: number,
  layout: ChartPlotLayout,
  viewport: Viewport,
  scales?: CoordinateScales,
): number {
  const { slotWidth } = scales ?? createCoordinateScales(layout, viewport);
  if (slotWidth <= 0) return viewport.startIndex;
  const adjustedX = x - layout.x - viewport.offsetX;
  return viewport.startIndex + adjustedX / slotWidth - 0.5;
}
