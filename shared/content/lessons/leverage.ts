import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L1 lesson — leverage mechanics and its effect on margin and risk. */
export const leverageLesson: LessonManifest = {
  id: "l1-leverage",
  slug: "leverage",
  level: 1,
  title: "Leverage",
  summary: "Learn how leverage changes margin requirements and why it magnifies gains and losses equally.",
  objectives: [
    "Define leverage and how it changes the margin required to open a position",
    "Calculate how leverage affects position size for a fixed margin amount",
    "Understand that leverage magnifies both gains and losses by the same factor",
  ],
  termIds: ["leverage", "liquidation"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-definition",
      type: "concept",
      title: "What leverage does",
      body: "Leverage lets you open a position larger than your margin alone would allow. 10x leverage on $1,000 of margin controls a $10,000 position. The exchange is effectively lending you the rest, backed by your margin.",
    },
    {
      id: "concept-symmetry",
      type: "concept",
      title: "It magnifies both directions equally",
      body: "Leverage does not change your edge or win rate — it only scales the outcome. A 1% move against a 10x leveraged position is a 10% loss of margin, and a 1% move in your favor is a 10% gain. Higher leverage means smaller price moves can erode your margin entirely.",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "With $1,000 margin and 20x leverage, how large is the resulting position size?",
      choices: [
        { id: "a", label: "$1,000", correct: false },
        { id: "b", label: "$20,000", correct: true },
        { id: "c", label: "$20", correct: false },
      ],
      explanation: "Position size is margin × leverage: $1,000 × 20 = $20,000 of notional exposure.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "If higher leverage doesn't improve your odds of winning, why might a trader still choose to use it?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "Try adjusting leverage in the simulator",
      description: "See how changing leverage changes margin usage and liquidation distance on a simulated position.",
      scenarioId: "leverage-basics",
    },
  ],
};
