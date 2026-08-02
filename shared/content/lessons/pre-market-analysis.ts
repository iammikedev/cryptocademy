import type { LessonManifest } from "@/shared/content/lesson-schema";

export const preMarketAnalysisLesson: LessonManifest = {
  id: "l9-pre-market-analysis",
  slug: "pre-market-analysis",
  level: 9,
  title: "Pre-Market Analysis",
  summary:
    "Build a short, repeatable routine for reading the chart before the session starts, so decisions during the session are recognition, not improvisation.",
  objectives: [
    "Identify the handful of levels and conditions worth marking before a session",
    "Separate a bias (what's likely) from a plan (what to actually do about it)",
    "Practice writing a pre-market note in a few sentences, not a wall of text",
  ],
  termIds: ["bos", "liquidity"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-premarket-intro",
      type: "concept",
      title: "Why prepare before price moves",
      body: "Pre-market analysis means marking the key levels, the prevailing trend, and any liquidity pools before the session opens — while there's no live position and no pressure. Decisions made under pressure during the session are far more reliable when they're just confirming a plan made calmly beforehand.",
    },
    {
      id: "concept-premarket-checklist",
      type: "concept",
      title: "What actually belongs in the routine",
      body: "A tight pre-market routine: mark the prior session's high/low, note the prevailing trend direction, identify one or two liquidity pools or ranges nearby, and write one sentence for what would confirm or invalidate today's bias. Anything longer usually isn't getting read once the session starts.",
    },
    {
      id: "interactive-premarket-mark",
      type: "interactive",
      title: "Mark today's key levels",
      instructions: "Identify the levels worth marking before this session opens — the ones price is likely to react to.",
      chartScenarioId: "l9-pre-market-analysis-mark",
    },
    {
      id: "quiz-premarket-check",
      type: "quiz",
      title: "Quick check",
      prompt: "What's the difference between a 'bias' and a 'plan' in pre-market analysis?",
      choices: [
        { id: "a", label: "They mean the same thing", correct: false },
        {
          id: "b",
          label: "A bias is what's likely to happen; a plan is the specific entry, stop, and invalidation for it",
          correct: true,
        },
        { id: "c", label: "A plan is only needed if the bias turns out to be wrong", correct: false },
      ],
      explanation:
        "A bias without a plan is just an opinion. The plan is what turns 'I think price goes up' into an actionable, risk-defined trade.",
    },
    {
      id: "reflect-premarket",
      type: "reflect",
      title: "Reflect",
      prompt: "Do you currently look at the chart before the session starts, or only once you're already trading? What would five minutes of pre-market prep have changed about your last session?",
    },
    {
      id: "bridge-premarket-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Review the chart before opening any position and write a one-line bias before you touch the order ticket.",
      scenarioId: "trend-continuation",
    },
  ],
};
