import type { IndicatorBundle } from "../core/indicator-engine";
import type { Candle, InterpolatedCandle } from "../types/candle";
import type { Crosshair, Viewport } from "../types/chart";
import type { DrawingObject } from "../types/drawing";
import type { IndicatorId } from "../types/indicator";
import type { SmcOverlay } from "../types/smc";
import { computeLayout, type ChartLayoutRects } from "./layout";
import {
  drawAxes,
  drawCandles,
  drawCrosshair,
  drawDrawings,
  drawGrid,
  drawIndicators,
  drawSmcOverlays,
  drawTradeMarkers,
  drawVolume,
  type TradeMarkerModel,
} from "./layers";
import { createScales, type ChartScales } from "./scales";
import { resolveChartTheme, type ChartTheme } from "./theme";

export interface ChartRenderModel {
  candles: InterpolatedCandle[] | Candle[];
  viewport: Viewport;
  crosshair: Crosshair;
  indicators: IndicatorBundle | null;
  indicatorVisibility: Partial<Record<IndicatorId, boolean>>;
  drawings: DrawingObject[];
  smcOverlays: SmcOverlay[];
  tradeMarkers: TradeMarkerModel | null;
  showGrid: boolean;
  showVolume: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  nowMs?: number;
}

type CanvasLike = HTMLCanvasElement | OffscreenCanvas;

/**
 * High-DPI canvas chart renderer with layered draw order.
 * Imperative API — React components own the canvas and call `render`.
 */
export class ChartRenderer {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private buffer: CanvasLike | null = null;
  private bufferCtx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null = null;
  private layout: ChartLayoutRects | null = null;
  private scales: ChartScales | null = null;
  private theme: ChartTheme = resolveChartTheme();
  private width = 0;
  private height = 0;
  private dpr = 1;

  attach(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.initBuffer();
    this.theme = resolveChartTheme();
  }

  detach(): void {
    this.canvas = null;
    this.ctx = null;
    this.buffer = null;
    this.bufferCtx = null;
    this.layout = null;
    this.scales = null;
  }

  resize(cssWidth: number, cssHeight: number): void {
    if (!this.canvas || !this.ctx) return;

    this.dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    this.width = Math.max(Math.floor(cssWidth), 1);
    this.height = Math.max(Math.floor(cssHeight), 1);

    const pixelWidth = Math.floor(this.width * this.dpr);
    const pixelHeight = Math.floor(this.height * this.dpr);

    this.canvas.width = pixelWidth;
    this.canvas.height = pixelHeight;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    if (this.buffer instanceof OffscreenCanvas) {
      this.buffer.width = pixelWidth;
      this.buffer.height = pixelHeight;
      this.bufferCtx?.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    } else if (this.buffer instanceof HTMLCanvasElement) {
      this.buffer.width = pixelWidth;
      this.buffer.height = pixelHeight;
      this.bufferCtx?.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    this.layout = computeLayout(this.width, this.height, this.dpr);
  }

  refreshTheme(highContrast = false): void {
    this.theme = resolveChartTheme({ highContrast });
  }

  getLayout(): ChartLayoutRects | null {
    return this.layout;
  }

  getScales(): ChartScales | null {
    return this.scales;
  }

  render(model: ChartRenderModel): void {
    if (!this.ctx || !this.layout) return;

    const drawCtx = this.getDrawContext();
    if (!drawCtx) return;

    const layout = this.layout;
    const theme = resolveChartTheme({ highContrast: model.highContrast });
    this.theme = theme;

    drawCtx.clearRect(0, 0, this.width, this.height);
    drawCtx.fillStyle = theme.background;
    drawCtx.fillRect(0, 0, this.width, this.height);

    this.scales = createScales(layout, model.candles, model.viewport);
    const scales = this.scales;

    if (model.showGrid) {
      drawGrid(drawCtx, layout, scales, theme, { candles: model.candles });
    }

    drawSmcOverlays(
      drawCtx,
      model.smcOverlays,
      scales,
      theme,
      model.nowMs,
      model.reducedMotion,
    );

    if (model.showVolume && model.indicatorVisibility.volume !== false) {
      drawVolume(drawCtx, model.candles, layout, scales, theme, model.viewport);
    }

    drawCandles(drawCtx, model.candles, scales, theme, model.viewport);

    drawIndicators(
      drawCtx,
      model.indicators,
      model.indicatorVisibility,
      scales,
      layout,
      theme,
      model.viewport,
      model.candles.length,
      model.showVolume,
    );

    drawDrawings(drawCtx, model.drawings, scales, theme);
    drawTradeMarkers(drawCtx, model.tradeMarkers, layout, scales, theme);

    const hoverIndex = model.crosshair.candleIndex;
    const hoverCandle =
      hoverIndex >= 0 && hoverIndex < model.candles.length
        ? (model.candles[hoverIndex] ?? null)
        : null;
    drawCrosshair(drawCtx, model.crosshair, layout, scales, theme, hoverCandle);

    drawAxes(drawCtx, layout, scales, theme, model.candles);

    this.blitToScreen();
  }

  /**
   * Hit-test CSS coordinates → candle index + price.
   */
  hitTest(cssX: number, cssY: number): { index: number; price: number } | null {
    if (!this.scales || !this.layout) return null;

    const plot = this.layout.plot;
    const volumeBottom = this.layout.volume.y + this.layout.volume.height;

    if (
      cssX < plot.x ||
      cssX > plot.x + plot.width ||
      cssY < plot.y ||
      cssY > volumeBottom
    ) {
      return null;
    }

    return {
      index: Math.round(this.scales.xToIndex(cssX)),
      price: this.scales.yToPrice(Math.min(cssY, plot.y + plot.height)),
    };
  }

  private initBuffer(): void {
    if (typeof OffscreenCanvas !== "undefined") {
      this.buffer = new OffscreenCanvas(1, 1);
      this.bufferCtx = this.buffer.getContext("2d");
      return;
    }

    if (typeof document !== "undefined") {
      this.buffer = document.createElement("canvas");
      this.bufferCtx = this.buffer.getContext("2d");
    }
  }

  private getDrawContext(): CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null {
    return this.bufferCtx ?? this.ctx;
  }

  private blitToScreen(): void {
    if (!this.ctx) return;
    if (this.buffer && this.bufferCtx && this.buffer !== this.canvas) {
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.ctx.drawImage(this.buffer as CanvasImageSource, 0, 0, this.width, this.height);
    }
  }
}
