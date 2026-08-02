import type { LessonManifest } from "@/shared/content/lesson-schema";

export const stopHuntsLesson: LessonManifest = {
  id: "l4-stop-hunts",
  slug: "stop-hunts",
  level: 4,
  title: "Stop Hunts",
  summary:
    "Learn how stop hunts sweep obvious liquidity before reversing, and how to avoid placing stops exactly where everyone else does.",
  objectives: [
    "Define a stop hunt and how it differs from a genuine breakout",
    "Recognize a wick-and-reverse pattern at a swept level",
    "Apply less predictable stop placement to avoid getting hunted",
  ],
  termIds: ["stop-hunt", "liquidity-sweep", "wick-rejection"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-stop-hunt-intro",
      type: "concept",
      title: "What is a stop hunt?",
      body: "A stop hunt is a sharp move that pushes price just beyond an obvious level — triggering resting stop orders — before reversing hard in the opposite direction. It's a byproduct of liquidity-seeking, not necessarily malicious intent.",
    },
    {
      id: "concept-stop-hunt-vs-breakout",
      type: "concept",
      title: "Stop hunt vs. genuine breakout",
      body: "A genuine breakout closes and holds beyond the level with follow-through. A stop hunt wicks beyond the level and snaps back quickly, often on the very next candle, with the level acting as resistance/support again.",
    },
    {
      id: "interactive-stop-hunt-spot",
      type: "interactive",
      title: "Spot the stop hunt",
      instructions: "Scrub the chart and mark the wick that swept liquidity before reversing.",
      chartScenarioId: "stop-hunt-basic",
    },
    {
      id: "quiz-stop-hunt-check",
      type: "quiz",
      title: "Quick check",
      prompt: "What most reliably distinguishes a stop hunt from a real breakout?",
      choices: [
        { id: "a", label: "The move happens on high volume", correct: false },
        { id: "b", label: "Price wicks beyond the level and quickly reverses without holding", correct: true },
        { id: "c", label: "The move happens during a specific session", correct: false },
      ],
      explanation:
        "The key tell is the lack of follow-through — a stop hunt sweeps the level and snaps back, while a genuine breakout holds beyond it.",
    },
    {
      id: "reflect-stop-hunt",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you been stopped out right before price reversed in your original direction? Where was your stop placed relative to the obvious level?",
    },
    {
      id: "bridge-stop-hunt-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice recognizing the stop-hunt trap before it triggers you.",
      scenarioId: "stop-hunt-drill",
    },
  ],
};
