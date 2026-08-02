"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import type { ReplaySpeed } from "../types";

interface UseChartReplayOptions {
  length: number;
  /** Autoplay on mount */
  autoplay?: boolean;
  initialSpeed?: ReplaySpeed;
  /** Base ms per candle at 1x */
  stepMs?: number;
  onComplete?: () => void;
}

interface UseChartReplayReturn {
  index: number;
  progress: number;
  playing: boolean;
  speed: ReplaySpeed;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  stepForward: () => void;
  stepBack: () => void;
  reset: () => void;
  scrub: (index: number) => void;
  setSpeed: (speed: ReplaySpeed) => void;
}

/**
 * Candle-by-candle replay controller for educational charts.
 */
export function useChartReplay({
  length,
  autoplay = false,
  initialSpeed = 1,
  stepMs = 420,
  onComplete,
}: UseChartReplayOptions): UseChartReplayReturn {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(reduced ? Math.max(length - 1, 0) : 0);
  const [playing, setPlaying] = useState(autoplay && !reduced);
  const [speed, setSpeed] = useState<ReplaySpeed>(initialSpeed);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  const maxIndex = Math.max(length - 1, 0);

  const play = useCallback(() => setPlaying(true), []);
  const pause = useCallback(() => setPlaying(false), []);
  const toggle = useCallback(() => setPlaying((p) => !p), []);

  const stepForward = useCallback(() => {
    setIndex((i) => Math.min(i + 1, maxIndex));
  }, [maxIndex]);

  const stepBack = useCallback(() => {
    setPlaying(false);
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setPlaying(false);
    setIndex(reduced ? maxIndex : 0);
  }, [maxIndex, reduced]);

  const scrub = useCallback(
    (next: number) => {
      setPlaying(false);
      setIndex(Math.min(Math.max(Math.round(next), 0), maxIndex));
    },
    [maxIndex],
  );

  useEffect(() => {
    if (!playing || reduced) return;
    if (index >= maxIndex) {
      setPlaying(false);
      completeRef.current?.();
      return;
    }
    const id = window.setTimeout(() => {
      setIndex((i) => {
        const next = i + 1;
        if (next >= maxIndex) {
          setPlaying(false);
          completeRef.current?.();
          return maxIndex;
        }
        return next;
      });
    }, stepMs / speed);
    return () => window.clearTimeout(id);
  }, [playing, index, maxIndex, speed, stepMs, reduced]);

  useEffect(() => {
    setIndex(reduced ? maxIndex : 0);
  }, [length, maxIndex, reduced]);

  return {
    index,
    progress: maxIndex === 0 ? 1 : index / maxIndex,
    playing,
    speed,
    play,
    pause,
    toggle,
    stepForward,
    stepBack,
    reset,
    scrub,
    setSpeed,
  };
}
