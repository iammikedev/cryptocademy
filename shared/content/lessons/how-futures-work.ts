import type { LessonManifest } from "@/shared/content/lesson-schema";

/**
 * L1 lesson — introduces perpetual futures contracts as the foundation for
 * every later lesson in the derivatives-foundations level.
 */
export const howFuturesWorkLesson: LessonManifest = {
  id: "l1-how-futures-work",
  slug: "how-futures-work",
  level: 1,
  title: "How Futures Work",
  summary:
    "Understand what a perpetual futures contract is, why it has no expiry, and how it tracks spot price.",
  objectives: [
    "Explain what a perpetual futures contract is and how it differs from owning the underlying asset",
    "Describe why perpetuals never expire and how funding keeps their price near spot",
    "Recognize that this platform simulates futures concepts — no live contracts are traded",
  ],
  termIds: ["funding"],
  estimatedMinutes: 6,
  steps: [
    {
      id: "concept-contract",
      type: "concept",
      title: "A contract, not an asset",
      body: "A futures contract is an agreement to exchange the value of an asset at a price, without you ever holding the asset itself. In crypto, the most common type is the perpetual futures contract — a derivative with no expiry date.",
    },
    {
      id: "concept-funding",
      type: "concept",
      title: "No expiry — funding instead",
      body: "Traditional futures expire and settle on a date. Perpetuals never expire. Instead, exchanges use a periodic funding rate payment between long and short traders to keep the perpetual's price anchored close to the spot price.",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "What keeps a perpetual futures contract's price close to the spot price, since it never expires?",
      choices: [
        { id: "a", label: "The exchange manually resets the price each day", correct: false },
        { id: "b", label: "The periodic funding rate payment between longs and shorts", correct: true },
        { id: "c", label: "Perpetuals are not related to spot price at all", correct: false },
      ],
      explanation:
        "The funding rate is a periodic payment exchanged between long and short position holders, and it is the main mechanism that anchors a perpetual's price to spot.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "Have you seen 'funding rate' displayed on an exchange before? What did you assume it meant at the time?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "See it on a simulated chart",
      description: "Explore a simulated perpetual price feed before moving on to spot vs. futures.",
      scenarioId: "futures-intro-basic",
    },
  ],
};
