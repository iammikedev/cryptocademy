import { create } from "zustand";

import type { LevelDefinition } from "@/features/progress/types/level";
import type { ProgressionNotification } from "@/features/progress/types/mission";

interface NotificationState {
  queue: ProgressionNotification[];
  pendingLevelUp: LevelDefinition | null;
  lastXpFloat: { amount: number; id: string } | null;
}

interface NotificationActions {
  pushNotification: (notification: Omit<ProgressionNotification, "id" | "createdAt"> & { id?: string }) => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
  setPendingLevelUp: (level: LevelDefinition | null) => void;
  setLastXpFloat: (amount: number | null) => void;
}

export type NotificationStore = NotificationState & NotificationActions;

let notificationSeq = 0;

export const useNotificationStore = create<NotificationStore>()((set) => ({
  queue: [],
  pendingLevelUp: null,
  lastXpFloat: null,
  pushNotification: (notification) =>
    set((state) => {
      notificationSeq += 1;
      const entry: ProgressionNotification = {
        id: notification.id ?? `n-${notificationSeq}-${Date.now()}`,
        kind: notification.kind,
        title: notification.title,
        description: notification.description,
        xp: notification.xp,
        createdAt: Date.now(),
      };
      return { queue: [...state.queue.slice(-4), entry] };
    }),
  dismissNotification: (id) =>
    set((state) => ({ queue: state.queue.filter((item) => item.id !== id) })),
  clearNotifications: () => set({ queue: [] }),
  setPendingLevelUp: (level) => set({ pendingLevelUp: level }),
  setLastXpFloat: (amount) =>
    set({
      lastXpFloat: amount === null ? null : { amount, id: `xp-${Date.now()}` },
    }),
}));
