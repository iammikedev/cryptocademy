"use client";

import { useMemo } from "react";

import { useEngineChartStore } from "../stores/chart-store";
import { buildVisibleSeries } from "../utils/candle-math";
import { useTradingEngine } from "./use-trading-engine";

export function useChart() {
  const { snapshot } = useTradingEngine();
  const viewport = useEngineChartStore((s) => s.viewport);
  const crosshair = useEngineChartStore((s) => s.crosshair);
  const showGrid = useEngineChartStore((s) => s.showGrid);
  const showVolume = useEngineChartStore((s) => s.showVolume);
  const showEma20 = useEngineChartStore((s) => s.showEma20);
  const showEma50 = useEngineChartStore((s) => s.showEma50);
  const showEma200 = useEngineChartStore((s) => s.showEma200);
  const showAnnotations = useEngineChartStore((s) => s.showAnnotations);
  const setViewport = useEngineChartStore((s) => s.setViewport);
  const setCrosshair = useEngineChartStore((s) => s.setCrosshair);
  const toggleGrid = useEngineChartStore((s) => s.toggleGrid);
  const toggleVolume = useEngineChartStore((s) => s.toggleVolume);
  const toggleEma = useEngineChartStore((s) => s.toggleEma);
  const toggleAnnotations = useEngineChartStore((s) => s.toggleAnnotations);
  const fitToData = useEngineChartStore((s) => s.fitToData);

  const series = useMemo(() => {
    if (!snapshot) return [];
    return buildVisibleSeries(
      snapshot.market.candles,
      snapshot.market.currentIndex,
      snapshot.market.candleProgress,
    );
  }, [snapshot]);

  return {
    series,
    ema: snapshot?.ema ?? null,
    volume: snapshot?.volume ?? null,
    annotations: snapshot?.annotations ?? [],
    viewport,
    crosshair,
    showGrid,
    showVolume,
    showEma20,
    showEma50,
    showEma200,
    showAnnotations,
    setViewport,
    setCrosshair,
    toggleGrid,
    toggleVolume,
    toggleEma,
    toggleAnnotations,
    fitToData,
  };
}
