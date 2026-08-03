import type { DrawContext } from "../context";
import type { ChartScales } from "../scales";
import type { ChartTheme } from "../theme";
import type { Candle, InterpolatedCandle } from "../../types/candle";
import { isBullish } from "../../types/market";
import { getVisibleRange } from "../../utils/virtualize";
import type { Viewport } from "../../types/chart";

function hasProgress(candle: Candle | InterpolatedCandle): candle is InterpolatedCandle {
  return "progress" in candle && typeof candle.progress === "number";
}

function roundRect(
  ctx: DrawContext,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Draw candlesticks with rounded bodies, wicks, and growth interpolation.
 */
export function drawCandles(
  ctx: DrawContext,
  candles: (Candle | InterpolatedCandle)[],
  scales: ChartScales,
  theme: ChartTheme,
  viewport: Viewport,
): void {
  const range = getVisibleRange(candles.length, viewport);
  const bodyWidth = scales.candleWidth;
  const cornerRadius = Math.min(bodyWidth * 0.15, 2);

  for (let i = range.start; i < range.end; i += 1) {
    const candle = candles[i];
    if (!candle) continue;

    const x = scales.indexToX(i);
    const bullish = isBullish(candle);
    const color = candle.open === candle.close ? theme.mutedForeground : bullish ? theme.up : theme.down;

    let { open, high, low, close } = candle;
    if (hasProgress(candle) && candle.progress < 1) {
      const t = candle.progress;
      high = open + (high - open) * t;
      low = open + (low - open) * t;
      close = open + (close - open) * t;
    }

    const highY = scales.priceToY(high);
    const lowY = scales.priceToY(low);
    const openY = scales.priceToY(open);
    const closeY = scales.priceToY(close);
    const bodyTop = Math.min(openY, closeY);
    const bodyHeight = Math.max(Math.abs(closeY - openY), 1);

    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, highY);
    ctx.lineTo(x, bodyTop);
    ctx.moveTo(x, bodyTop + bodyHeight);
    ctx.lineTo(x, lowY);
    ctx.stroke();

    ctx.fillStyle = color;
    roundRect(ctx, x - bodyWidth / 2, bodyTop, bodyWidth, bodyHeight, cornerRadius);
    ctx.fill();

    if (hasProgress(candle) && candle.progress < 1) {
      ctx.save();
      ctx.globalAlpha = 0.25 + candle.progress * 0.5;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      roundRect(
        ctx,
        x - bodyWidth / 2 - 0.5,
        bodyTop - 0.5,
        bodyWidth + 1,
        bodyHeight + 1,
        cornerRadius,
      );
      ctx.stroke();
      ctx.restore();
    }
  }
}
