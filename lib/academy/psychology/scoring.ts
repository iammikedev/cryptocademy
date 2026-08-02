import type {
  ChallengeScores,
  ChallengeTrait,
  JournalEmotion,
  PsychologyJournalEntry,
  ReflectionStats,
} from "@/types/psychology";

const TRAITS: ChallengeTrait[] = [
  "patience",
  "discipline",
  "riskAwareness",
  "consistency",
  "emotionalControl",
  "decisionQuality",
];

export function emptyChallengeScores(): ChallengeScores {
  return {
    patience: 0,
    discipline: 0,
    riskAwareness: 0,
    consistency: 0,
    emotionalControl: 0,
    decisionQuality: 0,
    overall: 0,
  };
}

/** Normalize raw trait deltas into 0–100 scores. */
export function finalizeChallengeScores(
  raw: Record<ChallengeTrait, number>,
  questionCount: number,
): ChallengeScores {
  const maxPerTrait = questionCount * 2;
  const normalized = {} as Record<ChallengeTrait, number>;
  let sum = 0;

  for (const trait of TRAITS) {
    const clamped = Math.max(-maxPerTrait, Math.min(maxPerTrait, raw[trait]));
    const score = Math.round(((clamped + maxPerTrait) / (maxPerTrait * 2)) * 100);
    normalized[trait] = score;
    sum += score;
  }

  return {
    ...normalized,
    overall: Math.round(sum / TRAITS.length),
  };
}

export function buildChallengeFeedback(scores: ChallengeScores): string[] {
  const feedback: string[] = [];

  if (scores.emotionalControl < 55) {
    feedback.push(
      "Emotional control dipped under pressure — build a mandatory pause after losses before any new risk.",
    );
  } else {
    feedback.push("Emotional control held up in most scenarios — protect that with written cool-down rules.");
  }

  if (scores.patience < 55) {
    feedback.push(
      "Patience scored lower when setups were incomplete or FOMO was present — rehearse waiting as an active skill.",
    );
  }

  if (scores.discipline < 55) {
    feedback.push(
      "Discipline slipped when rules conflicted with urges — shrink discretion: checklists before clicks.",
    );
  }

  if (scores.riskAwareness < 55) {
    feedback.push(
      "Risk awareness needs work around size, stops, and session limits — treat limits as non-negotiable.",
    );
  }

  if (scores.consistency >= 70 && scores.decisionQuality >= 70) {
    feedback.push(
      "Consistency and decision quality were relative strengths — keep grading process even on green days.",
    );
  }

  if (scores.overall >= 75) {
    feedback.push(
      "Overall: strong process orientation. Keep journaling rule adherence so winners do not loosen standards.",
    );
  } else if (scores.overall >= 55) {
    feedback.push(
      "Overall: mixed. You recognize good process but still negotiate with it under stress — tighten pre-commitments.",
    );
  } else {
    feedback.push(
      "Overall: emotions are still driving too many choices. Slow down, reduce size, and practice one rule at a time.",
    );
  }

  return feedback;
}

function mode<T extends string>(items: T[]): T | null {
  if (items.length === 0) return null;
  const counts = new Map<T, number>();
  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  let best: T | null = null;
  let bestCount = 0;
  for (const [key, count] of counts) {
    if (count > bestCount) {
      best = key;
      bestCount = count;
    }
  }
  return best;
}

export function computeReflectionStats(entries: PsychologyJournalEntry[]): ReflectionStats {
  if (entries.length === 0) {
    return {
      mostCommonEmotion: null,
      averageConfidence: 0,
      mostCommonMistake: null,
      winningEmotions: [],
      losingEmotions: [],
      longestDisciplinedStreak: 0,
      longestLosingStreak: 0,
      entryCount: 0,
    };
  }

  const before = entries.map((e) => e.emotionBefore);
  const avgConfidence =
    entries.reduce((sum, e) => sum + e.confidence, 0) / entries.length;

  const mistakeTexts = entries
    .map((e) => e.mistakes.trim().toLowerCase())
    .filter((m) => m.length > 0);
  const mistakeMode = mode(mistakeTexts);

  const winningEmotions = entries
    .filter((e) => e.outcome === "win")
    .map((e) => e.emotionDuring);
  const losingEmotions = entries
    .filter((e) => e.outcome === "loss")
    .map((e) => e.emotionDuring);

  let longestDiscipline = 0;
  let currentDiscipline = 0;
  let longestLosing = 0;
  let currentLosing = 0;

  for (const entry of entries) {
    const disciplined =
      entry.emotionBefore === "discipline" ||
      entry.emotionBefore === "calm" ||
      entry.emotionBefore === "acceptance";
    if (disciplined) {
      currentDiscipline += 1;
      longestDiscipline = Math.max(longestDiscipline, currentDiscipline);
    } else {
      currentDiscipline = 0;
    }

    if (entry.outcome === "loss") {
      currentLosing += 1;
      longestLosing = Math.max(longestLosing, currentLosing);
    } else {
      currentLosing = 0;
    }
  }

  const uniqueWinning = [...new Set(winningEmotions)] as JournalEmotion[];
  const uniqueLosing = [...new Set(losingEmotions)] as JournalEmotion[];

  return {
    mostCommonEmotion: mode(before),
    averageConfidence: Math.round(avgConfidence * 10) / 10,
    mostCommonMistake: mistakeMode,
    winningEmotions: uniqueWinning.slice(0, 4),
    losingEmotions: uniqueLosing.slice(0, 4),
    longestDisciplinedStreak: longestDiscipline,
    longestLosingStreak: longestLosing,
    entryCount: entries.length,
  };
}
