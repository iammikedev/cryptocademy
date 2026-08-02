import type { LessonManifest } from "@/shared/content/lesson-schema";

export const trendExhaustionLesson: LessonManifest = {
  id: "l3-trend-exhaustion",
  slug: "trend-exhaustion",
  level: 3,
  title: "Trend Exhaustion Signals",
  summary:
    "Recognize the warning signs that a trend is running out of momentum before structure actually breaks.",
  objectives: [
    "Identify shrinking momentum and overlapping candles late in a trend",
    "Recognize divergence between price and momentum as an early exhaustion clue",
    "Avoid adding risk into a trend showing exhaustion signs",
  ],
  termIds: ["trend-exhaustion", "momentum-divergence", "change-of-character"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-exhaustion-intro",
      type: "concept",
      title: "What exhaustion looks like",
      body: "Exhaustion often shows up as shrinking candle ranges, overlapping price action, and increasingly shallow new highs (or lows) — momentum fading well before structure formally breaks.",
    },
    {
      id: "concept-exhaustion-divergence",
      type: "concept",
      title: "Divergence as an early clue",
      body: "When price prints a new high but momentum (e.g. a rate-of-change or oscillator reading) makes a lower high, that divergence is an early warning that buyers are losing control — even though price structure hasn't broken yet.",
    },
    {
      id: "interactive-exhaustion-spot",
      type: "interactive",
      title: "Spot the exhaustion",
      instructions: "Scrub the chart and mark where momentum first starts to fade relative to price.",
      chartScenarioId: "trend-exhaustion-basic",
    },
    {
      id: "quiz-exhaustion-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Which of these is the earliest sign of trend exhaustion?",
      choices: [
        { id: "a", label: "A confirmed change of character against the trend", correct: false },
        { id: "b", label: "Shrinking momentum and shallower highs while price structure still holds", correct: true },
        { id: "c", label: "A full break of the most recent swing low", correct: false },
      ],
      explanation:
        "Exhaustion signals — shrinking momentum, shallow highs — typically appear before structure formally breaks, giving an early warning to tighten risk.",
    },
    {
      id: "reflect-exhaustion",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you held a position through visible exhaustion signs hoping the trend would continue? What was the outcome?",
    },
    {
      id: "bridge-exhaustion-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice tightening risk when a trend starts showing exhaustion signs.",
      scenarioId: "trend-continuation",
    },
  ],
};
