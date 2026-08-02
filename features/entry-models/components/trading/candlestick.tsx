import type { ChartScale } from "../../utils/chart-scale";
import type { EntryCandle } from "../../types";
import { isBullish } from "../../utils/math";

export interface CandleRenderOptions {
  growth?: number;
  activeIndex?: number;
  pulseMs?: number;
}

/** Draw candlesticks onto a 2D canvas context. */
export function drawCandlesticks(
  ctx: CanvasRenderingContext2D,
  candles: readonly EntryCandle[],
  scale: ChartScale,
  options: CandleRenderOptions = {},
): void {
  const growth = options.growth ?? 1;
  const activeIndex = options.activeIndex;
  const pulse = options.pulseMs ? 0.5 + 0.5 * Math.sin(options.pulseMs / 220) : 1;

  for (let i = 0; i < candles.length; i++) {
    const candle = candles[i];
    if (!candle) continue;

    const x = scale.toX(i);
    const bull = isBullish(candle);
    const color = bull ? readCss("--chart-up", "#22c55e") : readCss("--chart-down", "#ef4444");

    const openY = scale.toY(candle.open);
    const closeY = scale.toY(candle.close);
    const highY = scale.toY(candle.high);
    const lowY = scale.toY(candle.low);

    const bodyTop = Math.min(openY, closeY);
    const bodyBot = Math.max(openY, closeY);
    const fullBody = Math.max(bodyBot - bodyTop, 1);
    const grownBody = fullBody * growth;
    const grownHigh = highY + (bodyTop - highY) * (1 - growth);
    const grownLow = lowY - (lowY - bodyBot) * (1 - growth);

    const isActive = activeIndex === i;
    ctx.globalAlpha = isActive ? 0.55 + 0.45 * pulse : 1;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = isActive ? 2 : 1.25;

    ctx.beginPath();
    ctx.moveTo(x, grownHigh);
    ctx.lineTo(x, grownLow);
    ctx.stroke();

    const w = scale.candleWidth;
    ctx.fillRect(x - w / 2, bodyTop + (fullBody - grownBody) / 2, w, grownBody);
    ctx.globalAlpha = 1;
  }
}

function readCss(variable: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}
