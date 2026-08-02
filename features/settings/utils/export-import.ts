import { z } from "zod";

import { useJournalStore } from "@/features/journal/stores/journal-store";
import { useProgressStore } from "@/features/progress/stores/progress-store";

/** localStorage keys written by the `persist`-backed progress and journal stores. */
export const PROGRESS_STORAGE_KEY = "cfa-progress";
export const JOURNAL_STORAGE_KEY = "cfa-journal";
const EXPORT_FORMAT_VERSION = 1;

const badgeIdSchema = z.enum(["first-sim-trade", "process-score-80", "journal-first"]);
const experiencePathSchema = z.enum(["beginner", "spot", "intermediate"]);
const journalEmotionSchema = z.enum([
  "calm",
  "confident",
  "anxious",
  "fomo",
  "frustrated",
  "disciplined",
]);
const mistakeTagSchema = z.enum([
  "no-stop",
  "oversized",
  "moved-stop-away",
  "fomo-entry",
  "revenge-reentry",
  "ignored-daily-limit",
  "no-invalidation",
]);

const journalEntrySchema = z.object({
  id: z.string(),
  createdAt: z.number(),
  title: z.string(),
  body: z.string(),
  emotion: journalEmotionSchema.optional(),
  mistakeTags: z.array(mistakeTagSchema).optional(),
  scenarioId: z.string().optional(),
  processScore: z.number().optional(),
  lessonId: z.string().optional(),
});

const progressSnapshotSchema = z.object({
  completedLessonIds: z.array(z.string()),
  xp: z.number(),
  streakDays: z.number(),
  lastActiveDate: z.string().nullable(),
  experiencePath: experiencePathSchema.nullable(),
  onboardingComplete: z.boolean(),
  reducedMotion: z.boolean(),
  dailyGoalDone: z.boolean(),
  quizzesCorrect: z.number(),
  unlockedBadgeIds: z.array(badgeIdSchema),
});

const userDataExportSchema = z.object({
  version: z.literal(EXPORT_FORMAT_VERSION),
  exportedAt: z.string(),
  progress: progressSnapshotSchema,
  journalEntries: z.array(journalEntrySchema),
});

export type UserDataExport = z.infer<typeof userDataExportSchema>;

/**
 * Snapshots the persisted `cfa-progress` and `cfa-journal` localStorage-backed stores into a
 * single portable JSON document.
 */
export function exportUserData(): UserDataExport {
  const progress = useProgressStore.getState();
  const journal = useJournalStore.getState();

  return {
    version: EXPORT_FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    progress: {
      completedLessonIds: progress.completedLessonIds,
      xp: progress.xp,
      streakDays: progress.streakDays,
      lastActiveDate: progress.lastActiveDate,
      experiencePath: progress.experiencePath,
      onboardingComplete: progress.onboardingComplete,
      reducedMotion: progress.reducedMotion,
      dailyGoalDone: progress.dailyGoalDone,
      quizzesCorrect: progress.quizzesCorrect,
      unlockedBadgeIds: progress.unlockedBadgeIds,
    },
    journalEntries: journal.entries,
  };
}

export function serializeUserDataExport(data: UserDataExport): string {
  return JSON.stringify(data, null, 2);
}

export type ImportUserDataResult =
  | { success: true; journalEntryCount: number }
  | { success: false; error: string };

/**
 * Validates an export document with Zod, then hydrates the progress and journal stores
 * directly — Zustand's `persist` middleware writes the change back to the
 * `PROGRESS_STORAGE_KEY` / `JOURNAL_STORAGE_KEY` localStorage entries automatically.
 */
export function importUserData(rawJson: string): ImportUserDataResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { success: false, error: "That file is not valid JSON." };
  }

  const result = userDataExportSchema.safeParse(parsed);
  if (!result.success) {
    return { success: false, error: "That file doesn't match the expected export format." };
  }

  const { progress, journalEntries } = result.data;

  useProgressStore.setState({ ...progress, hasHydrated: true });
  useJournalStore.setState({ entries: journalEntries });

  return { success: true, journalEntryCount: journalEntries.length };
}
