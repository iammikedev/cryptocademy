import type { ChartScale } from "../../utils/chart-scale";
import type { HorizontalLevel } from "../../types";

export function drawSupportResistance(
  ctx: CanvasRenderingContext2D,
  levels: readonly HorizontalLevel[],
  scale: ChartScale,
  options?: { slide?: number; candleCount?: number },
): void {
  const slide = options?.slide ?? 1;
  const count = options?.candleCount ?? 1;

  for (const level of levels) {
    const y = scale.toY(level.price);
    const from = level.fromIndex ?? 0;
    const to = level.toIndex ?? count - 1;
    const x1 = scale.toX(from);
    const x2 = scale.toX(to);
    const drawnX2 = x1 + (x2 - x1) * slide;

    const color =
      level.kind === "support"
        ? readCss("--chart-support", "#22c55e")
        : level.kind === "resistance"
          ? readCss("--chart-resistance", "#ef4444")
          : readCss("--chart-ema", "#60a5fa");

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(drawnX2, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    if (level.label) {
      ctx.fillStyle = color;
      ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
      ctx.fillText(level.label, x1 + 4, y - 6);
    }
  }
}

function readCss(variable: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}
