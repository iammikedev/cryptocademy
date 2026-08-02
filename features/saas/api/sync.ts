import { useJournalStore } from "@/features/journal/stores/journal-store";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import { useAuthStore } from "@/features/saas/stores/auth-store";

/**
 * localStorage key standing in for a cloud backup. Mirrors the shape of the
 * settings export/import feature (`features/settings/utils/export-import.ts`) but is
 * kept local to this feature to avoid a cross-feature import — see `folder-structure.mdc`.
 */
export const CLOUD_BACKUP_STORAGE_KEY = "cfa-cloud-backup";

type ProgressSnapshot = Pick<
  ReturnType<typeof useProgressStore.getState>,
  | "completedLessonIds"
  | "xp"
  | "streakDays"
  | "lastActiveDate"
  | "experiencePath"
  | "onboardingComplete"
  | "dailyGoalDone"
  | "quizzesCorrect"
  | "unlockedBadgeIds"
>;

interface CloudBackup {
  syncedAt: string;
  progress: ProgressSnapshot;
  journalEntries: ReturnType<typeof useJournalStore.getState>["entries"];
}

export type SyncResult = { success: true; syncedAt: string } | { success: false; error: string };

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/** Pushes local progress + journal state into the mock cloud backup, when sync is enabled. */
export function syncPush(): SyncResult {
  if (!isBrowser()) {
    return { success: false, error: "Sync is only available in the browser." };
  }
  if (!useAuthStore.getState().syncEnabled) {
    return { success: false, error: "Enable cloud sync first." };
  }

  const progress = useProgressStore.getState();
  const journal = useJournalStore.getState();
  const backup: CloudBackup = {
    syncedAt: new Date().toISOString(),
    progress: {
      completedLessonIds: progress.completedLessonIds,
      xp: progress.xp,
      streakDays: progress.streakDays,
      lastActiveDate: progress.lastActiveDate,
      experiencePath: progress.experiencePath,
      onboardingComplete: progress.onboardingComplete,
      dailyGoalDone: progress.dailyGoalDone,
      quizzesCorrect: progress.quizzesCorrect,
      unlockedBadgeIds: progress.unlockedBadgeIds,
    },
    journalEntries: journal.entries,
  };

  try {
    window.localStorage.setItem(CLOUD_BACKUP_STORAGE_KEY, JSON.stringify(backup));
    useAuthStore.getState().markSynced();
    return { success: true, syncedAt: backup.syncedAt };
  } catch {
    return { success: false, error: "Could not write to the mock cloud backup." };
  }
}

/** Pulls the mock cloud backup into local progress + journal state, when sync is enabled. */
export function syncPull(): SyncResult {
  if (!isBrowser()) {
    return { success: false, error: "Sync is only available in the browser." };
  }
  if (!useAuthStore.getState().syncEnabled) {
    return { success: false, error: "Enable cloud sync first." };
  }

  const raw = window.localStorage.getItem(CLOUD_BACKUP_STORAGE_KEY);
  if (!raw) {
    return { success: false, error: "No cloud backup found yet — sync now to create one." };
  }

  try {
    const backup = JSON.parse(raw) as CloudBackup;
    useProgressStore.setState({ ...backup.progress, hasHydrated: true });
    useJournalStore.setState({ entries: backup.journalEntries });
    useAuthStore.getState().markSynced();
    return { success: true, syncedAt: backup.syncedAt };
  } catch {
    return { success: false, error: "The cloud backup is corrupted." };
  }
}
