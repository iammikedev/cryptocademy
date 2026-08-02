import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L1 lesson (optional) — funding rate sign and crowded-positioning narratives. */
export const fundingLesson: LessonManifest = {
  id: "l1-funding",
  slug: "funding",
  level: 1,
  title: "Funding Rate",
  summary: "Interpret positive and negative funding rates as a heuristic for crowded positioning.",
  objectives: [
    "Interpret what a positive versus negative funding rate typically signals",
    "Connect extreme funding readings to crowded long or short positioning risk",
    "Recognize that funding settles periodically, not continuously",
  ],
  termIds: ["funding"],
  estimatedMinutes: 5,
  steps: [
    {
      id: "concept-sign",
      type: "concept",
      title: "Reading the sign",
      body: "Positive funding means longs pay shorts — the perpetual is trading above spot, often read as bullish crowding. Negative funding means shorts pay longs — the perpetual trades below spot, often read as bearish crowding. These are educational heuristics, not guarantees.",
    },
    {
      id: "concept-interval",
      type: "concept",
      title: "It settles periodically",
      body: "Funding is not continuous — exchanges settle it every 1, 4, or 8 hours depending on the market. Extreme funding in either direction is sometimes taught as a warning sign of a crowded trade that could unwind sharply (a squeeze).",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Extremely positive funding is most often taught as a sign of:",
      choices: [
        { id: "a", label: "Crowded long positioning, with potential long-squeeze risk", correct: true },
        { id: "b", label: "The exchange being about to shut down", correct: false },
        { id: "c", label: "Guaranteed further upside", correct: false },
      ],
      explanation:
        "Extreme positive funding is typically read as crowded long positioning — a heuristic for potential long-squeeze risk, not a guarantee of direction.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "Why is funding described as a heuristic rather than a deterministic trading signal?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "Explore funding extremes",
      description: "Step through a simulated scenario with an extreme funding reading and see how price reacted.",
      scenarioId: "funding-extremes",
    },
  ],
};
