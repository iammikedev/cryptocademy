"use client";

import { useEffect } from "react";

import { useAuthStore } from "@/features/saas/stores/auth-store";

/**
 * Rehydrates the persisted auth store on mount. Persistence uses `skipHydration`
 * so the client controls when localStorage is read, avoiding SSR/CSR mismatches
 * for the signed-in user and plan badge shown in the top bar.
 */
export function AuthHydrator() {
  useEffect(() => {
    Promise.resolve(useAuthStore.persist.rehydrate()).then(() => {
      useAuthStore.getState().setHasHydrated(true);
    });
  }, []);

  return null;
}
