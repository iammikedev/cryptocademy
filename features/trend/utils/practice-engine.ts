import { PRACTICE_ROUND_COUNT } from "../constants/lessons";
import type { PracticeRound, TrendBias } from "../types";
import { classifyBiasFromSeed, generateRandomBiasChart } from "./generate-trend-candles";
import { pickSeed } from "./rng";

export function createPracticeSession(count = PRACTICE_ROUND_COUNT): PracticeRound[] {
  const rounds: PracticeRound[] = [];
  for (let i = 0; i < count; i++) {
    const seed = pickSeed() + i * 7919;
    const answer = classifyBiasFromSeed(seed);
    rounds.push({
      id: `practice-${seed}`,
      candles: generateRandomBiasChart(answer, seed),
      answer,
    });
  }
  return rounds;
}

export function scorePractice(
  labels: readonly TrendBias[],
  rounds: readonly PracticeRound[],
): { correct: number; total: number; percent: number } {
  const total = rounds.length;
  let correct = 0;
  for (let i = 0; i < total; i++) {
    if (labels[i] === rounds[i]?.answer) correct += 1;
  }
  return {
    correct,
    total,
    percent: total === 0 ? 0 : Math.round((correct / total) * 100),
  };
}
