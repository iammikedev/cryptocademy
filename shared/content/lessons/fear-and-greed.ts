import type { LessonManifest } from "@/shared/content/lesson-schema";

export const fearAndGreedLesson: LessonManifest = {
  id: "l8-fear-and-greed",
  slug: "fear-and-greed",
  level: 8,
  title: "Fear and Greed",
  summary:
    "Recognize how fear and greed distort otherwise-sound plans — cutting winners short, holding losers too long, oversizing when confident.",
  objectives: [
    "Identify the physical and behavioral signs of fear and greed while trading",
    "Explain how each emotion tends to distort exits differently",
    "Practice naming the emotion before it drives an off-plan action",
  ],
  termIds: [],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-fear-greed-intro",
      type: "concept",
      title: "Two forces pulling in opposite directions",
      body: "Fear tends to cut winning trades short and hesitate on valid entries. Greed tends to hold losing trades hoping for a turnaround and oversize positions after a winning streak. Both distort a plan that was sound when it was written — before either emotion showed up.",
    },
    {
      id: "concept-fear-greed-signals",
      type: "concept",
      title: "Catching it in the moment",
      body: "Fear often shows up as closing a position early 'just to be safe' with no plan change to justify it. Greed often shows up as widening a stop, skipping the checklist, or adding size mid-trade because 'this one feels different'. Naming the emotion out loud — even just in a journal note — creates a pause before acting on it.",
    },
    {
      id: "interactive-fear-greed-swing",
      type: "interactive",
      title: "Spot the emotional extreme",
      instructions: "Follow the session and identify the point where a trader's fear or greed would most likely take over.",
      chartScenarioId: "l8-fear-and-greed-swing",
    },
    {
      id: "quiz-fear-greed-check",
      type: "quiz",
      title: "Quick check",
      prompt: "A trader closes a winning trade far below their planned target 'to lock in something'. This is most likely driven by:",
      choices: [
        { id: "a", label: "Greed", correct: false },
        { id: "b", label: "Fear", correct: true },
        { id: "c", label: "A disciplined, plan-based exit", correct: false },
      ],
      explanation:
        "Exiting early without a structural reason — just to avoid the discomfort of giving back an unrealized gain — is a classic fear-driven exit, not a planned one.",
    },
    {
      id: "reflect-fear-greed",
      type: "reflect",
      title: "Reflect",
      prompt: "Think of your last trade that didn't go to plan. Was fear or greed involved, and what was the first physical or mental sign you noticed?",
    },
    {
      id: "bridge-fear-greed-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Trade through emotional swings and try to keep your process identical regardless of how each candle feels.",
      scenarioId: "fear-greed-swing",
    },
  ],
};
