import type { LessonManifest } from "@/shared/content/lesson-schema";

export const retestEntryLesson: LessonManifest = {
  id: "l6-retest-entry",
  slug: "retest-entry",
  level: 6,
  title: "Retest Entry",
  summary:
    "Skip the breakout candle and wait for price to come back and confirm the broken level as new support or resistance — a tighter stop, fewer false starts.",
  objectives: [
    "Recognize a valid retest versus a level that's being reclaimed against you",
    "Place a tighter stop just beyond the retested level",
    "Understand the trade-off: missed breakouts that never come back to retest",
  ],
  termIds: ["bos", "position-size"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-retest-intro",
      type: "concept",
      title: "Let the level prove itself twice",
      body: "After a breakout, price often pulls back to the broken level before continuing. A retest entry waits for that pullback and enters once the old resistance (now support, or vice versa) holds — turning the breakout's uncertainty into a second confirmation.",
    },
    {
      id: "concept-retest-vs-reclaim",
      type: "concept",
      title: "Retest vs. reclaim",
      body: "A healthy retest touches the level and bounces quickly. If price lingers at the level, closes back through it repeatedly, or takes a long time to react, that's a warning the breakout may be failing — not a retest to buy, but a level being reclaimed by the other side.",
    },
    {
      id: "interactive-retest-spot",
      type: "interactive",
      title: "Spot the retest",
      instructions: "Locate the candle where price returns to the broken level and holds, confirming the retest.",
      chartScenarioId: "l6-retest-entry-spot",
    },
    {
      id: "quiz-retest-check",
      type: "quiz",
      title: "Quick check",
      prompt: "What is the main downside of always waiting for a retest instead of entering the breakout?",
      choices: [
        { id: "a", label: "Retest entries always have worse risk-reward", correct: false },
        { id: "b", label: "Some breakouts never come back — you miss those moves entirely", correct: true },
        { id: "c", label: "Retests require no stop-loss", correct: false },
      ],
      explanation:
        "Waiting for a retest is safer per trade but not free — strong breakouts sometimes run without ever looking back, and a retest-only trader misses them.",
    },
    {
      id: "reflect-retest",
      type: "reflect",
      title: "Reflect",
      prompt: "Think about a breakout you chased that immediately reversed. Would a retest entry have kept you out of that trade, or delayed you into a worse one?",
    },
    {
      id: "bridge-retest-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Wait for the retest to hold before entering — don't buy the first touch of the level.",
      scenarioId: "retest-confirmation",
    },
  ],
};
