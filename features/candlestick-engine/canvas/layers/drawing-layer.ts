import type { DrawContext } from "../context";
import type { ChartScales } from "../scales";
import type { ChartTheme } from "../theme";
import type { DrawingObject, DrawingPoint } from "../../types/drawing";
import { FIB_LEVELS } from "../../types/drawing";

const HANDLE_RADIUS = 4;

function pointToXY(point: DrawingPoint, scales: ChartScales): { x: number; y: number } {
  return {
    x: scales.indexToX(point.timeIndex),
    y: scales.priceToY(point.price),
  };
}

function applyStyle(
  ctx: DrawContext,
  drawing: DrawingObject,
  theme: ChartTheme,
): void {
  ctx.strokeStyle = drawing.style.color || theme.foreground;
  ctx.fillStyle = drawing.style.fill ?? drawing.style.color ?? theme.foreground;
  ctx.globalAlpha = drawing.style.opacity;
  ctx.lineWidth = drawing.style.lineWidth;
}

function drawSelectionHandles(
  ctx: DrawContext,
  points: DrawingPoint[],
  scales: ChartScales,
  theme: ChartTheme,
): void {
  ctx.save();
  ctx.fillStyle = theme.selection;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1;
  ctx.globalAlpha = 1;

  for (const point of points) {
    const { x, y } = pointToXY(point, scales);
    ctx.beginPath();
    ctx.arc(x, y, HANDLE_RADIUS, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawArrowHead(
  ctx: DrawContext,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): void {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 8;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - size * Math.cos(angle - Math.PI / 6), y2 - size * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - size * Math.cos(angle + Math.PI / 6), y2 - size * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
}

/**
 * Draw chart drawing objects with selection handles when selected.
 */
export function drawDrawings(
  ctx: DrawContext,
  drawings: DrawingObject[],
  scales: ChartScales,
  theme: ChartTheme,
): void {
  for (const drawing of drawings) {
    if (drawing.points.length === 0) continue;

    ctx.save();
    applyStyle(ctx, drawing, theme);

    switch (drawing.tool) {
      case "horizontal": {
        const p = drawing.points[0];
        if (!p) break;
        const y = scales.priceToY(p.price);
        ctx.beginPath();
        ctx.moveTo(scales.indexToX(scales.startIndex), y);
        ctx.lineTo(scales.indexToX(scales.startIndex + scales.visibleCount), y);
        ctx.stroke();
        break;
      }
      case "trendline":
      case "ray":
      case "arrow": {
        const p1 = drawing.points[0];
        const p2 = drawing.points[1];
        if (!p1 || !p2) break;
        const a = pointToXY(p1, scales);
        const b = pointToXY(p2, scales);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        if (drawing.tool === "ray") {
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const extend = 2000;
          const len = Math.hypot(dx, dy) || 1;
          ctx.lineTo(a.x + (dx / len) * extend, a.y + (dy / len) * extend);
        } else {
          ctx.lineTo(b.x, b.y);
        }
        ctx.stroke();
        if (drawing.tool === "arrow") {
          drawArrowHead(ctx, a.x, a.y, b.x, b.y);
        }
        break;
      }
      case "rectangle": {
        const p1 = drawing.points[0];
        const p2 = drawing.points[1];
        if (!p1 || !p2) break;
        const a = pointToXY(p1, scales);
        const b = pointToXY(p2, scales);
        const x = Math.min(a.x, b.x);
        const y = Math.min(a.y, b.y);
        const w = Math.abs(b.x - a.x);
        const h = Math.abs(b.y - a.y);
        if (drawing.style.fill) ctx.fillRect(x, y, Math.max(w, 1), Math.max(h, 1));
        ctx.strokeRect(x, y, Math.max(w, 1), Math.max(h, 1));
        break;
      }
      case "circle": {
        const p1 = drawing.points[0];
        const p2 = drawing.points[1];
        if (!p1 || !p2) break;
        const a = pointToXY(p1, scales);
        const b = pointToXY(p2, scales);
        const radius = Math.hypot(b.x - a.x, b.y - a.y);
        ctx.beginPath();
        ctx.arc(a.x, a.y, Math.max(radius, 1), 0, Math.PI * 2);
        if (drawing.style.fill) ctx.fill();
        ctx.stroke();
        break;
      }
      case "text": {
        const p = drawing.points[0];
        if (!p) break;
        const { x, y } = pointToXY(p, scales);
        ctx.font = "11px ui-sans-serif, system-ui, sans-serif";
        ctx.fillStyle = drawing.style.color || theme.foreground;
        ctx.fillText(drawing.text ?? "", x, y);
        break;
      }
      case "risk-box": {
        const entry = drawing.entry ?? drawing.points[0]?.price;
        const sl = drawing.stopLoss;
        const tp = drawing.takeProfit;
        const p1 = drawing.points[0];
        const p2 = drawing.points[1];
        if (entry === undefined || !p1 || !p2) break;
        const x1 = scales.indexToX(Math.min(p1.timeIndex, p2.timeIndex));
        const x2 = scales.indexToX(Math.max(p1.timeIndex, p2.timeIndex));
        const entryY = scales.priceToY(entry);

        if (tp !== undefined) {
          const tpY = scales.priceToY(tp);
          ctx.fillStyle = `${theme.up}33`;
          ctx.fillRect(x1, Math.min(entryY, tpY), x2 - x1, Math.abs(tpY - entryY));
        }
        if (sl !== undefined) {
          const slY = scales.priceToY(sl);
          ctx.fillStyle = `${theme.down}33`;
          ctx.fillRect(x1, Math.min(entryY, slY), x2 - x1, Math.abs(slY - entryY));
        }
        ctx.strokeStyle = drawing.style.color || theme.foreground;
        ctx.strokeRect(x1, Math.min(scales.priceToY(p1.price), scales.priceToY(p2.price)), x2 - x1, Math.abs(scales.priceToY(p1.price) - scales.priceToY(p2.price)));
        break;
      }
      case "fib-retracement": {
        const p1 = drawing.points[0];
        const p2 = drawing.points[1];
        if (!p1 || !p2) break;
        const high = Math.max(p1.price, p2.price);
        const low = Math.min(p1.price, p2.price);
        const x1 = scales.indexToX(Math.min(p1.timeIndex, p2.timeIndex));
        const x2 = scales.indexToX(Math.max(p1.timeIndex, p2.timeIndex));

        for (const level of FIB_LEVELS) {
          const price = high - (high - low) * level;
          const y = scales.priceToY(price);
          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.stroke();
          ctx.font = "9px ui-monospace, monospace";
          ctx.fillStyle = drawing.style.color || theme.mutedForeground;
          ctx.fillText(`${(level * 100).toFixed(1)}%`, x2 + 4, y + 3);
        }
        break;
      }
      default:
        break;
    }

    if (drawing.selected) {
      drawSelectionHandles(ctx, drawing.points, scales, theme);
    }

    ctx.restore();
  }
}
