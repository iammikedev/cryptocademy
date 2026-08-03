import type { DrawContext } from "../context";
import type { ChartLayoutRects } from "../layout";
import type { ChartScales } from "../scales";
import { nicePriceTicks as computePriceTicks, niceTimeStep as computeTimeStep } from "../scales";
import type { ChartTheme } from "../theme";
import type { Candle } from "../../types/market";
import { formatPrice, formatTimestamp } from "../../utils/format";

/**
 * Draw price axis (right) and time axis (bottom) labels.
 */
export function drawAxes(
  ctx: DrawContext,
  layout: ChartLayoutRects,
  scales: ChartScales,
  theme: ChartTheme,
  candles: Candle[],
): void {
  const priceTicks = computePriceTicks(scales.priceMin, scales.priceMax, 6);
  const timeStep = computeTimeStep(scales.visibleCount, 6);

  ctx.save();
  ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillStyle = theme.mutedForeground;

  for (const tick of priceTicks) {
    const y = scales.priceToY(tick);
    ctx.fillText(formatPrice(tick), layout.priceScale.x + 8, y + 3);
  }

  const start = Math.floor(scales.startIndex);
  for (let i = start; i < start + scales.visibleCount; i += timeStep) {
    const candle = candles[i];
    if (!candle) continue;
    const x = scales.indexToX(i);
    const label = formatTimestamp(candle.time);
    ctx.fillText(label, x - 28, layout.timeScale.y + 16);
  }

  const last = candles[candles.length - 1];
  if (last) {
    const y = scales.priceToY(last.close);
    const label = formatPrice(last.close);
    const isUp = last.close >= last.open;
    ctx.fillStyle = isUp ? theme.up : theme.down;
    ctx.fillRect(layout.priceScale.x + 4, y - 8, 52, 16);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(label, layout.priceScale.x + 8, y + 3);
  }

  ctx.restore();
}
