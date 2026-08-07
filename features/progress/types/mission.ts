export type MissionFrequency = "daily" | "weekly" | "monthly";

export type MissionKind =
  | "complete-lesson"
  | "pass-quiz"
  | "finish-simulation"
  | "journal-entry"
  | "journal-review"
  | "follow-checklist"
  | "correct-trade"
  | "login-streak"
  | "identify-bos"
  | "identify-choch"
  | "calculate-rr"
  | "finish-replay"
  | "psychology-module"
  | "daily-check-in"
  | "position-size";

export interface MissionDefinition {
  id: string;
  title: string;
  description: string;
  kind: MissionKind;
  frequency: MissionFrequency;
  target: number;
  xpReward: number;
  icon: string;
}

export interface MissionRuntime {
  id: string;
  definitionId: string;
  title: string;
  description: string;
  kind: MissionKind;
  frequency: MissionFrequency;
  target: number;
  progress: number;
  xpReward: number;
  icon: string;
  completed: boolean;
  claimed: boolean;
  /** ISO date the mission window started (day, week, or month). */
  windowStart: string;
}

export interface ProgressSnapshot {
  lessonProgress: number;
  quizProgress: number;
  simulationProgress: number;
  journalProgress: number;
  accuracy: number;
  overallCompletion: number;
}

export type ExperiencePath = "beginner" | "spot" | "intermediate";

export type ProgressionNotificationKind =
  | "achievement-unlocked"
  | "xp-gained"
  | "level-up"
  | "mission-complete"
  | "challenge-ready"
  | "lesson-unlocked"
  | "check-in";

export interface ProgressionNotification {
  id: string;
  kind: ProgressionNotificationKind;
  title: string;
  description: string;
  xp?: number;
  createdAt: number;
}
