import type { AnimatedAnnotation } from "../types/annotation";
import type { InterpolatedCandle } from "../types/candle";
import type { EmaBundle } from "../engine/ema-engine";
import type { VolumeBar } from "../engine/volume-engine";
import type { ChartViewport, CrosshairState } from "../types/playback";
import { drawAnnotations } from "./annotation-renderer";
import { drawCandles } from "./candle-renderer";
import { drawCrosshair } from "./crosshair-renderer";
import { drawEma } from "./ema-renderer";
import { computeLayout, type ChartLayoutRects } from "./layout";
import { createScales, type ChartScales } from "./scales";
import { drawScales } from "./scale-renderer";
import { resolveChartTheme, type ChartThemeColors } from "./theme";
import { drawVolume } from "./volume-renderer";

export interface ChartRenderModel {
  candles: InterpolatedCandle[];
  volumeBars: VolumeBar[];
  maxVolume: number;
  ema: EmaBundle;
  annotations: AnimatedAnnotation[];
  viewport: ChartViewport;
  crosshair: CrosshairState;
  showVolume: boolean;
  showEma: { ema20: boolean; ema50: boolean; ema200: boolean };
  showAnnotations: boolean;
  showGrid: boolean;
}

/**
 * High-DPI canvas chart renderer.
 * Imperative API — React components own the canvas element and call `render`.
 */
export class ChartRenderer {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private layout: ChartLayoutRects | null = null;
  private scales: ChartScales | null = null;
  private theme: ChartThemeColors = resolveChartTheme();
  private width = 0;
  private height = 0;
  private dpr = 1;

  attach(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.theme = resolveChartTheme();
  }

  detach(): void {
    this.canvas = null;
    this.ctx = null;
    this.layout = null;
    this.scales = null;
  }

  resize(cssWidth: number, cssHeight: number): void {
    if (!this.canvas || !this.ctx) return;
    this.dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    this.width = Math.max(Math.floor(cssWidth), 1);
    this.height = Math.max(Math.floor(cssHeight), 1);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.layout = computeLayout(this.width, this.height, this.dpr);
  }

  refreshTheme(): void {
    this.theme = resolveChartTheme();
  }

  getLayout(): ChartLayoutRects | null {
    return this.layout;
  }

  getScales(): ChartScales | null {
    return this.scales;
  }

  render(model: ChartRenderModel): void {
    if (!this.ctx || !this.layout) return;

    const ctx = this.ctx;
    const layout = this.layout;
    const theme = this.theme;

    ctx.clearRect(0, 0, this.width, this.height);
    ctx.fillStyle = theme.background;
    ctx.fillRect(0, 0, this.width, this.height);

    this.scales = createScales(layout, model.candles, model.viewport, model.maxVolume);
    const scales = this.scales;

    if (model.showGrid) {
      drawScales(ctx, layout, scales, theme, model.candles);
    }

    if (model.showVolume) {
      drawVolume(
        ctx,
        model.volumeBars,
        model.candles.length,
        scales,
        layout,
        theme,
        model.maxVolume,
        model.candles.map((c) => c.volume),
      );
    }

    drawCandles(ctx, model.candles, scales, theme);

    drawEma(ctx, model.ema, scales, theme, model.showEma, model.candles.length);

    if (model.showAnnotations) {
      drawAnnotations(ctx, model.annotations, scales, theme);
    }

    const hoverIndex = model.crosshair.index;
    const hoverCandle =
      hoverIndex !== null && hoverIndex >= 0 ? (model.candles[hoverIndex] ?? null) : null;
    drawCrosshair(ctx, model.crosshair, scales, layout, theme, hoverCandle);
  }

  /**
   * Hit-test CSS coordinates → candle index + price.
   */
  hitTest(cssX: number, cssY: number): { index: number; price: number } | null {
    if (!this.scales || !this.layout) return null;
    if (
      cssX < this.layout.plot.x ||
      cssX > this.layout.plot.x + this.layout.plot.width ||
      cssY < this.layout.plot.y ||
      cssY > this.layout.volume.y + this.layout.volume.height
    ) {
      return null;
    }
    const index = Math.round(this.scales.fromX(cssX));
    const price = this.scales.fromY(Math.min(cssY, this.layout.plot.y + this.layout.plot.height));
    return { index, price };
  }
}
