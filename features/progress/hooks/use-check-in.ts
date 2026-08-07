"use client";

import { useMemo } from "react";

import { todayIso } from "@/features/progress/engine/achievement-engine";
import { useProgressStore } from "@/features/progress/stores/progress-store";

export function useCheckIn() {
  const checkIns = useProgressStore((state) => state.checkIns);
  const submitCheckIn = useProgressStore((state) => state.submitCheckIn);
  const today = todayIso();
  const todayEntry = checkIns[today] ?? null;

  return useMemo(
    () => ({
      todayEntry,
      submitCheckIn,
      morningDone: Boolean(todayEntry?.morningXpAwarded),
      eveningDone: Boolean(todayEntry?.eveningXpAwarded),
    }),
    [todayEntry, submitCheckIn],
  );
}
