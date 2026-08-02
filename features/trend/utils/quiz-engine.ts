import type { QuizItem, TrendBias } from "../types";
import { classifyBiasFromSeed, generateRandomBiasChart } from "./generate-trend-candles";
import { pickSeed } from "./rng";

export function createQuizDeck(count = 8): QuizItem[] {
  const items: QuizItem[] = [];
  for (let i = 0; i < count; i++) {
    const seed = pickSeed() + i * 9973;
    const answer = classifyBiasFromSeed(seed);
    items.push({
      id: `quiz-${seed}`,
      candles: generateRandomBiasChart(answer, seed),
      answer,
    });
  }
  return items;
}

export function scoreQuiz(answers: readonly TrendBias[], deck: readonly QuizItem[]): {
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
} {
  const total = deck.length;
  let correct = 0;
  for (let i = 0; i < total; i++) {
    if (answers[i] === deck[i]?.answer) correct += 1;
  }
  const percent = total === 0 ? 0 : correct / total;
  return {
    correct,
    total,
    percent,
    passed: percent >= 0.7,
  };
}
