import type { EmaBundle } from "../engine/ema-engine";
import type { ChartScales } from "./scales";
import type { ChartThemeColors } from "./theme";
import { computeVirtualWindow } from "../utils/virtualize";

interface EmaVisibility {
  ema20: boolean;
  ema50: boolean;
  ema200: boolean;
}

/**
 * Draw EMA polylines with progressive reveal (only up to last non-null value).
 */
export function drawEma(
  ctx: CanvasRenderingContext2D,
  bundle: EmaBundle,
  scales: ChartScales,
  theme: ChartThemeColors,
  visibility: EmaVisibility,
  seriesLength: number,
): void {
  const series: Array<{ values: Array<number | null>; color: string; visible: boolean; width: number }> = [
    { values: bundle.ema20.values, color: theme.ema, visible: visibility.ema20, width: 1.5 },
    { values: bundle.ema50.values, color: theme.emaMid, visible: visibility.ema50, width: 1.5 },
    { values: bundle.ema200.values, color: theme.emaSlow, visible: visibility.ema200, width: 1.75 },
  ];

  const window = computeVirtualWindow(seriesLength, scales.startIndex, scales.visibleCount);

  for (const line of series) {
    if (!line.visible) continue;
    ctx.beginPath();
    ctx.strokeStyle = line.color;
    ctx.lineWidth = line.width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    let started = false;
    for (let i = window.start; i < window.end; i += 1) {
      const value = line.values[i];
      if (value === null || value === undefined) {
        started = false;
        continue;
      }
      const x = scales.toX(i);
      const y = scales.toY(value);
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }
}
