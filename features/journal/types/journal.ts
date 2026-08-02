import type { MistakeTag } from "@/shared/scoring";

export type JournalEmotion = "calm" | "confident" | "anxious" | "fomo" | "frustrated" | "disciplined";

export interface JournalEntry {
  id: string;
  createdAt: number;
  title: string;
  body: string;
  emotion?: JournalEmotion;
  mistakeTags?: MistakeTag[];
  scenarioId?: string;
  processScore?: number;
  lessonId?: string;
}

export type JournalEntryDraft = Omit<JournalEntry, "id" | "createdAt"> &
  Partial<Pick<JournalEntry, "id" | "createdAt">>;
