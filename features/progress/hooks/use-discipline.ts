"use client";

import { useMemo } from "react";

import {
  computeDisciplineScore,
  disciplineInputsFromCounters,
} from "@/features/progress/engine/discipline-engine";
import { useProgressStore } from "@/features/progress/stores/progress-store";

export function useDiscipline() {
  const counters = useProgressStore((state) => state.counters);

  return useMemo(() => {
    return computeDisciplineScore(disciplineInputsFromCounters(counters));
  }, [counters]);
}
