import type { DrawContext } from "../context";
import type { ChartLayoutRects } from "../layout";
import type { ChartScales } from "../scales";
import type { ChartTheme } from "../theme";
import type { IndicatorBundle } from "../../core/indicator-engine";
import type { IndicatorId } from "../../types/indicator";
import { getVisibleRange } from "../../utils/virtualize";
import type { Viewport } from "../../types/chart";

interface LineConfig {
  values: Array<number | null>;
  color: string;
  width: number;
  visible: boolean;
}

/**
 * Draw EMA / VWAP overlay lines on the price pane.
 * Optionally renders a simple MACD histogram in the volume area.
 */
export function drawIndicators(
  ctx: DrawContext,
  indicators: IndicatorBundle | null,
  visibility: Partial<Record<IndicatorId, boolean>>,
  scales: ChartScales,
  layout: ChartLayoutRects,
  theme: ChartTheme,
  viewport: Viewport,
  seriesLength: number,
  showMacdInVolume = false,
): void {
  if (!indicators) return;

  const range = getVisibleRange(seriesLength, viewport);

  const lines: LineConfig[] = [
    {
      values: indicators.ema20,
      color: theme.ema20,
      width: 1.5,
      visible: visibility.ema20 !== false,
    },
    {
      values: indicators.ema50,
      color: theme.ema50,
      width: 1.5,
      visible: visibility.ema50 === true,
    },
    {
      values: indicators.ema200,
      color: theme.ema200,
      width: 1.75,
      visible: visibility.ema200 === true,
    },
    {
      values: indicators.vwap,
      color: theme.vwap,
      width: 1.5,
      visible: visibility.vwap === true,
    },
  ];

  for (const line of lines) {
    if (!line.visible) continue;
    drawLineSeries(ctx, line.values, line.color, line.width, scales, range.start, range.end);
  }

  if (showMacdInVolume && visibility.macd === true) {
    drawMacdHistogram(ctx, indicators, scales, layout, theme, range.start, range.end);
  }
}

function drawLineSeries(
  ctx: DrawContext,
  values: Array<number | null>,
  color: string,
  width: number,
  scales: ChartScales,
  start: number,
  end: number,
): void {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  let started = false;
  for (let i = start; i < end; i += 1) {
    const value = values[i];
    if (value === null || value === undefined) {
      started = false;
      continue;
    }
    const x = scales.indexToX(i);
    const y = scales.priceToY(value);
    if (!started) {
      ctx.moveTo(x, y);
      started = true;
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
}

function drawMacdHistogram(
  ctx: DrawContext,
  indicators: IndicatorBundle,
  scales: ChartScales,
  layout: ChartLayoutRects,
  theme: ChartTheme,
  start: number,
  end: number,
): void {
  const histogram = indicators.macd.histogram;
  let maxAbs = 0;
  for (let i = start; i < end; i += 1) {
    const v = histogram[i];
    if (v !== null && v !== undefined) {
      maxAbs = Math.max(maxAbs, Math.abs(v));
    }
  }
  if (maxAbs <= 0) return;

  const midY = layout.volume.y + layout.volume.height / 2;
  const halfH = (layout.volume.height - 8) / 2;

  for (let i = start; i < end; i += 1) {
    const value = histogram[i];
    if (value === null || value === undefined) continue;

    const x = scales.indexToX(i);
    const barH = (Math.abs(value) / maxAbs) * halfH;
    const y = value >= 0 ? midY - barH : midY;

    ctx.fillStyle = value >= 0 ? theme.up : theme.down;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(x - scales.candleWidth / 2, y, scales.candleWidth, barH);
    ctx.globalAlpha = 1;
  }
}
