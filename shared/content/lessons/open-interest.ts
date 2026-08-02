import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L1 lesson (optional) — open interest as a stock-of-exposure metric versus volume. */
export const openInterestLesson: LessonManifest = {
  id: "l1-open-interest",
  slug: "open-interest",
  level: 1,
  title: "Open Interest",
  summary: "Learn how open interest measures outstanding exposure and how it differs from volume.",
  objectives: [
    "Define open interest and how it differs from trading volume",
    "Interpret the four open-interest-and-price combinations commonly taught",
    "Recognize these narratives as heuristic, not deterministic",
  ],
  termIds: ["open-interest"],
  estimatedMinutes: 6,
  steps: [
    {
      id: "concept-definition",
      type: "concept",
      title: "A stock, not a flow",
      body: "Open interest is the total number of outstanding futures contracts that have not yet been closed. Volume measures activity — contracts traded in a period. Open interest measures exposure — how many positions currently exist.",
    },
    {
      id: "concept-combinations",
      type: "concept",
      title: "Reading OI with price",
      body: "Rising open interest with rising price often suggests new longs entering. Rising open interest with falling price often suggests new shorts entering. Falling open interest with rising price can suggest short covering, and falling open interest with falling price can suggest long liquidation. These narratives are simplified teaching heuristics.",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Open interest rising alongside a falling price is most often taught as a sign of:",
      choices: [
        { id: "a", label: "New short positions entering the market", correct: true },
        { id: "b", label: "Everyone closing their positions", correct: false },
        { id: "c", label: "A guaranteed reversal", correct: false },
      ],
      explanation:
        "Rising open interest with a falling price is commonly taught as new shorts entering — exposure is growing while price falls.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "Why does this platform describe OI/price narratives as heuristic rather than definitive rules?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "See OI shifts in a scenario",
      description: "Review a simulated scenario pairing an open interest shift with a price move.",
      scenarioId: "open-interest-shifts",
    },
  ],
};
