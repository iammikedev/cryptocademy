import type { VolumeBar } from "../engine/volume-engine";
import type { ChartLayoutRects } from "./layout";
import type { ChartScales } from "./scales";
import type { ChartThemeColors } from "./theme";
import { computeVirtualWindow } from "../utils/virtualize";

/**
 * Animated volume histogram under the price pane.
 */
export function drawVolume(
  ctx: CanvasRenderingContext2D,
  bars: VolumeBar[],
  candlesLength: number,
  scales: ChartScales,
  layout: ChartLayoutRects,
  theme: ChartThemeColors,
  maxVolume: number,
  volumes: number[],
): void {
  const window = computeVirtualWindow(candlesLength, scales.startIndex, scales.visibleCount);

  for (let i = window.start; i < window.end; i += 1) {
    const bar = bars[i];
    const volume = volumes[i] ?? bar?.volume ?? 0;
    if (volume <= 0) continue;

    const x = scales.toX(i);
    const y = scales.toVolumeY(volume);
    const height = layout.volume.y + layout.volume.height - y;
    const color = bar?.bullish ? theme.up : theme.down;

    ctx.globalAlpha = bar?.isSpike ? 0.75 : 0.4;
    ctx.fillStyle = color || theme.volume;
    ctx.fillRect(x - scales.candleWidth / 2, y, scales.candleWidth, Math.max(height, 1));
    ctx.globalAlpha = 1;
  }
}
