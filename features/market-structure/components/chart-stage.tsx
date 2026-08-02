"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";

import {
  PlaybackToolbar,
  TradingCanvas,
  TradingEngineProvider,
  useEngineChartStore,
  useTradingEngine,
} from "@/features/trading-engine";
import type { Scenario } from "@/features/trading-engine";
import { cn } from "@/lib/utils";

interface ChartStageInnerProps {
  height?: number;
  className?: string;
  showToolbar?: boolean;
  onCandleClick?: (payload: { index: number; price: number }) => void;
  autoPlay?: boolean;
  effectClassName?: string;
  /** Absolute overlay on top of the chart. */
  overlay?: ReactNode;
  /** Content above the chart, inside the engine provider. */
  header?: ReactNode;
  /** Content below the chart, still inside the engine provider. */
  children?: ReactNode;
}

function ChartStageInner({
  height = 420,
  className,
  showToolbar = true,
  onCandleClick,
  autoPlay = true,
  effectClassName,
  overlay,
  header,
  children,
}: ChartStageInnerProps) {
  const { play, snapshot } = useTradingEngine();
  const fitToData = useEngineChartStore((s) => s.fitToData);

  useEffect(() => {
    const total = snapshot?.progress?.totalCandles ?? 40;
    fitToData(Math.min(Math.max(total, 24), 80));
    if (autoPlay) {
      const timer = window.setTimeout(() => play(), 400);
      return () => window.clearTimeout(timer);
    }
    return undefined;
    // Re-fit when scenario identity changes via progress.scenarioId
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, fitToData, play, snapshot?.progress?.scenarioId]);

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {header}
      <div className={cn("relative overflow-hidden rounded-2xl", effectClassName)}>
        <TradingCanvas height={height} onCandleClick={onCandleClick} className="rounded-2xl" />
        {overlay}
      </div>
      {showToolbar ? <PlaybackToolbar /> : null}
      {children}
    </div>
  );
}

interface ChartStageProps extends ChartStageInnerProps {
  scenario: Scenario;
}

/**
 * Wraps TradingEngineProvider + canvas for a single lesson scenario.
 * `children` render below the chart inside the provider (hooks work).
 */
export function ChartStage({ scenario, ...rest }: ChartStageProps) {
  const scenarios = useMemo(() => [scenario], [scenario]);
  const [key, setKey] = useState(scenario.meta.id);

  useEffect(() => {
    setKey(scenario.meta.id);
  }, [scenario.meta.id]);

  return (
    <TradingEngineProvider key={key} scenarios={scenarios} initialScenarioId={scenario.meta.id}>
      <ChartStageInner {...rest} />
    </TradingEngineProvider>
  );
}
