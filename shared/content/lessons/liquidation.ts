import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L1 lesson — liquidation mechanics as a consequence of leverage and margin erosion. */
export const liquidationLesson: LessonManifest = {
  id: "l1-liquidation",
  slug: "liquidation",
  level: 1,
  title: "Liquidation",
  summary: "Understand how liquidation happens and why leverage and stop distance both drive liquidation risk.",
  objectives: [
    "Define liquidation and margin call in leveraged trading",
    "Explain how leverage and stop distance both affect liquidation risk",
    "Identify why adding or removing margin changes a position's liquidation price",
  ],
  termIds: ["liquidation", "leverage"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-definition",
      type: "concept",
      title: "When a position gets liquidated",
      body: "Liquidation is a forced close of a leveraged position when losses erode the margin backing it below the exchange's maintenance requirement. The trader loses the margin allocated to that position — it is not a normal exit.",
    },
    {
      id: "concept-drivers",
      type: "concept",
      title: "Leverage sets the distance",
      body: "Higher leverage means a smaller adverse price move is needed to reach the liquidation price, because there is less margin cushioning the position. Crowded leverage across many traders at similar levels can also cause cascading liquidations as price moves through those zones.",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "All else equal, how does increasing leverage affect the distance to a position's liquidation price?",
      choices: [
        { id: "a", label: "It increases the distance, making liquidation less likely", correct: false },
        { id: "b", label: "It decreases the distance, making liquidation more likely on a smaller move", correct: true },
        { id: "c", label: "Leverage has no effect on liquidation distance", correct: false },
      ],
      explanation:
        "More leverage means less margin cushions the position, so the price only needs to move a smaller amount against you before liquidation is triggered.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "How might knowing where clusters of liquidations sit change how you read a chart's recent price swings?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "See liquidation zones in the simulator",
      description: "Explore how leverage choice shifts a position's simulated liquidation price on a live-feeling chart.",
      scenarioId: "liquidation-zones",
    },
  ],
};
