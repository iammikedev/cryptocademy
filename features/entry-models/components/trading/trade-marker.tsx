import type { ChartScale } from "../../utils/chart-scale";
import type { TradeLevels } from "../../types";

export function drawTradeMarkers(
  ctx: CanvasRenderingContext2D,
  levels: TradeLevels,
  scale: ChartScale,
  options?: { pulseMs?: number; entryIndex?: number },
): void {
  const pulse = options?.pulseMs ? 0.55 + 0.45 * Math.sin(options.pulseMs / 180) : 1;
  const entryIndex = options?.entryIndex ?? Math.floor((scale.width / scale.slot) * 0.55);
  const x = scale.toX(Math.min(Math.max(entryIndex, 0), 200));

  const entryY = scale.toY(levels.entry);
  const stopY = scale.toY(levels.stop);
  const tpY = scale.toY(levels.takeProfit);

  // Risk / reward zones
  ctx.fillStyle = "rgba(239,68,68,0.12)";
  ctx.fillRect(
    scale.paddingX,
    Math.min(entryY, stopY),
    scale.width - scale.paddingX * 2,
    Math.abs(stopY - entryY),
  );
  ctx.fillStyle = "rgba(34,197,94,0.12)";
  ctx.fillRect(
    scale.paddingX,
    Math.min(entryY, tpY),
    scale.width - scale.paddingX * 2,
    Math.abs(tpY - entryY),
  );

  drawLine(ctx, scale, entryY, readCss("--chart-entry", "#60a5fa"), "Entry");
  drawLine(ctx, scale, stopY, readCss("--chart-stop", "#ef4444"), "Stop", pulse);
  drawLine(ctx, scale, tpY, readCss("--chart-target", "#22c55e"), "TP", pulse);

  // Entry pulse marker
  ctx.beginPath();
  ctx.fillStyle = readCss("--chart-entry", "#60a5fa");
  ctx.globalAlpha = pulse;
  ctx.arc(x, entryY, 5 + pulse * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawLine(
  ctx: CanvasRenderingContext2D,
  scale: ChartScale,
  y: number,
  color: string,
  label: string,
  flash = 1,
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.5 + 0.5 * flash;
  ctx.beginPath();
  ctx.moveTo(scale.paddingX, y);
  ctx.lineTo(scale.width - scale.paddingX, y);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = color;
  ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(label, scale.width - scale.paddingX - 36, y - 5);
}

function readCss(variable: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}
