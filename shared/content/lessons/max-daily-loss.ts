import type { LessonManifest } from "@/shared/content/lesson-schema";

export const maxDailyLossLesson: LessonManifest = {
  id: "l7-max-daily-loss",
  slug: "max-daily-loss",
  level: 7,
  title: "Max Daily Loss Limits",
  summary:
    "Set a hard daily loss limit before the session starts, and understand why stopping for the day is a risk-management decision, not a failure.",
  objectives: [
    "Explain why a daily loss cap protects an account better than any single trade's stop",
    "Recognize the signs that a session has gone wrong and should end",
    "Distinguish a disciplined stop-for-the-day from tilt-driven quitting after one loss",
  ],
  termIds: ["position-size"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-daily-loss-intro",
      type: "concept",
      title: "Why cap the day, not just the trade",
      body: "A per-trade stop protects one position. A daily loss limit protects the account from a string of losses compounding on a bad day — tilted decisions, worse setups, larger size to 'catch up'. Setting the cap before the session starts removes the decision from a moment when judgment is already impaired.",
    },
    {
      id: "concept-daily-loss-signals",
      type: "concept",
      title: "Recognizing a day that's gone wrong",
      body: "Common signals a day should end: dailyPnl has reached the cap, mistakes are repeating (moved stops, oversized risk), or setups are being forced instead of found. None of these mean tomorrow is doomed — they mean today is done.",
    },
    {
      id: "interactive-daily-loss-track",
      type: "interactive",
      title: "Track the daily loss meter",
      instructions: "Watch how the account's daily P&L approaches the preset loss limit across a losing session.",
      chartScenarioId: "l7-max-daily-loss-track",
    },
    {
      id: "quiz-daily-loss-check",
      type: "quiz",
      title: "Quick check",
      prompt: "A trader hits their daily loss limit at noon. What is the disciplined move?",
      choices: [
        { id: "a", label: "Increase size on the next trade to recover losses faster", correct: false },
        { id: "b", label: "Stop trading for the day and review what happened", correct: true },
        { id: "c", label: "Switch to a different asset and keep trading as usual", correct: false },
      ],
      explanation:
        "The daily limit exists precisely to end the session before losses compound. Switching assets or sizing up to 'get it back' both defeat its purpose.",
    },
    {
      id: "reflect-daily-loss",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you kept trading after hitting a self-imposed daily loss limit? What was the outcome, and what would stopping have saved you?",
    },
    {
      id: "bridge-daily-loss-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Trade a rough session with a low daily loss cap and practice stopping once it's hit.",
      scenarioId: "max-loss-lockout",
    },
  ],
};
