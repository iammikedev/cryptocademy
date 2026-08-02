import type { LessonManifest } from "@/shared/content/lesson-schema";

export const positionSizingDeepLesson: LessonManifest = {
  id: "l7-position-sizing-deep",
  slug: "position-sizing-deep",
  level: 7,
  title: "Position Sizing, Deep Dive",
  summary:
    "Go beyond the position-size calculator formula to understand why sizing — not entry timing — is the lever that actually controls account risk.",
  objectives: [
    "Derive position size from risk amount and stop distance, not from a feeling about conviction",
    "Explain why leverage changes exposure but not the size of a well-planned risk",
    "Recalculate size correctly when a stop needs to move before entry",
  ],
  termIds: ["position-size", "risk-reward", "leverage"],
  estimatedMinutes: 9,
  steps: [
    {
      id: "concept-sizing-lever",
      type: "concept",
      title: "Sizing is the real risk lever",
      body: "Two trades with the same entry and stop can risk wildly different amounts of an account depending on size alone. Most account-blowing mistakes trace back to sizing too large for a given stop distance, not to a bad entry.",
    },
    {
      id: "concept-sizing-formula",
      type: "concept",
      title: "The formula, and why each part matters",
      body: "Size = (Account × Risk%) ÷ Stop distance. The numerator is a decision you make once per trade; the denominator is set by the chart. If the stop needs to widen to respect real structure, size must shrink to compensate — the dollar risk stays fixed, not the position size.",
    },
    {
      id: "interactive-sizing-drill",
      type: "interactive",
      title: "Resize for a wider stop",
      instructions: "Watch how the position size shrinks as the required stop distance grows for a fixed risk amount.",
      chartScenarioId: "l7-position-sizing-deep-drill",
    },
    {
      id: "quiz-sizing-check",
      type: "quiz",
      title: "Quick check",
      prompt: "If your stop distance doubles but your risk % stays the same, your position size should:",
      choices: [
        { id: "a", label: "Stay exactly the same", correct: false },
        { id: "b", label: "Roughly halve", correct: true },
        { id: "c", label: "Roughly double", correct: false },
      ],
      explanation:
        "Size and stop distance move inversely for a fixed dollar risk — a wider stop means a smaller position covers the same amount of risk.",
    },
    {
      id: "reflect-sizing",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you ever kept the same position size after moving your stop wider? What did that do to your actual risk versus your planned risk?",
    },
    {
      id: "bridge-sizing-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice sizing precisely under a strict risk cap where sloppy math is punished immediately.",
      scenarioId: "tight-risk-drill",
    },
  ],
};
