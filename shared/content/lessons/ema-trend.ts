import type { LessonManifest } from "@/shared/content/lesson-schema";

export const emaTrendLesson: LessonManifest = {
  id: "l3-ema-trend",
  slug: "ema-trend",
  level: 3,
  title: "EMA and Trend Direction",
  summary:
    "Use the exponential moving average (EMA) to read trend direction and slope instead of guessing from candle color.",
  objectives: [
    "Explain why EMAs weight recent price more heavily than simple moving averages",
    "Read trend direction and strength from EMA slope and price interaction",
    "Avoid treating a single moving-average cross as a standalone signal",
  ],
  termIds: ["ema", "moving-average", "trend"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-ema-basics",
      type: "concept",
      title: "What makes an EMA different",
      body: "An exponential moving average weights recent candles more heavily than older ones, so it reacts faster to new price action than a simple moving average. A rising EMA with price holding above it suggests an intact uptrend; a flattening EMA suggests momentum is fading.",
    },
    {
      id: "concept-ema-slope",
      type: "concept",
      title: "Slope matters more than the cross",
      body: "A single price/EMA cross is noisy in choppy markets. The slope of the EMA — and whether pullbacks respect it — tells you more about trend health than any one crossover event.",
    },
    {
      id: "interactive-ema-read",
      type: "interactive",
      title: "Read the EMA slope",
      instructions: "Scrub through the sample chart and mark where the EMA slope shifts from flat to rising.",
      chartScenarioId: "ema-trend-basic",
    },
    {
      id: "quiz-ema-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Which is the strongest sign of a healthy uptrend using an EMA?",
      choices: [
        { id: "a", label: "Price crosses above the EMA once", correct: false },
        { id: "b", label: "The EMA has a rising slope and pullbacks hold above it", correct: true },
        { id: "c", label: "The EMA is flat while price spikes above it", correct: false },
      ],
      explanation:
        "A rising EMA that price consistently respects on pullbacks is a much stronger continuation signal than a single crossover.",
    },
    {
      id: "reflect-ema",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you ever entered on a moving-average cross alone? What did the broader slope look like in hindsight?",
    },
    {
      id: "bridge-ema-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice reading EMA slope on a live-feeling trend scenario before moving on.",
      scenarioId: "trend-continuation",
    },
  ],
};
