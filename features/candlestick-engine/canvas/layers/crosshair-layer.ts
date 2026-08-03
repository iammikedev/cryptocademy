import type { DrawContext } from "../context";
import type { ChartLayoutRects } from "../layout";
import type { ChartScales } from "../scales";
import type { ChartTheme } from "../theme";
import type { Crosshair } from "../../types/chart";
import type { Candle } from "../../types/market";
import { formatPrice, formatTimestamp } from "../../utils/format";

export interface CrosshairLayerOptions {
  showPriceLabel?: boolean;
  showTimeLabel?: boolean;
}

/**
 * Draw crosshair H+V lines and optional price/time label pills.
 */
export function drawCrosshair(
  ctx: DrawContext,
  crosshair: Crosshair,
  layout: ChartLayoutRects,
  scales: ChartScales,
  theme: ChartTheme,
  candle: Candle | null,
  options: CrosshairLayerOptions = {},
): void {
  if (!crosshair.visible) return;

  const { showPriceLabel = true, showTimeLabel = true } = options;
  const gridBottom = layout.volume.y + layout.volume.height;

  ctx.save();
  ctx.strokeStyle = theme.crosshair;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);

  ctx.beginPath();
  ctx.moveTo(crosshair.x, layout.plot.y);
  ctx.lineTo(crosshair.x, gridBottom);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(layout.plot.x, crosshair.y);
  ctx.lineTo(layout.plot.x + layout.plot.width, crosshair.y);
  ctx.stroke();

  ctx.setLineDash([]);

  if (showPriceLabel) {
    const price = crosshair.price ?? scales.yToPrice(crosshair.y);
    const label = formatPrice(price);
    ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
    const width = ctx.measureText(label).width + 10;
    ctx.fillStyle = theme.crosshair;
    ctx.fillRect(layout.priceScale.x + 4, crosshair.y - 8, width, 16);
    ctx.fillStyle = theme.foreground;
    ctx.fillText(label, layout.priceScale.x + 8, crosshair.y + 3);
  }

  if (showTimeLabel && candle) {
    const label = formatTimestamp(candle.time);
    ctx.font = "10px ui-sans-serif, system-ui, sans-serif";
    const width = ctx.measureText(label).width + 10;
    ctx.fillStyle = theme.crosshair;
    ctx.fillRect(crosshair.x - width / 2, layout.timeScale.y + 4, width, 16);
    ctx.fillStyle = theme.foreground;
    ctx.fillText(label, crosshair.x - width / 2 + 5, layout.timeScale.y + 15);
  }

  ctx.restore();
}
