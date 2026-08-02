"use client";

import { useCallback, useState } from "react";

import { TRADING_TIMELINE } from "@/lib/academy/psychology/timeline";
import type { TimelineChoice } from "@/types/psychology";

interface TimelineState {
  stepIndex: number;
  choice: TimelineChoice | null;
  consequence: string | null;
  completed: boolean;
  selectChoice: (choice: TimelineChoice) => void;
  continueNext: () => void;
  reset: () => void;
  step: (typeof TRADING_TIMELINE)[number];
  total: number;
}

export function useTimeline(): TimelineState {
  const [stepIndex, setStepIndex] = useState(0);
  const [choice, setChoice] = useState<TimelineChoice | null>(null);
  const [consequence, setConsequence] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const step = TRADING_TIMELINE[stepIndex] ?? TRADING_TIMELINE[0]!;
  const total = TRADING_TIMELINE.length;

  const selectChoice = useCallback(
    (next: TimelineChoice) => {
      const current = TRADING_TIMELINE[stepIndex];
      if (!current) return;
      setChoice(next);
      setConsequence(current.consequences[next]);
    },
    [stepIndex],
  );

  const continueNext = useCallback(() => {
    if (stepIndex >= total - 1) {
      setCompleted(true);
      return;
    }
    setStepIndex((i) => i + 1);
    setChoice(null);
    setConsequence(null);
  }, [stepIndex, total]);

  const reset = useCallback(() => {
    setStepIndex(0);
    setChoice(null);
    setConsequence(null);
    setCompleted(false);
  }, []);

  return {
    stepIndex,
    choice,
    consequence,
    completed,
    selectChoice,
    continueNext,
    reset,
    step,
    total,
  };
}
