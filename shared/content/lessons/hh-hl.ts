import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L2 lesson — swing points and the higher-high/higher-low uptrend pattern. */
export const hhHlLesson: LessonManifest = {
  id: "l2-higher-high-higher-low",
  slug: "hh-hl",
  level: 2,
  title: "Higher Highs & Higher Lows",
  summary: "Identify swing highs and lows, and recognize the HH/HL sequence that defines an uptrend.",
  objectives: [
    "Identify swing highs and swing lows on a candlestick chart",
    "Recognize a sequence of higher highs and higher lows as characteristic of an uptrend",
    "Distinguish external structure from internal structure within a leg",
  ],
  termIds: ["hh", "hl"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-swings",
      type: "concept",
      title: "Swing highs and lows",
      body: "A swing high is a peak where price is higher than the bars on either side. A swing low is a trough lower than its neighbors. These points define the local structure of a chart and are the building blocks for every structure concept in this level.",
    },
    {
      id: "concept-uptrend",
      type: "concept",
      title: "The uptrend pattern",
      body: "An uptrend is a series of higher highs (HH) and higher lows (HL) — each new swing high exceeds the last, and each new swing low holds above the prior low. Buyers are stepping in before price returns to the previous low.",
    },
    {
      id: "interactive-identify",
      type: "interactive",
      title: "Spot the swing points",
      instructions: "Scan the sample chart and mentally mark each swing high and swing low, then check whether they're stepping upward.",
      chartScenarioId: "hh-hl-uptrend",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Which sequence describes a healthy uptrend in market-structure terms?",
      choices: [
        { id: "a", label: "Higher highs and higher lows", correct: true },
        { id: "b", label: "Lower highs and lower lows", correct: false },
        { id: "c", label: "Swing points that stay flat", correct: false },
      ],
      explanation: "An uptrend is defined by a series of higher highs and higher lows — rising peaks and rising troughs.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "What timeframe do you usually look at first when judging whether a market is trending up?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "Label swings in the simulator",
      description: "Step through a simulated uptrend and practice identifying each new higher high and higher low.",
      scenarioId: "hh-hl-uptrend",
    },
  ],
};
