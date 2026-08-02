export type ChapterId =
  | "overview"
  | "what-is-liquidity"
  | "buy-side"
  | "sell-side"
  | "equal-highs"
  | "equal-lows"
  | "stop-hunts"
  | "liquidity-sweeps"
  | "grab-vs-breakout"
  | "real-examples"
  | "quiz"
  | "summary";

export type ChapterKind =
  | "overview"
  | "visual"
  | "timeline"
  | "click"
  | "phases"
  | "simulator"
  | "split"
  | "scenarios"
  | "quiz"
  | "summary";

export interface ChapterDef {
  id: ChapterId;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  kind: ChapterKind;
  minutes: number;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explain: string;
  /** Optional XP award for a correct answer. */
  xp: number;
}

export interface LiquidityProgressState {
  currentChapterId: ChapterId;
  completedChapterIds: ChapterId[];
  quizScore: number | null;
  quizPassed: boolean;
  quizXp: number;
  practiceScores: Record<string, number>;
  lastVisitIso: string | null;
}
