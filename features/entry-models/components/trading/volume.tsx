import type { ChartScale } from "../../utils/chart-scale";
import type { EntryCandle } from "../../types";
import { isBullish } from "../../utils/math";

export function drawVolume(
  ctx: CanvasRenderingContext2D,
  candles: readonly EntryCandle[],
  scale: ChartScale,
  options?: { growth?: number },
): void {
  const growth = options?.growth ?? 1;
  const baseY = scale.height - scale.paddingBottom;

  for (let i = 0; i < candles.length; i++) {
    const candle = candles[i];
    if (!candle) continue;
    const x = scale.toX(i);
    const top = scale.toVolumeY(candle.volume);
    const fullH = baseY - top;
    const h = fullH * growth;
    const bull = isBullish(candle);
    ctx.fillStyle = bull ? "rgba(34,197,94,0.35)" : "rgba(239,68,68,0.35)";
    ctx.fillRect(x - scale.candleWidth / 2, baseY - h, scale.candleWidth, h);
  }
}
