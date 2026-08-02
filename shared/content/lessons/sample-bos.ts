import type { LessonManifest } from "@/shared/content/lesson-schema";

/**
 * Sample Level 2 lesson — introduces break of structure (BOS) as the first
 * market-structure concept. Content is illustrative scaffolding for Phase 0.
 */
export const sampleBosLesson: LessonManifest = {
  id: "l2-break-of-structure",
  slug: "break-of-structure",
  level: 2,
  title: "Break of Structure (BOS)",
  summary:
    "Learn how a break of structure confirms trend continuation and why traders use it as a directional bias signal.",
  objectives: [
    "Define a break of structure (BOS) in terms of swing highs and lows",
    "Distinguish BOS from a change of character (CHoCH)",
    "Identify a BOS on a sample candlestick chart",
  ],
  termIds: ["hh", "hl", "bos", "choch"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-intro",
      type: "concept",
      title: "What is a break of structure?",
      body: "A break of structure occurs when price closes beyond the most recent significant swing high (in an uptrend) or swing low (in a downtrend), confirming that the prevailing trend is likely to continue.",
    },
    {
      id: "concept-choch",
      type: "concept",
      title: "BOS vs. change of character",
      body: "A change of character (CHoCH) is the opposite signal: a break in the direction against the prevailing trend, often the first clue that structure is shifting.",
    },
    {
      id: "interactive-identify",
      type: "interactive",
      title: "Spot the BOS",
      instructions: "Scrub through the sample chart and mark the candle where price breaks the last swing high.",
      chartScenarioId: "bos-uptrend-basic",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "In an uptrend, a break of structure is confirmed when price closes:",
      choices: [
        { id: "a", label: "Below the most recent swing low", correct: false },
        { id: "b", label: "Above the most recent swing high", correct: true },
        { id: "c", label: "At the session open price", correct: false },
      ],
      explanation:
        "BOS in an uptrend requires a close above the prior swing high — a wick alone is not sufficient confirmation.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "Where in your own trading could waiting for BOS confirmation have changed a recent decision?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Apply BOS identification on a live-feeling replay scenario before moving to Level 3.",
      scenarioId: "bos-uptrend-basic",
    },
  ],
};
