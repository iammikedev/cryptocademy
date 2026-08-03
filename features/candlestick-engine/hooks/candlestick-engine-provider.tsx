"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { CandlestickEngine, type CandlestickSnapshot } from "../core/candlestick-engine";
import type { Candle } from "../types/market";
import { useCrosshairStore } from "../stores/crosshair-store";
import { useDrawingStore } from "../stores/drawing-store";
import { useIndicatorStore } from "../stores/indicator-store";
import { useReplayStore } from "../stores/replay-store";
import { useTradeStore } from "../stores/trade-store";
import { useChartUiStore } from "../stores/ui-store";
import { useViewportStore } from "../stores/viewport-store";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

interface CandlestickEngineContextValue {
  engine: CandlestickEngine;
  snapshot: CandlestickSnapshot | null;
}

const CandlestickEngineContext = createContext<CandlestickEngineContextValue | null>(null);

interface CandlestickEngineProviderProps {
  candles: Candle[];
  children: ReactNode;
}

function syncEngineStores(next: CandlestickSnapshot): void {
  const replay = next.replay;
  useReplayStore.getState().setSnapshot(replay);
  useTradeStore.getState().setMetrics(next.tradeMetrics);
  useDrawingStore.getState().setDrawings(next.drawings);
  useViewportStore.getState().setViewport(next.viewport);
}

/**
 * Owns a CandlestickEngine instance, runs rAF tick loop, mirrors snapshot into Zustand.
 */
export function CandlestickEngineProvider({
  candles,
  children,
}: CandlestickEngineProviderProps) {
  const [engine] = useState(() => new CandlestickEngine({ chartWidth: 800 }));
  const [snapshot, setSnapshot] = useState<CandlestickSnapshot | null>(null);
  const reducedMotion = useReducedMotion();
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    engine.animation.prefersReducedMotion = reducedMotion;
  }, [engine, reducedMotion]);

  useEffect(() => {
    engine.bootstrap(candles);
    useViewportStore.getState().reset(candles.length);
    engine.interaction.setViewport(useViewportStore.getState().viewport);
    const initial = engine.getSnapshot();
    syncEngineStores(initial);
    setSnapshot(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine, candles]);

  useEffect(() => {
    const unsubscribe = engine.subscribe((next) => {
      syncEngineStores(next);
      setSnapshot(next);
    });
    return unsubscribe;
  }, [engine]);

  useEffect(() => {
    const indicatorVisibility = useIndicatorStore.getState().visibility;
    for (const [id, visible] of Object.entries(indicatorVisibility)) {
      engine.setIndicatorToggle(id as keyof typeof indicatorVisibility, visible);
    }

    return useIndicatorStore.subscribe((state, prev) => {
      for (const id of Object.keys(state.visibility) as Array<keyof typeof state.visibility>) {
        if (state.visibility[id] !== prev.visibility[id]) {
          engine.setIndicatorToggle(id, state.visibility[id] ?? false);
        }
      }
    });
  }, [engine]);

  useEffect(() => {
    const smcVisibility = useChartUiStore.getState().showSmc;
    for (const [id, visible] of Object.entries(smcVisibility)) {
      engine.setSmcToggle(id as keyof typeof smcVisibility, visible);
    }

    return useChartUiStore.subscribe((state, prev) => {
      for (const id of Object.keys(state.showSmc) as Array<keyof typeof state.showSmc>) {
        if (state.showSmc[id] !== prev.showSmc[id]) {
          engine.setSmcToggle(id, state.showSmc[id] ?? false);
        }
      }
    });
  }, [engine]);

  useEffect(() => {
    return useViewportStore.subscribe((state, prev) => {
      if (state.viewport !== prev.viewport) {
        engine.interaction.setViewport(state.viewport);
        engine.getSnapshot();
        setSnapshot(engine.getSnapshot());
      }
    });
  }, [engine]);

  useEffect(() => {
    const loop = (timestamp: number) => {
      rafRef.current = requestAnimationFrame(loop);

      if (lastTickRef.current === null) {
        lastTickRef.current = timestamp;
        return;
      }

      const dt = timestamp - lastTickRef.current;
      lastTickRef.current = timestamp;

      const status = engine.replay.getState().status;
      if (status === "playing") {
        engine.tick(dt);
      }
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTickRef.current = null;
    };
  }, [engine]);

  return (
    <CandlestickEngineContext.Provider value={{ engine, snapshot }}>
      {children}
    </CandlestickEngineContext.Provider>
  );
}

export function useCandlestickEngineContext(): CandlestickEngineContextValue {
  const ctx = useContext(CandlestickEngineContext);
  if (!ctx) {
    throw new Error("useCandlestickEngine must be used within CandlestickEngineProvider");
  }
  return ctx;
}
