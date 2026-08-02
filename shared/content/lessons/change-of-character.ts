import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L2 lesson (optional) — change of character as an early, counter-trend structure shift. */
export const changeOfCharacterLesson: LessonManifest = {
  id: "l2-change-of-character",
  slug: "change-of-character",
  level: 2,
  title: "Change of Character (CHoCH)",
  summary: "Learn how a change of character warns of a potential trend shift, and how it differs from a BOS.",
  objectives: [
    "Define change of character (CHoCH) as an early counter-trend structure break",
    "Differentiate CHoCH from BOS in direction and implication",
    "Recognize CHoCH as a reversal warning, not confirmation alone",
  ],
  termIds: ["bos", "choch"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-definition",
      type: "concept",
      title: "An early warning, not a confirmation",
      body: "A change of character is an early structure break against the prevailing trend — the first sign that the pattern of higher highs/lows (or lower highs/lows) may be ending. In an uptrend, CHoCH is a close below a recent higher low.",
    },
    {
      id: "concept-vs-bos",
      type: "concept",
      title: "CHoCH vs. BOS",
      body: "BOS confirms continuation in the direction of the prevailing trend and is considered the stronger signal. CHoCH breaks against the prevailing trend and is considered a weaker, earlier signal — a caution flag that structure may be shifting, not a guarantee of reversal.",
    },
    {
      id: "interactive-identify",
      type: "interactive",
      title: "Spot the CHoCH",
      instructions: "Find the point on the sample chart where an uptrend's higher low is broken — that is the change of character.",
      chartScenarioId: "choch-reversal-basic",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "In an uptrend, a change of character is confirmed when price closes:",
      choices: [
        { id: "a", label: "Above the most recent swing high", correct: false },
        { id: "b", label: "Below a recent higher low", correct: true },
        { id: "c", label: "At the exact midpoint of the range", correct: false },
      ],
      explanation:
        "CHoCH in an uptrend is a close below a recent higher low — the first counter-trend break that suggests weakening structure.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "Why is CHoCH taught as a caution flag rather than an automatic signal to reverse a position?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "Practice spotting CHoCH",
      description: "Work through a simulated reversal scenario and identify the change of character before the shift.",
      scenarioId: "choch-reversal-basic",
    },
  ],
};
