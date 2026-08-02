"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { DEFAULT_TRADING_RULES } from "@/lib/academy/psychology/constants";
import type {
  ChallengeScores,
  EmotionId,
  PsychologyJournalEntry,
  PsychologyProgressState,
  PsychologySectionId,
  TradingRule,
} from "@/types/psychology";

interface PsychologyActions {
  completeSection: (sectionId: PsychologySectionId) => void;
  setSelectedEmotion: (id: EmotionId | null) => void;
  setRules: (rules: TradingRule[]) => void;
  toggleRule: (id: string) => void;
  updateRuleValue: (id: string, value: string) => void;
  addCustomRule: (label: string, description: string) => void;
  addJournalEntry: (entry: Omit<PsychologyJournalEntry, "id" | "createdAt">) => void;
  deleteJournalEntry: (id: string) => void;
  setChallengeScores: (scores: ChallengeScores) => void;
  setRevengeCompleted: (value: boolean) => void;
  touchVisit: () => void;
  resetModule: () => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

export type PsychologyStore = PsychologyProgressState & PsychologyActions;

const initialState: PsychologyProgressState = {
  completedSectionIds: [],
  selectedEmotionId: null,
  rules: DEFAULT_TRADING_RULES,
  journalEntries: [],
  challengeScores: null,
  revengeCompleted: false,
  lastVisitIso: null,
};

export const usePsychologyStore = create<PsychologyStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      completeSection: (sectionId) => {
        const { completedSectionIds } = get();
        if (completedSectionIds.includes(sectionId)) {
          set({ lastVisitIso: new Date().toISOString() });
          return;
        }
        set({
          completedSectionIds: [...completedSectionIds, sectionId],
          lastVisitIso: new Date().toISOString(),
        });
      },
      setSelectedEmotion: (selectedEmotionId) => set({ selectedEmotionId }),
      setRules: (rules) => set({ rules, lastVisitIso: new Date().toISOString() }),
      toggleRule: (id) => {
        const rules = get().rules.map((rule) =>
          rule.id === id ? { ...rule, enabled: !rule.enabled } : rule,
        );
        set({ rules, lastVisitIso: new Date().toISOString() });
      },
      updateRuleValue: (id, value) => {
        const rules = get().rules.map((rule) => (rule.id === id ? { ...rule, value } : rule));
        set({ rules, lastVisitIso: new Date().toISOString() });
      },
      addCustomRule: (label, description) => {
        const rule: TradingRule = {
          id: `custom-${Date.now()}`,
          ruleId: "custom",
          label,
          description,
          enabled: true,
          value: "",
        };
        set({
          rules: [...get().rules, rule],
          lastVisitIso: new Date().toISOString(),
        });
      },
      addJournalEntry: (entry) => {
        const full: PsychologyJournalEntry = {
          ...entry,
          id: `journal-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set({
          journalEntries: [full, ...get().journalEntries],
          lastVisitIso: new Date().toISOString(),
        });
      },
      deleteJournalEntry: (id) =>
        set({
          journalEntries: get().journalEntries.filter((e) => e.id !== id),
          lastVisitIso: new Date().toISOString(),
        }),
      setChallengeScores: (challengeScores) =>
        set({ challengeScores, lastVisitIso: new Date().toISOString() }),
      setRevengeCompleted: (revengeCompleted) => set({ revengeCompleted }),
      touchVisit: () => set({ lastVisitIso: new Date().toISOString() }),
      resetModule: () => set({ ...initialState, hasHydrated: true }),
    }),
    {
      name: "psychology-academy-progress",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        completedSectionIds: state.completedSectionIds,
        selectedEmotionId: state.selectedEmotionId,
        rules: state.rules,
        journalEntries: state.journalEntries,
        challengeScores: state.challengeScores,
        revengeCompleted: state.revengeCompleted,
        lastVisitIso: state.lastVisitIso,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
