import type { LessonManifest } from "@/shared/content/lesson-schema";

export const falseBreakoutsLesson: LessonManifest = {
  id: "l5-false-breakouts",
  slug: "false-breakouts",
  level: 5,
  title: "False Breakouts",
  summary: "Recognize the volume and follow-through signatures of a false breakout before it traps you.",
  objectives: [
    "Identify a false breakout by lack of volume and follow-through",
    "Distinguish a false breakout from a stop hunt vs. a genuine trend failure",
    "Wait for confirmation candles before committing risk",
  ],
  termIds: ["false-breakout", "volume", "confirmation-candle"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-false-breakout-intro",
      type: "concept",
      title: "What is a false breakout?",
      body: "A false breakout pushes price beyond a range boundary or structural level, then fails to hold — snapping back inside within a candle or two, often on unimpressive volume.",
    },
    {
      id: "concept-false-breakout-signature",
      type: "concept",
      title: "The tell-tale signature",
      body: "Watch for a breakout candle with volume no higher than average, followed immediately by a close back inside the prior range. That combination is the clearest false-breakout signature.",
    },
    {
      id: "interactive-false-breakout-spot",
      type: "interactive",
      title: "Spot the false breakout",
      instructions: "Scrub the chart and mark the breakout that failed to hold beyond the range.",
      chartScenarioId: "false-breakout-basic",
    },
    {
      id: "quiz-false-breakout-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Which combination most strongly suggests a false breakout?",
      choices: [
        { id: "a", label: "High volume and a strong close beyond the level", correct: false },
        { id: "b", label: "Average or low volume and a quick close back inside the range", correct: true },
        { id: "c", label: "A gap beyond the level at the session open", correct: false },
      ],
      explanation: "Weak volume combined with an immediate close back inside the range is the classic false-breakout signature.",
    },
    {
      id: "reflect-false-breakout",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you entered on a breakout that immediately failed? What confirmation could you have waited for?",
    },
    {
      id: "bridge-false-breakout-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice waiting for confirmation instead of entering on the first breakout candle.",
      scenarioId: "range-fade",
    },
  ],
};
