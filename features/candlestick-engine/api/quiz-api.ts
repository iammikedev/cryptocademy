import type { QuizQuestion, QuizResult } from "../types/lesson";

export interface QuizCallbacks {
  onSuccess: () => void;
  onFailure: () => void;
}

export interface QuizController {
  question: QuizQuestion;
  selectedIndices: number[];
  result: QuizResult | null;
  selectIndex: (index: number) => void;
  toggleIndex: (index: number) => void;
  checkAnswer: () => QuizResult;
  getResult: () => QuizResult | null;
  reset: () => void;
}

/**
 * Creates a quiz controller for candle-selection questions.
 */
export function createQuizController(
  question: QuizQuestion,
  callbacks?: QuizCallbacks,
): QuizController {
  let selectedIndices: number[] = [];
  let result: QuizResult | null = null;

  const evaluate = (): QuizResult => {
    const sortedSelected = [...selectedIndices].sort((a, b) => a - b);
    const sortedCorrect = [...question.correctIndices].sort((a, b) => a - b);
    const correct =
      sortedSelected.length === sortedCorrect.length &&
      sortedSelected.every((v, i) => v === sortedCorrect[i]);

    const quizResult: QuizResult = {
      questionId: question.id,
      selectedIndices: sortedSelected,
      correct,
      score: correct ? 1 : 0,
    };

    result = quizResult;

    if (correct) {
      callbacks?.onSuccess();
    } else {
      callbacks?.onFailure();
    }

    return quizResult;
  };

  return {
    get question() {
      return question;
    },
    get selectedIndices() {
      return [...selectedIndices];
    },
    get result() {
      return result;
    },
    selectIndex: (index) => {
      selectedIndices = [index];
      result = null;
    },
    toggleIndex: (index) => {
      const exists = selectedIndices.includes(index);
      selectedIndices = exists
        ? selectedIndices.filter((i) => i !== index)
        : [...selectedIndices, index];
      result = null;
    },
    checkAnswer: evaluate,
    getResult: () => result,
    reset: () => {
      selectedIndices = [];
      result = null;
    },
  };
}
