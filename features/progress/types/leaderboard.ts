/** Process-based leaderboard — never ranks by profit or leverage. */

export type LeaderboardCategory =
  | "lessons-completed"
  | "quiz-accuracy"
  | "learning-streak"
  | "journal-entries"
  | "replay-accuracy"
  | "discipline-score";

export interface LeaderboardEntry {
  id: string;
  displayName: string;
  avatarSeed: string;
  rank: number;
  value: number;
  level: number;
  levelTitle: string;
  isCurrentUser?: boolean;
}

export interface LeaderboardBoard {
  category: LeaderboardCategory;
  label: string;
  description: string;
  unit: string;
  entries: LeaderboardEntry[];
}

export const LEADERBOARD_CATEGORY_META: Record<
  LeaderboardCategory,
  { label: string; description: string; unit: string }
> = {
  "lessons-completed": {
    label: "Most Lessons Completed",
    description: "Consistency in finishing curriculum lessons — not trade outcomes.",
    unit: "lessons",
  },
  "quiz-accuracy": {
    label: "Highest Quiz Accuracy",
    description: "Concept mastery across quizzes.",
    unit: "%",
  },
  "learning-streak": {
    label: "Longest Learning Streak",
    description: "Days of consecutive learning activity.",
    unit: "days",
  },
  "journal-entries": {
    label: "Most Journal Entries",
    description: "Reflection volume — process over PnL.",
    unit: "entries",
  },
  "replay-accuracy": {
    label: "Highest Replay Accuracy",
    description: "Correct structure identification in replays.",
    unit: "%",
  },
  "discipline-score": {
    label: "Best Discipline Score",
    description: "Checklist, risk, journaling, and revenge control.",
    unit: "score",
  },
};
