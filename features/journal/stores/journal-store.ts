import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { JournalEntry, JournalEntryDraft } from "@/features/journal/types";
import { useProgressStore } from "@/features/progress/stores/progress-store";

let entryIdCounter = 0;
function nextEntryId(): string {
  entryIdCounter += 1;
  return `journal-${Date.now()}-${entryIdCounter}`;
}

interface JournalState {
  entries: JournalEntry[];
  addEntry: (draft: JournalEntryDraft) => JournalEntry;
  updateEntry: (id: string, patch: Partial<Omit<JournalEntry, "id">>) => void;
  deleteEntry: (id: string) => void;
}

export const useJournalStore = create<JournalState>()(
  persist(
    (set, get) => ({
      entries: [],

      addEntry: (draft) => {
        const entry: JournalEntry = {
          ...draft,
          id: draft.id ?? nextEntryId(),
          createdAt: draft.createdAt ?? Date.now(),
        };
        set({ entries: [entry, ...get().entries] });
        useProgressStore.getState().dispatch("JOURNAL_CREATED", { entryId: entry.id });
        return entry;
      },

      updateEntry: (id, patch) => {
        set({
          entries: get().entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)),
        });
      },

      deleteEntry: (id) => {
        set({ entries: get().entries.filter((entry) => entry.id !== id) });
      },
    }),
    { name: "cfa-journal" },
  ),
);
