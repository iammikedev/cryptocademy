"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { TradingEngine, type TradingEngineSnapshot } from "../engine/trading-engine";
import type { Scenario } from "../types/scenario";
import { useAnnotationStore } from "../stores/annotation-store";
import { useEngineChartStore } from "../stores/chart-store";
import { usePlaybackStore } from "../stores/playback-store";
import { useScenarioStore } from "../stores/scenario-store";
import { useTradingStore } from "../stores/trading-store";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

interface TradingEngineContextValue {
  engine: TradingEngine;
  snapshot: TradingEngineSnapshot | null;
}

const TradingEngineContext = createContext<TradingEngineContextValue | null>(null);

interface TradingEngineProviderProps {
  scenarios: Scenario[];
  initialScenarioId?: string;
  children: ReactNode;
}

function syncEngineStores(
  next: TradingEngineSnapshot,
  setSnapshot: (next: TradingEngineSnapshot) => void,
): void {
  setSnapshot(next);
  usePlaybackStore.getState().setStatus(next.market.status);
  usePlaybackStore.getState().setSpeed(next.market.speed);
  usePlaybackStore.getState().setIndex(next.market.currentIndex, next.market.candleProgress);
  usePlaybackStore.getState().setLoop(next.market.loop);
  useTradingStore.getState().setSnapshot({
    currentPrice: next.trading.currentPrice,
    currentCandle: next.trading.currentCandle,
    bias: next.trading.bias,
    volumeProfile: next.trading.volumeProfile,
    scenarioProgressPercent: next.trading.scenarioProgressPercent,
  });
  useAnnotationStore.getState().setAnnotations(next.annotations);
  useScenarioStore.getState().setProgress(next.progress);
}

/**
 * Owns a TradingEngine instance, mirrors snapshot into Zustand stores,
 * and exposes the engine via context for hooks.
 */
export function TradingEngineProvider({
  scenarios,
  initialScenarioId,
  children,
}: TradingEngineProviderProps) {
  const [engine] = useState(() => new TradingEngine());
  const [snapshot, setSnapshot] = useState<TradingEngineSnapshot | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    engine.setReducedMotion(reducedMotion);
  }, [engine, reducedMotion]);

  useEffect(() => {
    useScenarioStore.getState().setScenarios(scenarios);
    engine.bootstrap(scenarios, initialScenarioId);
    const active = engine.scenarios.getActive();
    if (active) {
      useScenarioStore.getState().setActiveId(active.meta.id);
      useEngineChartStore.getState().fitToData(Math.min(active.candles.length, 60));
    }

    // Avoid useEffectEvent — Next's compiled React build does not expose it.
    const unsubscribe = engine.subscribe((next) => {
      syncEngineStores(next, setSnapshot);
    });

    const unsubCandle = engine.on("onCandle", ({ index }) => {
      const { viewport, setViewport } = useEngineChartStore.getState();
      const end = viewport.startIndex + viewport.visibleCount;
      if (index >= end - 2) {
        setViewport({ startIndex: Math.max(index - viewport.visibleCount + 4, 0) });
      }
    });

    const unsubCheckpoint = engine.on("onCheckpoint", ({ checkpoint }) => {
      useScenarioStore.getState().setActiveCheckpointId(checkpoint.id);
    });

    return () => {
      unsubscribe();
      unsubCandle();
      unsubCheckpoint();
      // Do not destroy here — React Strict Mode remounts effects and would
      // kill the useState-owned engine. Provider teardown is GC-bound.
    };
    // Mount-once engine lifetime; swap scenarios via loadScenario / selectScenario.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine]);

  return (
    <TradingEngineContext.Provider value={{ engine, snapshot }}>
      {children}
    </TradingEngineContext.Provider>
  );
}

export function useTradingEngineContext(): TradingEngineContextValue {
  const ctx = useContext(TradingEngineContext);
  if (!ctx) {
    throw new Error("useTradingEngine must be used within TradingEngineProvider");
  }
  return ctx;
}
