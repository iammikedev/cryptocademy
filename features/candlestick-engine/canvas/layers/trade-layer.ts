import type { DrawContext } from "../context";
import type { ChartLayoutRects } from "../layout";
import type { ChartScales } from "../scales";
import type { ChartTheme } from "../theme";
import { formatPrice } from "../../utils/format";

export interface TradeMarkerModel {
  entryIndex: number;
  entryPrice: number;
  side: "long" | "short";
  stopLoss?: number;
  takeProfit?: number;
}

/**
 * Draw entry marker, stop-loss / take-profit lines, and position box.
 */
export function drawTradeMarkers(
  ctx: DrawContext,
  trade: TradeMarkerModel | null,
  layout: ChartLayoutRects,
  scales: ChartScales,
  theme: ChartTheme,
): void {
  if (!trade) return;

  const entryX = scales.indexToX(trade.entryIndex);
  const entryY = scales.priceToY(trade.entryPrice);
  const color = trade.side === "long" ? theme.tradeLong : theme.tradeShort;
  const plotRight = layout.plot.x + layout.plot.width;

  ctx.save();

  if (trade.stopLoss !== undefined) {
    const slY = scales.priceToY(trade.stopLoss);
    ctx.strokeStyle = theme.down;
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(layout.plot.x, slY);
    ctx.lineTo(plotRight, slY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = "9px ui-monospace, monospace";
    ctx.fillStyle = theme.down;
    ctx.fillText(`SL ${formatPrice(trade.stopLoss)}`, plotRight - 64, slY - 4);
  }

  if (trade.takeProfit !== undefined) {
    const tpY = scales.priceToY(trade.takeProfit);
    ctx.strokeStyle = theme.up;
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(layout.plot.x, tpY);
    ctx.lineTo(plotRight, tpY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = "9px ui-monospace, monospace";
    ctx.fillStyle = theme.up;
    ctx.fillText(`TP ${formatPrice(trade.takeProfit)}`, plotRight - 64, tpY - 4);
  }

  if (trade.stopLoss !== undefined && trade.takeProfit !== undefined) {
    const slY = scales.priceToY(trade.stopLoss);
    const tpY = scales.priceToY(trade.takeProfit);
    const boxTop = Math.min(entryY, tpY, slY);
    const boxBottom = Math.max(entryY, tpY, slY);
    ctx.fillStyle = `${color}18`;
    ctx.fillRect(layout.plot.x, boxTop, layout.plot.width, boxBottom - boxTop);
  }

  ctx.fillStyle = color;
  ctx.beginPath();
  if (trade.side === "long") {
    ctx.moveTo(entryX, entryY - 8);
    ctx.lineTo(entryX - 6, entryY + 4);
    ctx.lineTo(entryX + 6, entryY + 4);
  } else {
    ctx.moveTo(entryX, entryY + 8);
    ctx.lineTo(entryX - 6, entryY - 4);
    ctx.lineTo(entryX + 6, entryY - 4);
  }
  ctx.closePath();
  ctx.fill();

  ctx.font = "9px ui-monospace, monospace";
  ctx.fillStyle = color;
  ctx.fillText(`${trade.side.toUpperCase()} @ ${formatPrice(trade.entryPrice)}`, entryX + 8, entryY - 8);

  ctx.restore();
}
