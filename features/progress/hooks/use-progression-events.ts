"use client";

import { useEffect } from "react";

import { emitProgressionEvent } from "@/features/progress/engine/event-bus";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import type { ProgressionEventMap, ProgressionEventName } from "@/features/progress/types/events";

/**
 * Stable helpers for emitting progression events from any feature.
 * Prefer `dispatch` from the store so XP/achievements/missions stay in sync.
 */
export function useProgressionEvents() {
  const dispatch = useProgressStore((state) => state.dispatch);
  const recordDailyLogin = useProgressStore((state) => state.recordDailyLogin);
  const hasHydrated = useProgressStore((state) => state.hasHydrated);

  useEffect(() => {
    if (hasHydrated) {
      recordDailyLogin();
    }
  }, [hasHydrated, recordDailyLogin]);

  function emit<E extends ProgressionEventName>(event: E, payload: ProgressionEventMap[E]) {
    dispatch(event, payload);
  }

  /** Bus-only emit for listeners that should not mutate progress (analytics, sound). */
  function emitBusOnly<E extends ProgressionEventName>(event: E, payload: ProgressionEventMap[E]) {
    emitProgressionEvent(event, payload);
  }

  return { emit, emitBusOnly, dispatch };
}
