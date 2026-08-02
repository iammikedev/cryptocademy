"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

interface UseTimelinePlayerOptions {
  /** Total discrete steps (e.g. candle count or phase count). */
  length: number;
  /** Ms between auto-advance ticks. */
  intervalMs?: number;
  /** Start playing on mount. */
  autoPlay?: boolean;
  /** Loop when reaching the end. */
  loop?: boolean;
}

export function useTimelinePlayer({
  length,
  intervalMs = 700,
  autoPlay = false,
  loop = false,
}: UseTimelinePlayerOptions) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(autoPlay && !reduced);
  const lengthRef = useRef(length);
  lengthRef.current = length;

  const play = useCallback(() => setPlaying(true), []);
  const pause = useCallback(() => setPlaying(false), []);
  const restart = useCallback(() => {
    setIndex(0);
    setPlaying(!reduced);
  }, [reduced]);

  const stepTo = useCallback((next: number) => {
    const max = Math.max(lengthRef.current - 1, 0);
    setIndex(Math.min(Math.max(next, 0), max));
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    if (length <= 0) return;

    const id = window.setInterval(() => {
      setIndex((prev) => {
        if (prev >= length - 1) {
          if (loop) return 0;
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [playing, reduced, length, intervalMs, loop]);

  useEffect(() => {
    if (index > length - 1) setIndex(Math.max(length - 1, 0));
  }, [length, index]);

  return {
    index,
    playing,
    play,
    pause,
    restart,
    stepTo,
    progress: length <= 1 ? 1 : index / (length - 1),
    isComplete: length > 0 && index >= length - 1,
  };
}
