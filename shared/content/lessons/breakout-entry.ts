import type { LessonManifest } from "@/shared/content/lesson-schema";

export const breakoutEntryLesson: LessonManifest = {
  id: "l6-breakout-entry",
  slug: "breakout-entry",
  level: 6,
  title: "Breakout Entry",
  summary:
    "Enter on the break of a key level with a plan for the wider stop and the higher failure rate breakouts carry versus retest entries.",
  objectives: [
    "Identify a level worth breaking out of — not every wiggle is a breakout",
    "Size for the wider stop a breakout entry usually requires",
    "Recognize the volume and range signatures of a breakout with real conviction",
  ],
  termIds: ["bos", "position-size"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-breakout-intro",
      type: "concept",
      title: "What makes a breakout tradeable?",
      body: "A breakout entry buys (or sells) the moment price closes beyond a well-tested level — a range boundary, a swing high, or a consolidation ceiling. The level matters: a level tested multiple times and clearly respected carries more weight when it finally breaks than a level nobody was watching.",
    },
    {
      id: "concept-breakout-tradeoff",
      type: "concept",
      title: "The breakout trade-off",
      body: "Breakout entries get you in early, before the crowd, but the stop has to sit on the other side of the broken level — often further away than a retest entry's stop. That means smaller position size for the same dollar risk, and more false breakouts to filter (see Level 5).",
    },
    {
      id: "interactive-breakout-spot",
      type: "interactive",
      title: "Spot the breakout candle",
      instructions: "Find the candle that closes decisively beyond the range, with expanding range and volume.",
      chartScenarioId: "l6-breakout-entry-spot",
    },
    {
      id: "quiz-breakout-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Compared to a retest entry on the same level, a breakout entry typically requires:",
      choices: [
        { id: "a", label: "A tighter stop and therefore larger size", correct: false },
        { id: "b", label: "A wider stop and therefore smaller size for the same risk", correct: true },
        { id: "c", label: "No stop at all, since the level already broke", correct: false },
      ],
      explanation:
        "Breakout stops sit further away because the broken level is now the invalidation zone, not the entry price. Wider stop, smaller size, same dollar risk.",
    },
    {
      id: "reflect-breakout",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you ever sized a breakout trade the same way you'd size a tight retest trade? What happened to your risk when the stop turned out wider than planned?",
    },
    {
      id: "bridge-breakout-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice entering the break itself and sizing correctly for the wider stop it requires.",
      scenarioId: "breakout-follow-through",
    },
  ],
};
