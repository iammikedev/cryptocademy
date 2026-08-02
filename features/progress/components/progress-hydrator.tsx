"use client";

import { useEffect } from "react";

import { useProgressStore } from "@/features/progress/stores/progress-store";

/**
 * Rehydrates the persisted progress store on mount. Persistence uses
 * `skipHydration` so the client controls when localStorage is read,
 * avoiding SSR/CSR mismatches for XP and badge state.
 */
export function ProgressHydrator() {
  useEffect(() => {
    Promise.resolve(useProgressStore.persist.rehydrate()).then(() => {
      useProgressStore.getState().setHasHydrated(true);
    });
  }, []);

  return null;
}
