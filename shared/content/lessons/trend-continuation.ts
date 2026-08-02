import type { LessonManifest } from "@/shared/content/lesson-schema";

export const trendContinuationLesson: LessonManifest = {
  id: "l3-trend-continuation",
  slug: "trend-continuation",
  level: 3,
  title: "Trend Continuation Patterns",
  summary:
    "Learn to identify pullback and flag-style continuation setups within an established trend, and why entering on continuation beats chasing.",
  objectives: [
    "Identify a healthy pullback versus a trend-ending reversal",
    "Recognize flag and pennant continuation structures",
    "Understand why waiting for continuation confirmation reduces FOMO entries",
  ],
  termIds: ["trend-continuation", "pullback", "flag-pattern"],
  estimatedMinutes: 8,
  steps: [
    {
      id: "concept-continuation-intro",
      type: "concept",
      title: "What is trend continuation?",
      body: "Trend continuation is the resumption of the prevailing trend after a pause or shallow pullback. Healthy pullbacks retrace a modest portion of the prior leg, hold key structure, and resume in the direction of the dominant trend.",
    },
    {
      id: "concept-continuation-vs-reversal",
      type: "concept",
      title: "Continuation vs. reversal",
      body: "A continuation pullback typically respects prior swing structure and the trending EMA. A reversal breaks that structure decisively — often accompanied by a change of character (CHoCH) against the trend.",
    },
    {
      id: "interactive-continuation-spot",
      type: "interactive",
      title: "Spot the continuation entry",
      instructions: "Scrub the chart and mark the candle where the pullback resumes the uptrend.",
      chartScenarioId: "trend-continuation-basic",
    },
    {
      id: "quiz-continuation-check",
      type: "quiz",
      title: "Quick check",
      prompt: "What best distinguishes a continuation pullback from the start of a reversal?",
      choices: [
        { id: "a", label: "The pullback is a large percentage of the prior move", correct: false },
        { id: "b", label: "Prior swing structure holds and the trend resumes", correct: true },
        { id: "c", label: "Volume disappears entirely during the pullback", correct: false },
      ],
      explanation:
        "Continuation pullbacks respect prior structure; reversals break it. Depth and volume alone aren't reliable discriminators.",
    },
    {
      id: "reflect-continuation",
      type: "reflect",
      title: "Reflect",
      prompt: "Think of a trade where you chased a breakout instead of waiting for a pullback. What would waiting have changed?",
    },
    {
      id: "bridge-continuation-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Practice entering on continuation instead of chasing the first green candle.",
      scenarioId: "trend-continuation",
    },
  ],
};
