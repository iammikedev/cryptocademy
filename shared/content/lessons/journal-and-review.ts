import type { LessonManifest } from "@/shared/content/lesson-schema";

export const journalAndReviewLesson: LessonManifest = {
  id: "l9-journal-and-review",
  slug: "journal-and-review",
  level: 9,
  title: "Journal and Review",
  summary:
    "Close the loop on every trade with a short journal entry, and turn a stack of entries into a weekly review that actually changes behavior.",
  objectives: [
    "Write a journal entry that captures plan, emotion, and process — not just the outcome",
    "Explain why reviewing process score trends matters more than reviewing P&L trends",
    "Run a simple weekly review that turns patterns into one concrete adjustment",
  ],
  termIds: [],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-journal-intro",
      type: "concept",
      title: "A journal entry is a data point, not a diary",
      body: "A useful journal entry records what the plan was, what emotion was present, which mistakes (if any) showed up, and the process score — not just whether the trade won or lost. P&L is contextual; the process fields are what future-you can actually learn from.",
    },
    {
      id: "concept-journal-review",
      type: "concept",
      title: "Reviewing for patterns, not single trades",
      body: "A weekly review looks across entries for repeating mistake tags, a declining or improving average process score, and emotional patterns tied to specific setups or times of day. The goal of a review is one concrete adjustment for next week — not a re-litigation of every trade.",
    },
    {
      id: "interactive-journal-pattern",
      type: "interactive",
      title: "Spot the repeating pattern",
      instructions: "Across this session, notice which mistake would show up again and again in a journal review.",
      chartScenarioId: "l9-journal-and-review-pattern",
    },
    {
      id: "quiz-journal-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Why does this platform treat process score, not P&L, as the primary metric to review over time?",
      choices: [
        { id: "a", label: "P&L is impossible to calculate accurately", correct: false },
        {
          id: "b",
          label: "Process score reflects decisions that are repeatable; P&L includes variance and luck",
          correct: true,
        },
        { id: "c", label: "Process score and P&L always move together, so it doesn't matter which is tracked", correct: false },
      ],
      explanation:
        "A good process can still lose money on a given trade due to normal variance, and a bad process can get lucky and win. Reviewing process score isolates the repeatable, controllable part of trading.",
    },
    {
      id: "reflect-journal",
      type: "reflect",
      title: "Reflect",
      prompt: "Look back at your last few journal entries, if you have any. Is there a mistake tag or emotion that keeps showing up? What's the one adjustment that would address it?",
    },
    {
      id: "bridge-journal-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Close out a trade and save a full journal entry — plan, emotion, mistakes, and process score.",
      scenarioId: "range-fade",
    },
  ],
};
