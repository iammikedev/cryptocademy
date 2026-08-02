"use client";

import { useEffect, useRef } from "react";

import { ChartRenderer } from "../renderer/chart-renderer";
import { useChart } from "../hooks/use-chart";
import { useTradingEngine } from "../hooks/use-trading-engine";
import { cn } from "@/lib/utils";

interface TradingCanvasProps {
  className?: string;
  height?: number;
  /** Fired when the user clicks a candle (educational hit-testing). */
  onCandleClick?: (payload: { index: number; price: number }) => void;
}

/**
 * High-DPI candlestick canvas driven by the Trading Engine snapshot.
 */
export function TradingCanvas({ className, height = 480, onCandleClick }: TradingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<ChartRenderer | null>(null);
  const { snapshot } = useTradingEngine();
  const {
    series,
    ema,
    volume,
    annotations,
    viewport,
    crosshair,
    showGrid,
    showVolume,
    showEma20,
    showEma50,
    showEma200,
    showAnnotations,
    setCrosshair,
    setViewport,
  } = useChart();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const renderer = new ChartRenderer();
    renderer.attach(canvas);
    rendererRef.current = renderer;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      renderer.resize(rect.width, height);
      paint();
    };

    const paint = () => {
      if (!ema || !volume) return;
      renderer.render({
        candles: series,
        volumeBars: volume.bars,
        maxVolume: volume.maxVolume,
        ema,
        annotations,
        viewport,
        crosshair,
        showVolume,
        showEma: { ema20: showEma20, ema50: showEma50, ema200: showEma200 },
        showAnnotations,
        showGrid,
      });
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    return () => {
      observer.disconnect();
      renderer.detach();
      rendererRef.current = null;
    };
    // Mount-only attach; paint effect below handles model updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [height]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer || !ema || !volume) return;
    renderer.refreshTheme();
    renderer.render({
      candles: series,
      volumeBars: volume.bars,
      maxVolume: volume.maxVolume,
      ema,
      annotations,
      viewport,
      crosshair,
      showVolume,
      showEma: { ema20: showEma20, ema50: showEma50, ema200: showEma200 },
      showAnnotations,
      showGrid,
    });
  }, [
    series,
    ema,
    volume,
    annotations,
    viewport,
    crosshair,
    showGrid,
    showVolume,
    showEma20,
    showEma50,
    showEma200,
    showAnnotations,
    snapshot,
  ]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden rounded-xl border border-border/60 bg-[var(--chart-bg)] shadow-[var(--elevation-chart)]",
        className,
      )}
      style={{ height }}
      onMouseMove={(event) => {
        const renderer = rendererRef.current;
        const container = containerRef.current;
        if (!renderer || !container) return;
        const rect = container.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const hit = renderer.hitTest(x, y);
        if (!hit) {
          setCrosshair({ visible: false, index: null, price: null, x, y });
          return;
        }
        const index = Math.min(Math.max(hit.index, 0), Math.max(series.length - 1, 0));
        setCrosshair({ visible: true, index, price: hit.price, x, y });
      }}
      onMouseLeave={() => setCrosshair({ visible: false, index: null, price: null })}
      onClick={(event) => {
        if (!onCandleClick) return;
        const renderer = rendererRef.current;
        const container = containerRef.current;
        if (!renderer || !container) return;
        const rect = container.getBoundingClientRect();
        const hit = renderer.hitTest(event.clientX - rect.left, event.clientY - rect.top);
        if (!hit) return;
        const index = Math.min(Math.max(hit.index, 0), Math.max(series.length - 1, 0));
        onCandleClick({ index, price: hit.price });
      }}
      onWheel={(event) => {
        event.preventDefault();
        const delta = event.deltaY > 0 ? 4 : -4;
        const nextCount = Math.min(Math.max(viewport.visibleCount + delta, 20), 120);
        setViewport({ visibleCount: nextCount });
      }}
      role="img"
      aria-label="Educational candlestick chart simulation"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
