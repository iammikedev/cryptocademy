"use client";

import { useEffect, useRef } from "react";

import { buildRenderModel } from "../canvas/build-render-model";
import { ChartRenderer } from "../canvas/chart-renderer";
import { useCandlestickEngine } from "../hooks/use-candlestick-engine";
import { useViewportInteraction } from "../hooks/use-viewport-interaction";
import { useCrosshairStore } from "../stores/crosshair-store";
import { useIndicatorStore } from "../stores/indicator-store";
import { useChartUiStore } from "../stores/ui-store";
import { useViewportStore } from "../stores/viewport-store";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface ChartCanvasProps {
  className?: string;
  height?: number;
}

/**
 * High-DPI candlestick canvas driven by the Candlestick Engine snapshot.
 */
export function ChartCanvas({ className, height = 480 }: ChartCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<ChartRenderer | null>(null);
  const { engine, snapshot } = useCandlestickEngine();
  const crosshair = useCrosshairStore((s) => s.crosshair);
  const showGrid = useChartUiStore((s) => s.showGrid);
  const showVolume = useChartUiStore((s) => s.showVolume);
  const highContrast = useViewportStore((s) => s.highContrast);
  const viewport = useViewportStore((s) => s.viewport);
  const indicatorVisibility = useIndicatorStore((s) => s.visibility);
  const reducedMotion = useReducedMotion();

  useViewportInteraction(canvasRef);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const renderer = new ChartRenderer();
    renderer.attach(canvas);
    rendererRef.current = renderer;

    const paint = () => {
      const snap = engine.getSnapshot();
      const model = buildRenderModel(snap, {
        chartViewport: useViewportStore.getState().viewport,
        crosshair: useCrosshairStore.getState().crosshair,
        indicatorVisibility: useIndicatorStore.getState().visibility,
        showGrid: useChartUiStore.getState().showGrid,
        showVolume: useChartUiStore.getState().showVolume,
        highContrast: useViewportStore.getState().highContrast,
        reducedMotion,
      });
      renderer.render(model);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      renderer.resize(rect.width, height);
      engine.setChartWidth(rect.width);
      paint();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    return () => {
      observer.disconnect();
      renderer.detach();
      rendererRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [height, engine, reducedMotion]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer || !snapshot) return;

    renderer.refreshTheme(highContrast);
    const model = buildRenderModel(snapshot, {
      chartViewport: viewport,
      crosshair,
      indicatorVisibility,
      showGrid,
      showVolume,
      highContrast,
      reducedMotion,
    });
    renderer.render(model);
  }, [
    snapshot,
    showGrid,
    showVolume,
    highContrast,
    crosshair,
    viewport,
    indicatorVisibility,
    reducedMotion,
  ]);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label="Educational candlestick chart"
        className="block w-full rounded-lg border border-border/50 bg-background outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  );
}
