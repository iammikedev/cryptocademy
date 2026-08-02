import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L2 lesson — ranging/consolidation structure as the absence of HH/HL or LH/LL progression. */
export const rangeLesson: LessonManifest = {
  id: "l2-range",
  slug: "range",
  level: 2,
  title: "Range & Consolidation",
  summary: "Define a range as overlapping swings without trend progression, bounded by support and resistance.",
  objectives: [
    "Define a range/consolidation as overlapping swings without HH/HL or LH/LL progression",
    "Identify the support and resistance bounds of a range on a chart",
    "Recognize repeated failed breaks as a hallmark of ranging conditions",
  ],
  termIds: ["liquidity"],
  estimatedMinutes: 6,
  steps: [
    {
      id: "concept-definition",
      type: "concept",
      title: "When structure stalls",
      body: "A range occurs when price oscillates between a defined high (resistance) and low (support) without a clear HH/HL or LH/LL progression. Swing points overlap instead of stepping consistently in one direction.",
    },
    {
      id: "concept-failed-breaks",
      type: "concept",
      title: "Failed breaks and edges",
      body: "Ranges are often characterized by repeated attempts to break the top or bottom that fail and snap back inside. Both edges of a range tend to accumulate resting orders, which is one reason price often revisits them.",
    },
    {
      id: "interactive-identify",
      type: "interactive",
      title: "Find the range",
      instructions: "Look for a stretch on the sample chart where swing highs and lows overlap rather than progress in one direction.",
      chartScenarioId: "range-basic",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Which observation best supports labeling a stretch of price action as a range?",
      choices: [
        { id: "a", label: "Each new swing high and low is progressively higher", correct: false },
        { id: "b", label: "Swing highs and lows overlap without clear directional progression", correct: true },
        { id: "c", label: "Price closed above the prior swing high", correct: false },
      ],
      explanation:
        "A range is defined by overlapping swing points that don't progress into a clear HH/HL or LH/LL sequence.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "How might your approach change when you recognize a market is ranging rather than trending?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "Trade through a range",
      description: "Practice recognizing range boundaries and failed breaks in a simulated scenario.",
      scenarioId: "range-basic",
    },
  ],
};
