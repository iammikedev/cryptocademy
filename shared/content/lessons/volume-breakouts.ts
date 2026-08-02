import type { LessonManifest } from "@/shared/content/lesson-schema";

export const volumeBreakoutsLesson: LessonManifest = {
  id: "l5-volume-breakouts",
  slug: "volume-breakouts",
  level: 5,
  title: "Volume-Backed Breakouts",
  summary: "Learn why breakouts with strong volume are far more likely to hold than breakouts on light volume.",
  objectives: [
    "Explain the relationship between volume and breakout conviction",
    "Compare a high-volume breakout to a low-volume breakout on the same chart",
    "Avoid trading breakouts that lack participation",
  ],
  termIds: ["volume", "breakout", "participation"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-volume-breakout-intro",
      type: "concept",
      title: "Volume confirms conviction",
      body: "A breakout accompanied by a surge in volume signals genuine participation — more traders are willing to commit capital at the new price. Breakouts on shrinking or average volume are more likely to fail.",
    },
    {
      id: "concept-volume-context",
      type: "concept",
      title: "Compare volume to its recent average",
      body: "Absolute volume numbers mean little on their own — compare the breakout candle's volume to the recent average. A spike well above average is the meaningful signal.",
    },
    {
      id: "interactive-volume-breakout-spot",
      type: "interactive",
      title: "Spot the volume-backed breakout",
      instructions: "Scrub the chart and mark the breakout candle with the clearest volume expansion.",
      chartScenarioId: "volume-breakout-basic",
    },
    {
      id: "quiz-volume-breakout-check",
      type: "quiz",
      title: "Quick check",
      prompt: "What makes a breakout more likely to hold?",
      choices: [
        { id: "a", label: "It happens on a round number", correct: false },
        { id: "b", label: "Volume expands well above its recent average on the break", correct: true },
        { id: "c", label: "The breakout candle has a long wick", correct: false },
      ],
      explanation: "Volume expansion above the recent average signals real participation behind the move, increasing the odds it holds.",
    },
    {
      id: "reflect-volume-breakout",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you traded a breakout without checking volume? How might checking it have changed your decision?",
    },
    {
      id: "bridge-volume-breakout-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice filtering breakout entries by volume confirmation.",
      scenarioId: "trend-continuation",
    },
  ],
};
