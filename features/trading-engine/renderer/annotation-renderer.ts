import type { AnimatedAnnotation } from "../types/annotation";
import type { ChartScales } from "./scales";
import type { ChartThemeColors } from "./theme";

/**
 * Draw educational annotations with opacity driven by animation progress.
 */
export function drawAnnotations(
  ctx: CanvasRenderingContext2D,
  annotations: AnimatedAnnotation[],
  scales: ChartScales,
  theme: ChartThemeColors,
): void {
  for (const annotation of annotations) {
    if (!annotation.visible) continue;
    const alpha = Math.max(annotation.progress, 0.05);
    ctx.save();
    ctx.globalAlpha = alpha * (annotation.style?.opacity ?? 1);

    const stroke = annotation.style?.stroke ?? theme.trend;
    const fill = annotation.style?.fill ?? theme.liquidity;
    const lineWidth = annotation.style?.strokeWidth ?? 1.5;

    ctx.strokeStyle = stroke;
    ctx.fillStyle = fill;
    ctx.lineWidth = lineWidth;

    if (annotation.style?.dash) {
      ctx.setLineDash(annotation.style.dash);
    }

    switch (annotation.kind) {
      case "horizontal-line": {
        const y = scales.toY(annotation.from.price);
        ctx.beginPath();
        ctx.moveTo(scales.toX(scales.startIndex), y);
        ctx.lineTo(scales.toX(scales.startIndex + scales.visibleCount), y);
        ctx.stroke();
        break;
      }
      case "trend-line":
      case "arrow": {
        if (!annotation.to) break;
        const x1 = scales.toX(annotation.from.index);
        const y1 = scales.toY(annotation.from.price);
        const x2 = scales.toX(annotation.to.index);
        const y2 = scales.toY(annotation.to.price);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        if (annotation.kind === "arrow") {
          drawArrowHead(ctx, x1, y1, x2, y2);
        }
        break;
      }
      case "rectangle":
      case "highlight":
      case "glow": {
        if (!annotation.to) break;
        const x1 = scales.toX(annotation.from.index);
        const y1 = scales.toY(annotation.from.price);
        const x2 = scales.toX(annotation.to.index);
        const y2 = scales.toY(annotation.to.price);
        const x = Math.min(x1, x2);
        const y = Math.min(y1, y2);
        const w = Math.abs(x2 - x1);
        const h = Math.abs(y2 - y1);
        if (annotation.kind === "glow") {
          ctx.shadowColor = stroke;
          ctx.shadowBlur = 12 * annotation.progress;
        }
        ctx.fillRect(x, y, Math.max(w, 1), Math.max(h, 1));
        ctx.strokeRect(x, y, Math.max(w, 1), Math.max(h, 1));
        break;
      }
      case "circle":
      case "pulse": {
        const x = scales.toX(annotation.from.index);
        const y = scales.toY(annotation.from.price);
        const radius = 6 + (annotation.kind === "pulse" ? annotation.progress * 10 : 4);
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      }
      case "callout":
      case "text": {
        const x = scales.toX(annotation.from.index) + (annotation.offset?.x ?? 8);
        const y = scales.toY(annotation.from.price) + (annotation.offset?.y ?? -8);
        ctx.fillStyle = annotation.style?.stroke ?? theme.text;
        ctx.font = `${annotation.style?.fontSize ?? 11}px ui-sans-serif, system-ui, sans-serif`;
        ctx.fillText(annotation.label ?? "", x, y);
        break;
      }
      default:
        break;
    }

    if (annotation.label && annotation.kind !== "text" && annotation.kind !== "callout") {
      const lx = scales.toX(annotation.from.index) + 6;
      const ly = scales.toY(annotation.from.price) - 6;
      ctx.setLineDash([]);
      ctx.fillStyle = theme.text;
      ctx.font = "10px ui-sans-serif, system-ui, sans-serif";
      ctx.globalAlpha = alpha;
      ctx.fillText(annotation.label, lx, ly);
    }

    ctx.restore();
  }
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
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
