import type { LessonManifest } from "@/shared/content/lesson-schema";

export const riskRewardLesson: LessonManifest = {
  id: "l7-risk-reward",
  slug: "risk-reward",
  level: 7,
  title: "Risk-Reward Ratio",
  summary:
    "Plan the reward side of a trade before entering, and understand how risk-reward and win rate combine to determine whether a strategy is worth trading.",
  objectives: [
    "Set a take-profit target from real structure, not an arbitrary round number",
    "Calculate risk-reward ratio from entry, stop, and target",
    "Explain why a low win-rate strategy can still be profitable with a high enough reward-to-risk",
  ],
  termIds: ["risk-reward", "position-size"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-rr-intro",
      type: "concept",
      title: "Reward is a plan, not a hope",
      body: "Risk-reward ratio compares the distance to your stop against the distance to your target. A 1:3 setup risks $1 to make $3. Setting the target before entry — at the next real resistance or liquidity pool, not a round number — keeps the plan honest.",
    },
    {
      id: "concept-rr-and-winrate",
      type: "concept",
      title: "Risk-reward and win rate together",
      body: "A strategy with a 40% win rate can still be profitable if winners average 3x losers. A strategy with a 70% win rate can lose money if winners are smaller than losers. Neither number alone tells you if a strategy works — they have to be evaluated together.",
    },
    {
      id: "interactive-rr-target",
      type: "interactive",
      title: "Set a realistic target",
      instructions: "Identify the next structural level that could serve as a take-profit target for this setup.",
      chartScenarioId: "l7-risk-reward-target",
    },
    {
      id: "quiz-rr-check",
      type: "quiz",
      title: "Quick check",
      prompt: "A trade risks $100 to a stop and targets $250 of profit. What is the risk-reward ratio?",
      choices: [
        { id: "a", label: "1:1", correct: false },
        { id: "b", label: "1:2.5", correct: true },
        { id: "c", label: "2.5:1", correct: false },
      ],
      explanation:
        "Risk-reward is reward divided by risk: $250 ÷ $100 = 2.5, expressed as risking 1 to make 2.5 (1:2.5).",
    },
    {
      id: "reflect-rr",
      type: "reflect",
      title: "Reflect",
      prompt: "Do you set a target before entering, or decide where to take profit as the trade unfolds? What would setting it in advance change about your exits?",
    },
    {
      id: "bridge-rr-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice setting a take-profit at a real structural level and holding for at least 2:1.",
      scenarioId: "reward-ratio-lab",
    },
  ],
};
