"use client";

import { useMemo } from "react";

import { computeLevelProgress } from "@/features/progress/engine/xp-engine";
import { useProgressStore } from "@/features/progress/stores/progress-store";

export function useLevel() {
  const xp = useProgressStore((state) => state.xp);
  return useMemo(() => computeLevelProgress(xp), [xp]);
}

export function useXp() {
  const xp = useProgressStore((state) => state.xp);
  const addXp = useProgressStore((state) => state.addXp);
  const level = useLevel();
  return { xp, addXp, level };
}
