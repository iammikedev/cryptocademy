import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L2 lesson — the lower-high/lower-low downtrend pattern, contrasted with the prior lesson. */
export const lhLlLesson: LessonManifest = {
  id: "l2-lower-high-lower-low",
  slug: "lh-ll",
  level: 2,
  title: "Lower Highs & Lower Lows",
  summary: "Recognize the LH/LL sequence that defines a downtrend and contrast it with an uptrend.",
  objectives: [
    "Recognize a sequence of lower highs and lower lows as characteristic of a downtrend",
    "Contrast downtrend structure with the uptrend structure from the prior lesson",
    "Practice labeling swing points on a simulated chart",
  ],
  termIds: ["lh", "ll"],
  estimatedMinutes: 6,
  steps: [
    {
      id: "concept-downtrend",
      type: "concept",
      title: "The downtrend pattern",
      body: "A downtrend is a series of lower highs (LH) and lower lows (LL) — each swing high fails below the last, and each swing low breaks beneath the prior low. Sellers are stepping in before price can reclaim the previous high.",
    },
    {
      id: "interactive-identify",
      type: "interactive",
      title: "Spot the downtrend",
      instructions: "Trace the swing highs and lows on the sample chart and confirm each one is stepping downward.",
      chartScenarioId: "lh-ll-downtrend",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "A market printing a lower high followed by a lower low is exhibiting:",
      choices: [
        { id: "a", label: "Uptrend structure", correct: false },
        { id: "b", label: "Downtrend structure", correct: true },
        { id: "c", label: "A break of structure by definition", correct: false },
      ],
      explanation: "Lower highs followed by lower lows is the definition of downtrend structure — falling peaks and falling troughs.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "What's one recent chart where you can now point to a clear LH/LL sequence, in hindsight?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "Practice on a downtrend scenario",
      description: "Step through a simulated downtrend and label each new lower high and lower low.",
      scenarioId: "lh-ll-downtrend",
    },
  ],
};
