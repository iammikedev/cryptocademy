import type { LessonManifest } from "@/shared/content/lesson-schema";

export const revengeTradingLesson: LessonManifest = {
  id: "l8-revenge-trading",
  slug: "revenge-trading",
  level: 8,
  title: "Revenge Trading",
  summary:
    "Recognize the urge to immediately re-enter after a loss without a fresh setup, and build a rule that interrupts it before it costs more.",
  objectives: [
    "Define revenge trading and distinguish it from a legitimate quick re-entry",
    "Identify the internal cues that precede a revenge trade",
    "Design a personal rule (cooldown, checklist, walk-away) that interrupts the pattern",
  ],
  termIds: [],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-revenge-intro",
      type: "concept",
      title: "What revenge trading looks like",
      body: "Revenge trading is re-entering the market immediately after a loss, driven by the urge to 'win it back' rather than by a new, valid setup. It skips the plan, skips the checklist, and often sizes up — the opposite of what should happen after a mistake.",
    },
    {
      id: "concept-revenge-vs-legit",
      type: "concept",
      title: "Revenge re-entry vs. legitimate re-entry",
      body: "Not every trade right after a loss is revenge. If a fresh, independent setup forms and the full plan and checklist are followed, re-entering is legitimate. The tell is process: was there a real trigger and a completed checklist, or just the emotional pull to get the loss back immediately?",
    },
    {
      id: "interactive-revenge-spot",
      type: "interactive",
      title: "Spot the trap",
      instructions: "Watch the session after the stop-out and identify the tempting but low-quality setup that follows.",
      chartScenarioId: "l8-revenge-trading-spot",
    },
    {
      id: "quiz-revenge-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Which of these is the clearest sign of a revenge re-entry rather than a legitimate one?",
      choices: [
        { id: "a", label: "The new setup passes the full pre-trade checklist", correct: false },
        { id: "b", label: "The size was increased to make back the prior loss faster", correct: true },
        { id: "c", label: "A new trigger candle formed on a fresh level", correct: false },
      ],
      explanation:
        "Sizing up specifically to recover a loss faster is a hallmark of revenge trading — process should never change size to chase back money.",
    },
    {
      id: "reflect-revenge",
      type: "reflect",
      title: "Reflect",
      prompt: "Write about the last time you re-entered right after a loss. Did a real setup form, or was it the urge to get the money back? What rule would have caught it?",
    },
    {
      id: "bridge-revenge-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "After a stop-out, notice the tempting low-quality setup and practice walking away instead of re-entering.",
      scenarioId: "revenge-trade-trap",
    },
  ],
};
