import type { ChartLayoutRects } from "./layout";
import { nicePriceTicks, type ChartScales } from "./scales";
import type { ChartThemeColors } from "./theme";
import { formatPrice, formatTimestamp } from "../utils/format";
import type { InterpolatedCandle } from "../types/candle";

/**
 * Grid + price / time scale labels.
 */
export function drawScales(
  ctx: CanvasRenderingContext2D,
  layout: ChartLayoutRects,
  scales: ChartScales,
  theme: ChartThemeColors,
  candles: InterpolatedCandle[],
): void {
  const ticks = nicePriceTicks(scales.priceMin, scales.priceMax, 6);

  ctx.save();
  ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillStyle = theme.textMuted;
  ctx.strokeStyle = theme.grid;
  ctx.lineWidth = 1;

  for (const tick of ticks) {
    const y = scales.toY(tick);
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(layout.plot.x, y);
    ctx.lineTo(layout.plot.x + layout.plot.width, y);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillText(formatPrice(tick), layout.priceScale.x + 8, y + 3);
  }

  // Vertical time labels
  const step = Math.max(Math.floor(scales.visibleCount / 6), 1);
  const start = Math.floor(scales.startIndex);
  for (let i = start; i < start + scales.visibleCount; i += step) {
    const candle = candles[i];
    if (!candle) continue;
    const x = scales.toX(i);
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(x, layout.plot.y);
    ctx.lineTo(x, layout.volume.y + layout.volume.height);
    ctx.stroke();
    ctx.globalAlpha = 1;
    const label = formatTimestamp(candle.time);
    ctx.fillText(label, x - 28, layout.timeScale.y + 16);
  }

  // Last price tag
  const last = candles[candles.length - 1];
  if (last) {
    const y = scales.toY(last.close);
    const label = formatPrice(last.close);
    const isUp = last.close >= last.open;
    ctx.fillStyle = isUp ? theme.up : theme.down;
    ctx.fillRect(layout.priceScale.x + 4, y - 8, 52, 16);
    ctx.fillStyle = "#fff";
    ctx.fillText(label, layout.priceScale.x + 8, y + 3);
  }

  ctx.restore();
}
