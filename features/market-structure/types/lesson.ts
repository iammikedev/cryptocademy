/**
 * Lesson catalog types for Module 01 — Market Structure.
 */

import type { Scenario } from "@/features/trading-engine";

import type { ClickTargetKind, MarketBias } from "./market";

export type LessonKind =
  | "intro"
  | "animated-structure"
  | "interactive-bias"
  | "range"
  | "bos"
  | "choch"
  | "click-practice"
  | "market-replay"
  | "professional-examples"
  | "quiz"
  | "final-challenge";

export interface LessonTeachBeat {
  /** Candle index when this beat becomes active. */
  atIndex: number;
  headline: string;
  /** Short visual cue — keep under ~12 words. */
  cue: string;
}

export interface StructureLessonDef {
  id: string;
  number: number;
  slug: string;
  title: string;
  subtitle: string;
  kind: LessonKind;
  /** Duration estimate for sidebar (minutes). */
  minutes: number;
  teachBeats: LessonTeachBeat[];
  /** Scenario factory — fresh each mount for interactives. */
  createScenario: () => Scenario;
  /** Click practice target kinds (when kind === click-practice | final-challenge). */
  clickTargets?: ClickTargetKind[];
  /** Expected bias for interactive-bias lessons. */
  expectedBias?: MarketBias;
  /** Hide structure labels until user identifies (final challenge). */
  hideLabels?: boolean;
  glossaryKeys?: string[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  /** One-line visual reinforcement after answer. */
  explain: string;
}

export interface ModuleProgressState {
  currentLessonId: string;
  completedLessonIds: string[];
  quizScore: number | null;
  quizPassed: boolean;
  practiceScores: Record<string, number>;
  challengeBestAccuracy: number | null;
  lastVisitIso: string | null;
}
