import type { CrosshairState } from "../types/playback";
import type { ChartLayoutRects } from "./layout";
import type { ChartScales } from "./scales";
import type { ChartThemeColors } from "./theme";
import { formatPrice, formatTimestamp } from "../utils/format";
import type { InterpolatedCandle } from "../types/candle";

/**
 * Draw crosshair lines + floating price/time tags.
 */
export function drawCrosshair(
  ctx: CanvasRenderingContext2D,
  crosshair: CrosshairState,
  scales: ChartScales,
  layout: ChartLayoutRects,
  theme: ChartThemeColors,
  candle: InterpolatedCandle | null,
): void {
  if (!crosshair.visible) return;

  ctx.save();
  ctx.strokeStyle = theme.crosshair;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);

  ctx.beginPath();
  ctx.moveTo(crosshair.x, layout.plot.y);
  ctx.lineTo(crosshair.x, layout.volume.y + layout.volume.height);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(layout.plot.x, crosshair.y);
  ctx.lineTo(layout.plot.x + layout.plot.width, crosshair.y);
  ctx.stroke();

  ctx.setLineDash([]);

  if (crosshair.price !== null) {
    const label = formatPrice(crosshair.price);
    ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
    const width = ctx.measureText(label).width + 10;
    const y = crosshair.y;
    ctx.fillStyle = theme.crosshair;
    ctx.fillRect(layout.priceScale.x + 4, y - 8, width, 16);
    ctx.fillStyle = theme.text;
    ctx.fillText(label, layout.priceScale.x + 8, y + 3);
  }

  if (candle) {
    const label = formatTimestamp(candle.time);
    ctx.font = "10px ui-sans-serif, system-ui, sans-serif";
    const width = ctx.measureText(label).width + 10;
    ctx.fillStyle = theme.crosshair;
    ctx.fillRect(crosshair.x - width / 2, layout.timeScale.y + 4, width, 16);
    ctx.fillStyle = theme.text;
    ctx.fillText(label, crosshair.x - width / 2 + 5, layout.timeScale.y + 15);
  }

  ctx.restore();
}
