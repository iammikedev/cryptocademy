import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { BillingPlan, UserProfile } from "@/features/saas/types/user";

let userIdCounter = 0;
function nextUserId(): string {
  userIdCounter += 1;
  return `user-${Date.now()}-${userIdCounter}`;
}

interface AuthState {
  user: UserProfile | null;
  syncEnabled: boolean;
  lastSyncedAt: string | null;
  /** True once the persisted store has rehydrated from `localStorage` on the client. */
  hasHydrated: boolean;
}

interface AuthActions {
  /** Mock local auth — no password, matches an education scaffold that swaps in a real provider later. */
  signIn: (email: string, displayName: string) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<Pick<UserProfile, "displayName" | "email">>) => void;
  setPlan: (plan: BillingPlan) => void;
  enableSync: () => void;
  disableSync: () => void;
  markSynced: () => void;
  setHasHydrated: (value: boolean) => void;
}

export type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
  user: null,
  syncEnabled: false,
  lastSyncedAt: null,
  hasHydrated: false,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      ...initialState,
      signIn: (email, displayName) =>
        set({
          user: { id: nextUserId(), email, displayName, plan: "free" },
        }),
      signOut: () => set({ user: null, syncEnabled: false, lastSyncedAt: null }),
      updateProfile: (patch) =>
        set((state) => (state.user ? { user: { ...state.user, ...patch } } : state)),
      setPlan: (plan) => set((state) => (state.user ? { user: { ...state.user, plan } } : state)),
      enableSync: () => set({ syncEnabled: true }),
      disableSync: () => set({ syncEnabled: false }),
      markSynced: () => set({ lastSyncedAt: new Date().toISOString() }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "cfa-auth",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ hasHydrated: _hasHydrated, ...rest }) => rest,
    },
  ),
);
