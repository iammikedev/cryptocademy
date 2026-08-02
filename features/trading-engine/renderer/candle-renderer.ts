import type { InterpolatedCandle } from "../types/candle";
import type { ChartScales } from "./scales";
import type { ChartThemeColors } from "./theme";
import { computeVirtualWindow } from "../utils/virtualize";

/**
 * Draw candlesticks with wick + body. Only virtualized range is painted.
 */
export function drawCandles(
  ctx: CanvasRenderingContext2D,
  candles: InterpolatedCandle[],
  scales: ChartScales,
  theme: ChartThemeColors,
): void {
  const window = computeVirtualWindow(candles.length, scales.startIndex, scales.visibleCount);

  for (let i = window.start; i < window.end; i += 1) {
    const candle = candles[i];
    if (!candle) continue;

    const x = scales.toX(i);
    const isUp = candle.close >= candle.open;
    const color = candle.open === candle.close ? theme.neutral : isUp ? theme.up : theme.down;

    const highY = scales.toY(candle.high);
    const lowY = scales.toY(candle.low);
    const openY = scales.toY(candle.open);
    const closeY = scales.toY(candle.close);
    const bodyTop = Math.min(openY, closeY);
    const bodyHeight = Math.max(Math.abs(closeY - openY), 1);

    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, highY);
    ctx.lineTo(x, lowY);
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.fillRect(x - scales.candleWidth / 2, bodyTop, scales.candleWidth, bodyHeight);

    // Soft highlight on forming candle
    if (candle.progress < 1) {
      ctx.globalAlpha = 0.25 + candle.progress * 0.5;
      ctx.strokeStyle = color;
      ctx.strokeRect(
        x - scales.candleWidth / 2 - 0.5,
        bodyTop - 0.5,
        scales.candleWidth + 1,
        bodyHeight + 1,
      );
      ctx.globalAlpha = 1;
    }
  }
}
