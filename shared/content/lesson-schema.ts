import { z } from "zod";

/**
 * Curriculum levels run 1 (fundamentals) through 9 (mastery/edge cases).
 * See `curriculum.ts` for level metadata.
 */
export const levelSchema = z
  .number()
  .int()
  .min(1)
  .max(9);

export const lessonStepTypeSchema = z.enum([
  "concept",
  "interactive",
  "quiz",
  "reflect",
  "practice-bridge",
]);

const baseStepSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
});

export const conceptStepSchema = baseStepSchema.extend({
  type: z.literal("concept"),
  body: z.string().min(1),
  imageUrl: z.string().optional(),
});

export const interactiveStepSchema = baseStepSchema.extend({
  type: z.literal("interactive"),
  instructions: z.string().min(1),
  chartScenarioId: z.string().min(1),
});

export const quizChoiceSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  correct: z.boolean(),
});

export const quizStepSchema = baseStepSchema.extend({
  type: z.literal("quiz"),
  prompt: z.string().min(1),
  choices: z.array(quizChoiceSchema).min(2),
  explanation: z.string().min(1),
});

export const reflectStepSchema = baseStepSchema.extend({
  type: z.literal("reflect"),
  prompt: z.string().min(1),
});

export const practiceBridgeStepSchema = baseStepSchema.extend({
  type: z.literal("practice-bridge"),
  description: z.string().min(1),
  scenarioId: z.string().min(1),
});

export const lessonStepSchema = z.discriminatedUnion("type", [
  conceptStepSchema,
  interactiveStepSchema,
  quizStepSchema,
  reflectStepSchema,
  practiceBridgeStepSchema,
]);

export const lessonManifestSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  level: levelSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  objectives: z.array(z.string().min(1)).min(1),
  termIds: z.array(z.string().min(1)).default([]),
  steps: z.array(lessonStepSchema).min(1),
  estimatedMinutes: z.number().int().positive().optional(),
});

export type Level = z.infer<typeof levelSchema>;
export type LessonStepType = z.infer<typeof lessonStepTypeSchema>;
export type ConceptStep = z.infer<typeof conceptStepSchema>;
export type InteractiveStep = z.infer<typeof interactiveStepSchema>;
export type QuizChoice = z.infer<typeof quizChoiceSchema>;
export type QuizStep = z.infer<typeof quizStepSchema>;
export type ReflectStep = z.infer<typeof reflectStepSchema>;
export type PracticeBridgeStep = z.infer<typeof practiceBridgeStepSchema>;
export type LessonStep = z.infer<typeof lessonStepSchema>;
export type LessonManifest = z.infer<typeof lessonManifestSchema>;
