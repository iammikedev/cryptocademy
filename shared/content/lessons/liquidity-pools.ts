import type { LessonManifest } from "@/shared/content/lesson-schema";

export const liquidityPoolsLesson: LessonManifest = {
  id: "l4-liquidity-pools",
  slug: "liquidity-pools",
  level: 4,
  title: "Liquidity Pools",
  summary:
    "Understand where resting orders cluster — above swing highs and below swing lows — and why price is drawn to those levels.",
  objectives: [
    "Define a liquidity pool in terms of resting stop and limit orders",
    "Identify obvious liquidity pools on a chart from swing highs and lows",
    "Understand why price often runs to liquidity before reversing",
  ],
  termIds: ["liquidity-pool", "swing-high", "swing-low", "resting-orders"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-liquidity-intro",
      type: "concept",
      title: "What is a liquidity pool?",
      body: "A liquidity pool is a price area where a large number of resting orders — stop losses from breakout traders, take-profits, and limit entries — cluster. These pools commonly sit just beyond obvious swing highs and lows.",
    },
    {
      id: "concept-liquidity-draw",
      type: "concept",
      title: "Why price is drawn to liquidity",
      body: "Large participants often need liquidity to fill sizeable orders. Running price into a pool of resting stops provides exactly that — which is why obvious levels get 'swept' before the real move develops.",
    },
    {
      id: "interactive-liquidity-spot",
      type: "interactive",
      title: "Spot the liquidity pool",
      instructions: "Scrub the chart and mark the swing high most likely to hold a resting liquidity pool.",
      chartScenarioId: "liquidity-pool-basic",
    },
    {
      id: "quiz-liquidity-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Where do liquidity pools most commonly form?",
      choices: [
        { id: "a", label: "Exactly at the session open price", correct: false },
        { id: "b", label: "Just beyond obvious swing highs and lows", correct: true },
        { id: "c", label: "Only at round psychological numbers", correct: false },
      ],
      explanation:
        "Liquidity pools form where breakout stops and take-profits cluster — typically just beyond visible swing highs and lows.",
    },
    {
      id: "reflect-liquidity",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you placed a stop at an obvious swing point? Where might a less predictable placement have been?",
    },
    {
      id: "bridge-liquidity-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice identifying liquidity pools before they get swept.",
      scenarioId: "stop-hunt-drill",
    },
  ],
};
