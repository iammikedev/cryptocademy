/** Shared trading-psychology academy domain types. */

export type PsychologySectionId =
  | "hero"
  | "emotion-wheel"
  | "timeline"
  | "emotion-simulator"
  | "decision-simulator"
  | "fomo-animation"
  | "revenge-trading"
  | "professional-mindset"
  | "rules-builder"
  | "journal"
  | "reflection"
  | "breathing"
  | "final-challenge";

export interface PsychologySectionMeta {
  id: PsychologySectionId;
  title: string;
  shortTitle: string;
}

export type EmotionId =
  | "fear"
  | "greed"
  | "fomo"
  | "revenge"
  | "hope"
  | "overconfidence"
  | "impatience"
  | "discipline"
  | "acceptance"
  | "calm";

export interface EmotionDefinition {
  id: EmotionId;
  label: string;
  hue: number;
  definition: string;
  symptoms: readonly string[];
  typicalThoughts: readonly string[];
  badDecisions: readonly string[];
  professionalHabits: readonly string[];
  lessonSummary: string;
}

export type TimelineChoice = "close" | "hold" | "move-stop" | "average-down" | "wait";

export interface TimelineStep {
  id: string;
  title: string;
  narrative: string;
  priceLabel: string;
  pnlLabel: string;
  emotionHint: string;
  choices: readonly TimelineChoice[];
  consequences: Record<TimelineChoice, string>;
}

export type DecisionAction = "long" | "short" | "wait";

export interface DecisionScenario {
  id: string;
  title: string;
  context: string;
  signals: readonly string[];
  prompt: string;
  /** Soft lean — not a guaranteed correct answer. */
  favored: DecisionAction;
  explanations: Record<DecisionAction, string>;
  tags: readonly string[];
}

export interface MindsetPair {
  id: string;
  amateur: string;
  professional: string;
  theme: string;
}

export type TradingRuleId =
  | "max-trades"
  | "max-daily-loss"
  | "max-leverage"
  | "min-rr"
  | "news-filter"
  | "sleep-check"
  | "emotional-check"
  | "hydration"
  | "exercise"
  | "meditation"
  | "custom";

export interface TradingRule {
  id: string;
  ruleId: TradingRuleId;
  label: string;
  description: string;
  enabled: boolean;
  value?: string;
}

export type JournalEmotion =
  | "fear"
  | "greed"
  | "fomo"
  | "revenge"
  | "hope"
  | "calm"
  | "discipline"
  | "overconfidence"
  | "impatience"
  | "acceptance";

export interface PsychologyJournalEntry {
  id: string;
  createdAt: string;
  emotionBefore: JournalEmotion;
  emotionDuring: JournalEmotion;
  emotionAfter: JournalEmotion;
  confidence: number;
  mistakes: string;
  lessons: string;
  mood: number;
  stressLevel: number;
  sleepHours: number;
  notes: string;
  outcome?: "win" | "loss" | "breakeven" | "skipped";
}

export interface ReflectionStats {
  mostCommonEmotion: JournalEmotion | null;
  averageConfidence: number;
  mostCommonMistake: string | null;
  winningEmotions: JournalEmotion[];
  losingEmotions: JournalEmotion[];
  longestDisciplinedStreak: number;
  longestLosingStreak: number;
  entryCount: number;
}

export type ChallengeTrait =
  | "patience"
  | "discipline"
  | "riskAwareness"
  | "consistency"
  | "emotionalControl"
  | "decisionQuality";

export interface ChallengeSituation {
  id: string;
  situation: string;
  options: readonly [
    { id: string; label: string; scores: Partial<Record<ChallengeTrait, number>> },
    { id: string; label: string; scores: Partial<Record<ChallengeTrait, number>> },
    { id: string; label: string; scores: Partial<Record<ChallengeTrait, number>> },
  ];
}

export interface ChallengeScores {
  patience: number;
  discipline: number;
  riskAwareness: number;
  consistency: number;
  emotionalControl: number;
  decisionQuality: number;
  overall: number;
}

export interface PsychologyProgressState {
  completedSectionIds: PsychologySectionId[];
  selectedEmotionId: EmotionId | null;
  rules: TradingRule[];
  journalEntries: PsychologyJournalEntry[];
  challengeScores: ChallengeScores | null;
  revengeCompleted: boolean;
  lastVisitIso: string | null;
}
