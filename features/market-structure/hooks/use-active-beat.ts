"use client";

import { usePlayback } from "@/features/trading-engine";

import type { LessonTeachBeat } from "../types/lesson";

/** Resolve the latest teach beat at or before the current candle index. */
export function useActiveBeat(beats: LessonTeachBeat[]): LessonTeachBeat | null {
  const { currentIndex } = usePlayback();
  let active: LessonTeachBeat | null = null;
  for (const beat of beats) {
    if (beat.atIndex <= currentIndex) active = beat;
  }
  return active;
}
