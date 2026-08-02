"use client";

import {
  memo,
  useEffect,
  useMemo,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { cn } from "@/lib/utils";

import type {
  ChartArrow,
  ChartLabel,
  EntryCandle,
  GlowNode,
  HorizontalLevel,
  TradeLevels,
} from "../../types";
import { createChartScale } from "../../utils/chart-scale";
import { computeEma } from "../../utils/math";
import { drawCandlesticks } from "./candlestick";
import { drawEma } from "./ema";
import { drawSupportResistance } from "./support-resistance";
import { drawTradeMarkers } from "./trade-marker";
import { drawVolume } from "./volume";

export interface TradingChartProps {
  candles: readonly EntryCandle[];
  visibleCount?: number;
  height?: number;
  showEma?: boolean;
  emaPeriod?: number;
  showVolume?: boolean;
  levels?: readonly HorizontalLevel[];
  trade?: TradeLevels | null;
  tradeEntryIndex?: number;
  labels?: readonly ChartLabel[];
  arrows?: readonly ChartArrow[];
  glows?: readonly GlowNode[];
  animateGrowth?: boolean;
  className?: string;
  ariaLabel?: string;
  onPriceDrag?: (price: number) => void;
  dragMode?: "stop" | "tp" | null;
}

function TradingChartComponent({
  candles,
  visibleCount,
  height = 360,
  showEma = true,
  emaPeriod = 20,
  showVolume = true,
  levels = [],
  trade = null,
  tradeEntryIndex,
  labels = [],
  arrows = [],
  glows = [],
  animateGrowth = true,
  className,
  ariaLabel = "Educational entry models candlestick chart",
  onPriceDrag,
  dragMode = null,
}: TradingChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef(0);
  const growthRef = useRef(animateGrowth ? 0 : 1);

  const count = Math.min(visibleCount ?? candles.length, candles.length);
  const shown = useMemo(() => candles.slice(0, Math.max(count, 0)), [candles, count]);

  const ema = useMemo(() => {
    const closes = candles.map((c) => c.close);
    return computeEma(closes, Math.min(emaPeriod, Math.max(closes.length - 1, 1)));
  }, [candles, emaPeriod]);

  useEffect(() => {
    growthRef.current = animateGrowth ? 0 : 1;
  }, [count, animateGrowth]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let raf = 0;
    let running = true;

    const paint = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(rect.width, 320);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Background
      ctx.fillStyle = "#0B1017";
      ctx.fillRect(0, 0, width, height);

      // Soft grid
      const scale = createChartScale(shown.length ? shown : candles, width, height, {
        volumeRatio: showVolume ? 0.18 : 0.01,
      });
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const price =
          scale.minPrice + ((scale.maxPrice - scale.minPrice) * i) / 4;
        const y = scale.toY(price);
        ctx.beginPath();
        ctx.moveTo(scale.paddingX, y);
        ctx.lineTo(width - scale.paddingX, y);
        ctx.stroke();
      }

      if (growthRef.current < 1) {
        growthRef.current = Math.min(1, growthRef.current + 0.08);
      }
      pulseRef.current += 16;

      if (showVolume) {
        drawVolume(ctx, shown, scale, { growth: growthRef.current });
      }

      drawSupportResistance(ctx, levels, scale, {
        slide: growthRef.current,
        candleCount: shown.length,
      });

      drawCandlesticks(ctx, shown, scale, {
        growth: growthRef.current,
        activeIndex: shown.length - 1,
        pulseMs: pulseRef.current,
      });

      if (showEma) {
        drawEma(ctx, ema.slice(0, shown.length), scale, {
          reveal: shown.length,
        });
      }

      // Labels
      for (const label of labels) {
        if (label.index >= shown.length) continue;
        const x = scale.toX(label.index);
        const y = scale.toY(label.price);
        ctx.fillStyle = toneColor(label.tone);
        ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
        ctx.fillText(label.text, x + 6, y - 8);
      }

      // Arrows
      for (const arrow of arrows) {
        if (arrow.toIndex >= shown.length) continue;
        const x1 = scale.toX(arrow.fromIndex);
        const y1 = scale.toY(arrow.fromPrice);
        const x2 = scale.toX(arrow.toIndex);
        const y2 = scale.toY(arrow.toPrice);
        ctx.strokeStyle = toneColor(arrow.tone);
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        drawArrowHead(ctx, x1, y1, x2, y2, toneColor(arrow.tone));
      }

      // Glow nodes
      for (const glow of glows) {
        if (glow.index >= shown.length) continue;
        const x = scale.toX(glow.index);
        const y = scale.toY(glow.price);
        const pulse = 0.45 + 0.55 * Math.sin(pulseRef.current / 200);
        const color = glowTone(glow.tone);
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.15 * pulse;
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "600 10px ui-sans-serif, system-ui, sans-serif";
        ctx.fillText(glow.label, x + 10, y - 10);
        ctx.globalAlpha = 1;
      }

      if (trade) {
        drawTradeMarkers(ctx, trade, scale, {
          pulseMs: pulseRef.current,
          entryIndex: tradeEntryIndex ?? Math.max(shown.length - 3, 0),
        });
      }

      if (running && (growthRef.current < 1 || trade || glows.length > 0)) {
        raf = window.requestAnimationFrame(paint);
      }
    };

    paint();
    const observer = new ResizeObserver(() => {
      paint();
    });
    observer.observe(container);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [
    shown,
    candles,
    height,
    showEma,
    showVolume,
    levels,
    trade,
    tradeEntryIndex,
    labels,
    arrows,
    glows,
    ema,
  ]);

  function handlePointer(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!dragMode || !onPriceDrag || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scale = createChartScale(shown.length ? shown : candles, rect.width, height, {
      volumeRatio: showVolume ? 0.18 : 0.01,
    });
    const y = e.clientY - rect.top;
    const price =
      scale.maxPrice -
      ((y - scale.paddingTop) / Math.max(height - scale.paddingTop - scale.paddingBottom - scale.volumeHeight, 1)) *
        (scale.maxPrice - scale.minPrice);
    onPriceDrag(price);
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-white/5 bg-[#0B1017] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 18% 0%, rgba(96,165,250,0.14), transparent 48%), radial-gradient(ellipse at 82% 100%, rgba(34,197,94,0.08), transparent 42%)",
        }}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        className={cn("relative z-[1] w-full touch-pan-x", dragMode ? "cursor-ns-resize" : "")}
        onPointerDown={handlePointer}
        onPointerMove={(e) => {
          if (e.buttons === 1) handlePointer(e);
        }}
      />
      <p className="sr-only">Educational simulation — not live market data.</p>
    </div>
  );
}

function toneColor(tone?: ChartLabel["tone"] | ChartArrow["tone"]): string {
  switch (tone) {
    case "bullish":
    case "success":
      return "#4ADE80";
    case "bearish":
    case "warning":
      return "#F87171";
    default:
      return "rgba(255,255,255,0.7)";
  }
}

function glowTone(tone?: GlowNode["tone"]): string {
  switch (tone) {
    case "retail":
      return "#FACC15";
    case "sweep":
      return "#F87171";
    case "institution":
      return "#60A5FA";
    case "reversal":
      return "#4ADE80";
    default:
      return "#A78BFA";
  }
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
): void {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 7;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - size * Math.cos(angle - 0.4), y2 - size * Math.sin(angle - 0.4));
  ctx.lineTo(x2 - size * Math.cos(angle + 0.4), y2 - size * Math.sin(angle + 0.4));
  ctx.closePath();
  ctx.fill();
}

export const TradingChart = memo(TradingChartComponent);
