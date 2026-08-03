import type { DrawContext } from "../context";
import type { ChartScales } from "../scales";
import type { ChartTheme } from "../theme";
import type { SmcOverlay } from "../../types/smc";

function pulseAlpha(baseAlpha: number, nowMs: number | undefined, reducedMotion: boolean): number {
  if (reducedMotion || nowMs === undefined) return baseAlpha;
  const pulse = 0.5 + 0.5 * Math.sin(nowMs / 400);
  return baseAlpha * (0.7 + pulse * 0.3);
}

function zoneFill(theme: ChartTheme, overlay: SmcOverlay): string {
  switch (overlay.kind) {
    case "order-block":
      return overlay.polarity === "bullish" ? theme.smcBullish : theme.smcBearish;
    case "fair-value-gap":
      return theme.smcNeutral;
    case "liquidity-zone":
      return overlay.side === "buy-side" ? theme.smcBearish : theme.smcBullish;
    case "supply-zone":
      return theme.smcBearish;
    case "demand-zone":
      return theme.smcBullish;
    case "premium-discount":
      return overlay.zone === "premium"
        ? theme.smcBearish
        : overlay.zone === "discount"
          ? theme.smcBullish
          : theme.smcNeutral;
    case "support-resistance":
      return overlay.srKind === "support" ? theme.smcBullish : theme.smcBearish;
    default:
      return theme.smcNeutral;
  }
}

/**
 * Render SMC overlay zones and labels with optional pulse animation.
 */
export function drawSmcOverlays(
  ctx: DrawContext,
  overlays: SmcOverlay[],
  scales: ChartScales,
  theme: ChartTheme,
  nowMs?: number,
  reducedMotion = false,
): void {
  for (const overlay of overlays) {
    if (!overlay.visible) continue;

    const x1 = scales.indexToX(overlay.startIndex);
    const x2 = scales.indexToX(overlay.endIndex);
    const yTop = scales.priceToY(overlay.high);
    const yBottom = scales.priceToY(overlay.low);
    const width = Math.max(x2 - x1, 1);
    const height = Math.max(yBottom - yTop, 1);

    ctx.save();
    ctx.fillStyle = zoneFill(theme, overlay);
    ctx.globalAlpha = pulseAlpha(0.35, nowMs, reducedMotion);
    ctx.fillRect(x1, yTop, width, height);

    ctx.globalAlpha = pulseAlpha(0.7, nowMs, reducedMotion);
    ctx.strokeStyle = zoneFill(theme, overlay);
    ctx.lineWidth = 1;
    ctx.strokeRect(x1, yTop, width, height);

    if (overlay.label) {
      ctx.globalAlpha = 1;
      ctx.font = "9px ui-sans-serif, system-ui, sans-serif";
      ctx.fillStyle = theme.foreground;
      ctx.fillText(overlay.label, x1 + 4, yTop + 12);
    }

    if (overlay.kind === "swing-high" || overlay.kind === "swing-low") {
      const x = scales.indexToX(overlay.startIndex);
      const y = scales.priceToY(overlay.price);
      ctx.globalAlpha = 1;
      ctx.fillStyle = overlay.kind === "swing-high" ? theme.down : theme.up;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    if (overlay.kind === "market-structure-point") {
      const x = scales.indexToX(overlay.point.index);
      const y = scales.priceToY(overlay.point.price);
      ctx.globalAlpha = 1;
      ctx.fillStyle = theme.foreground;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
