import type { ChartScale } from "../../utils/chart-scale";

export function drawEma(
  ctx: CanvasRenderingContext2D,
  values: readonly (number | null)[],
  scale: ChartScale,
  options?: { color?: string; lineWidth?: number; reveal?: number },
): void {
  const color = options?.color ?? readCss("--chart-ema", "#60a5fa");
  const lineWidth = options?.lineWidth ?? 2;
  const reveal = options?.reveal ?? values.length;

  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  let started = false;
  for (let i = 0; i < Math.min(values.length, reveal); i++) {
    const v = values[i];
    if (v === null || v === undefined) continue;
    const x = scale.toX(i);
    const y = scale.toY(v);
    if (!started) {
      ctx.moveTo(x, y);
      started = true;
    } else {
      ctx.lineTo(x, y);
    }
  }
  if (started) ctx.stroke();
}

function readCss(variable: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}
