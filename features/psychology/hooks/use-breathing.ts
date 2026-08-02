"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { BREATHING_CYCLE } from "@/lib/academy/psychology/constants";

export type BreathPhase = "inhale" | "hold" | "exhale" | "idle" | "done";

interface BreathingState {
  phase: BreathPhase;
  secondsLeft: number;
  cycleProgress: number;
  running: boolean;
  start: () => void;
  skip: () => void;
  reset: () => void;
}

export function useBreathing(totalSeconds: number = BREATHING_CYCLE.totalSeconds): BreathingState {
  const [phase, setPhase] = useState<BreathPhase>("idle");
  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);
  const [cycleProgress, setCycleProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const startedAt = useRef<number | null>(null);
  const raf = useRef<number | null>(null);

  const stopLoop = useCallback(() => {
    if (raf.current !== null) {
      cancelAnimationFrame(raf.current);
      raf.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    stopLoop();
    startedAt.current = null;
    setRunning(false);
    setPhase("idle");
    setSecondsLeft(totalSeconds);
    setCycleProgress(0);
  }, [stopLoop, totalSeconds]);

  const skip = useCallback(() => {
    stopLoop();
    setRunning(false);
    setPhase("done");
    setSecondsLeft(0);
    setCycleProgress(1);
  }, [stopLoop]);

  const start = useCallback(() => {
    startedAt.current = performance.now();
    setRunning(true);
    setPhase("inhale");
    setSecondsLeft(totalSeconds);
  }, [totalSeconds]);

  useEffect(() => {
    if (!running || startedAt.current === null) return;

    const { inhaleSeconds, holdSeconds, exhaleSeconds } = BREATHING_CYCLE;
    const cycleLen = inhaleSeconds + holdSeconds + exhaleSeconds;

    const tick = (now: number) => {
      const startTs = startedAt.current;
      if (startTs === null) return;
      const elapsed = (now - startTs) / 1000;
      const remaining = Math.max(0, totalSeconds - elapsed);
      setSecondsLeft(Math.ceil(remaining));

      if (remaining <= 0) {
        setPhase("done");
        setRunning(false);
        setCycleProgress(1);
        return;
      }

      const inCycle = elapsed % cycleLen;
      if (inCycle < inhaleSeconds) {
        setPhase("inhale");
        setCycleProgress(inCycle / inhaleSeconds);
      } else if (inCycle < inhaleSeconds + holdSeconds) {
        setPhase("hold");
        setCycleProgress((inCycle - inhaleSeconds) / holdSeconds);
      } else {
        setPhase("exhale");
        setCycleProgress((inCycle - inhaleSeconds - holdSeconds) / exhaleSeconds);
      }

      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return stopLoop;
  }, [running, stopLoop, totalSeconds]);

  return { phase, secondsLeft, cycleProgress, running, start, skip, reset };
}
