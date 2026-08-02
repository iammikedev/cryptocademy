import type { LessonManifest } from "@/shared/content/lesson-schema";

export const volumeConfirmationLesson: LessonManifest = {
  id: "l5-volume-confirmation",
  slug: "volume-confirmation",
  level: 5,
  title: "Volume Confirmation",
  summary: "Use volume as a confirming — not standalone — signal alongside structure and trend context.",
  objectives: [
    "Combine volume with structure to confirm (not generate) trade ideas",
    "Recognize declining volume as a warning sign during a trend",
    "Avoid over-relying on volume alone to justify a trade",
  ],
  termIds: ["volume", "confirmation", "trend"],
  estimatedMinutes: 6,
  steps: [
    {
      id: "concept-volume-confirmation-intro",
      type: "concept",
      title: "Volume confirms, it doesn't generate",
      body: "Volume works best as a confirming layer on top of a structural idea — a BOS, a continuation setup, a breakout — rather than a standalone entry trigger. Volume alone rarely tells you direction.",
    },
    {
      id: "concept-volume-declining-trend",
      type: "concept",
      title: "Declining volume in a trend",
      body: "A trend that continues on steadily declining volume is more fragile than one where each leg is accompanied by fresh participation. Declining volume is a subtle exhaustion clue.",
    },
    {
      id: "interactive-volume-confirmation-spot",
      type: "interactive",
      title: "Spot the confirming volume",
      instructions: "Scrub the chart and mark the candle where volume confirms the structural break.",
      chartScenarioId: "volume-confirmation-basic",
    },
    {
      id: "quiz-volume-confirmation-check",
      type: "quiz",
      title: "Quick check",
      prompt: "How should volume best be used in a trading decision?",
      choices: [
        { id: "a", label: "As the sole trigger for every entry", correct: false },
        { id: "b", label: "As a confirming layer alongside structure and trend context", correct: true },
        { id: "c", label: "Ignored entirely in favor of price action", correct: false },
      ],
      explanation: "Volume is most useful as supporting confirmation for a structural or trend-based idea, not as a standalone signal.",
    },
    {
      id: "reflect-volume-confirmation",
      type: "reflect",
      title: "Reflect",
      prompt: "Do you check volume before entering a trade? How could you incorporate it as a confirming filter rather than a trigger?",
    },
    {
      id: "bridge-volume-confirmation-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice using volume as a confirming filter for continuation entries.",
      scenarioId: "trend-continuation",
    },
  ],
};
