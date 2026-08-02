import type { LessonManifest } from "@/shared/content/lesson-schema";

export const equalHighsLowsLesson: LessonManifest = {
  id: "l4-equal-highs-lows",
  slug: "equal-highs-lows",
  level: 4,
  title: "Equal Highs and Equal Lows",
  summary:
    "Equal highs and equal lows mark obvious double-tested liquidity — learn why they're prime targets for a sweep.",
  objectives: [
    "Identify equal highs and equal lows on a chart",
    "Explain why repeated tests of a level build up resting liquidity",
    "Anticipate a sweep of equal highs/lows before a directional move",
  ],
  termIds: ["equal-highs", "equal-lows", "liquidity-pool"],
  estimatedMinutes: 6,
  steps: [
    {
      id: "concept-equal-levels-intro",
      type: "concept",
      title: "What are equal highs/lows?",
      body: "Equal highs (or lows) form when price tests roughly the same level two or more times without breaking it. Each test adds more resting stop orders just beyond the level, building a larger liquidity pool.",
    },
    {
      id: "concept-equal-levels-target",
      type: "concept",
      title: "Why they're a target",
      body: "The more times a level is tested without breaking, the more obvious — and more liquid — it becomes. That makes equal highs/lows a common draw for a liquidity sweep before the real directional move.",
    },
    {
      id: "interactive-equal-levels-spot",
      type: "interactive",
      title: "Spot the equal highs",
      instructions: "Scrub the chart and mark the two swing highs that are approximately equal.",
      chartScenarioId: "equal-highs-basic",
    },
    {
      id: "quiz-equal-levels-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Why do equal highs/lows tend to attract a liquidity sweep?",
      choices: [
        { id: "a", label: "They are always round numbers", correct: false },
        { id: "b", label: "Repeated tests build up a larger pool of resting stop orders", correct: true },
        { id: "c", label: "They only occur during low-volume sessions", correct: false },
      ],
      explanation:
        "Every retest of a level without a break adds more resting orders nearby, making equal highs/lows an attractive liquidity target.",
    },
    {
      id: "reflect-equal-levels",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you traded a breakout of equal highs/lows that immediately failed? What would a wait-for-sweep approach have looked like?",
    },
    {
      id: "bridge-equal-levels-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice anticipating a sweep of equal highs or lows before the real move.",
      scenarioId: "range-fade",
    },
  ],
};
