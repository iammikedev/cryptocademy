import { create } from "zustand";

import type { QuizQuestion, QuizResult } from "../types/lesson";

interface QuizStoreState {
  question: QuizQuestion | null;
  selectedIndices: number[];
  result: QuizResult | null;
  setQuestion: (question: QuizQuestion | null) => void;
  selectCandle: (index: number) => void;
  toggleCandle: (index: number) => void;
  submit: () => QuizResult | null;
  setResult: (result: QuizResult | null) => void;
  reset: () => void;
}

export const useQuizStore = create<QuizStoreState>((set, get) => ({
  question: null,
  selectedIndices: [],
  result: null,
  setQuestion: (question) => set({ question, selectedIndices: [], result: null }),
  selectCandle: (index) => set({ selectedIndices: [index] }),
  toggleCandle: (index) => {
    const { selectedIndices } = get();
    const exists = selectedIndices.includes(index);
    set({
      selectedIndices: exists
        ? selectedIndices.filter((i) => i !== index)
        : [...selectedIndices, index],
    });
  },
  submit: () => {
    const { question, selectedIndices } = get();
    if (!question) return null;

    const sortedSelected = [...selectedIndices].sort((a, b) => a - b);
    const sortedCorrect = [...question.correctIndices].sort((a, b) => a - b);
    const correct =
      sortedSelected.length === sortedCorrect.length &&
      sortedSelected.every((v, i) => v === sortedCorrect[i]);

    const score = correct ? 1 : 0;
    const result: QuizResult = {
      questionId: question.id,
      selectedIndices: sortedSelected,
      correct,
      score,
    };

    set({ result });
    return result;
  },
  setResult: (result) => set({ result }),
  reset: () => set({ question: null, selectedIndices: [], result: null }),
}));
