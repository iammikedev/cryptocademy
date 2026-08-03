import type { DrawContext } from "../context";
import type { ChartLayoutRects } from "../layout";
import type { ChartScales } from "../scales";
import type { ChartTheme } from "../theme";
import type { Candle } from "../../types/candle";
import { isBullish } from "../../types/market";
import { getVisibleRange } from "../../utils/virtualize";
import type { Viewport } from "../../types/chart";

/**
 * Draw volume histogram bars in the volume pane.
 */
export function drawVolume(
  ctx: DrawContext,
  candles: Candle[],
  layout: ChartLayoutRects,
  scales: ChartScales,
  theme: ChartTheme,
  viewport: Viewport,
): void {
  const range = getVisibleRange(candles.length, viewport);
  let maxVolume = 0;

  for (let i = range.start; i < range.end; i += 1) {
    const vol = candles[i]?.volume ?? 0;
    if (vol > maxVolume) maxVolume = vol;
  }

  for (let i = range.start; i < range.end; i += 1) {
    const candle = candles[i];
    if (!candle || candle.volume <= 0) continue;

    const x = scales.indexToX(i);
    const y = scales.toVolumeY(candle.volume, maxVolume);
    const height = layout.volume.y + layout.volume.height - y;
    const color = isBullish(candle) ? theme.up : theme.down;

    ctx.globalAlpha = 0.45;
    ctx.fillStyle = color || theme.volume;
    ctx.fillRect(x - scales.candleWidth / 2, y, scales.candleWidth, Math.max(height, 1));
    ctx.globalAlpha = 1;
  }
}
