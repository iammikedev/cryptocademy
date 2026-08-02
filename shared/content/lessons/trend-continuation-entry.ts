import type { LessonManifest } from "@/shared/content/lesson-schema";

export const trendContinuationEntryLesson: LessonManifest = {
  id: "l6-trend-continuation-entry",
  slug: "trend-continuation-entry",
  level: 6,
  title: "Trend Continuation Entry",
  summary:
    "Turn the trend-continuation concept from Level 3 into a repeatable entry: where to click buy, where the stop goes, and how to size it.",
  objectives: [
    "Define a precise entry trigger on a continuation pullback, not just the general idea",
    "Place the invalidation at the level that actually disproves the trade",
    "Size the position from the stop distance instead of a gut-feel lot size",
  ],
  termIds: ["trend-continuation", "position-size"],
  estimatedMinutes: 9,
  steps: [
    {
      id: "concept-entry-vs-idea",
      type: "concept",
      title: "An idea isn't an entry",
      body: "Knowing 'the trend is up and this looks like a pullback' is an idea. An entry is a specific trigger — for example, a close back above the pullback's high, or a bounce off a rising moving average — plus a stop level and a size. Professional entries remove the guesswork from 'when do I actually click buy?'",
    },
    {
      id: "concept-entry-trigger",
      type: "concept",
      title: "Choosing a trigger",
      body: "A common continuation trigger: wait for the pullback to stall, then enter on the first candle that closes back in the trend's direction. This confirms buyers (or sellers) have stepped back in, rather than guessing the exact bottom of the pullback.",
    },
    {
      id: "interactive-entry-mark",
      type: "interactive",
      title: "Mark the trigger candle",
      instructions: "Scrub through the chart and identify the candle where a continuation entry trigger confirms.",
      chartScenarioId: "l6-trend-continuation-entry-trigger",
    },
    {
      id: "quiz-entry-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Why wait for a trigger candle instead of entering at the first sign of a pullback stalling?",
      choices: [
        { id: "a", label: "It guarantees the trade will be profitable", correct: false },
        { id: "b", label: "It confirms direction has resumed instead of guessing the exact low", correct: true },
        { id: "c", label: "It removes the need for a stop-loss", correct: false },
      ],
      explanation:
        "A trigger candle is confirmation, not a guarantee. It reduces the odds of catching a falling knife by waiting for the market to show its hand.",
    },
    {
      id: "reflect-entry",
      type: "reflect",
      title: "Reflect",
      prompt: "Recall a trade where you entered before any trigger confirmed. What did you see that made you jump early, and what would a defined trigger have required instead?",
    },
    {
      id: "bridge-entry-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Wait for the trigger candle before entering — resist clicking on the first green candle.",
      scenarioId: "trend-continuation",
    },
  ],
};
