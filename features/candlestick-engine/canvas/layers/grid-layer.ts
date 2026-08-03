import type { DrawContext } from "../context";
import type { ChartLayoutRects } from "../layout";
import type { ChartScales } from "../scales";
import { nicePriceTicks as computePriceTicks, niceTimeStep as computeTimeStep } from "../scales";
import type { ChartTheme } from "../theme";
import type { Candle } from "../../types/market";

export interface GridLayerOptions {
  candles: Candle[];
}

/**
 * Draw adaptive horizontal price grid and vertical time grid lines.
 */
export function drawGrid(
  ctx: DrawContext,
  layout: ChartLayoutRects,
  scales: ChartScales,
  theme: ChartTheme,
  options: GridLayerOptions,
): void {
  const { candles } = options;
  const priceTicks = computePriceTicks(scales.priceMin, scales.priceMax, 6);
  const timeStep = computeTimeStep(scales.visibleCount, 6);
  const gridBottom = layout.volume.y + layout.volume.height;

  ctx.save();
  ctx.strokeStyle = theme.grid;
  ctx.lineWidth = 1;

  for (const tick of priceTicks) {
    const y = scales.priceToY(tick);
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(layout.plot.x, y);
    ctx.lineTo(layout.plot.x + layout.plot.width, y);
    ctx.stroke();
  }

  const start = Math.floor(scales.startIndex);
  for (let i = start; i < start + scales.visibleCount; i += timeStep) {
    const candle = candles[i];
    if (!candle) continue;
    const x = scales.indexToX(i);
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(x, layout.plot.y);
    ctx.lineTo(x, gridBottom);
    ctx.stroke();
  }

  ctx.globalAlpha = 1;
  ctx.restore();
}
