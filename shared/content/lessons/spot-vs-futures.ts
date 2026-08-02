import type { LessonManifest } from "@/shared/content/lesson-schema";

/** L1 lesson — contrasts spot ownership with derivative futures exposure. */
export const spotVsFuturesLesson: LessonManifest = {
  id: "l1-spot-vs-futures",
  slug: "spot-vs-futures",
  level: 1,
  title: "Spot vs. Futures",
  summary: "Contrast owning an asset on spot markets with holding a leveraged futures position.",
  objectives: [
    "Contrast owning an asset on spot markets with holding a futures position",
    "Identify when leverage typically becomes available versus spot ownership",
    "Recognize why futures let traders speculate on price without holding the underlying asset",
  ],
  termIds: ["leverage"],
  estimatedMinutes: 6,
  steps: [
    {
      id: "concept-spot",
      type: "concept",
      title: "Spot: you own the asset",
      body: "Buying on the spot market means you own the underlying asset outright. Your gain or loss is one-to-one with the price change, and there is no expiry, funding, or liquidation risk to manage.",
    },
    {
      id: "concept-futures",
      type: "concept",
      title: "Futures: exposure without ownership",
      body: "A futures position lets you speculate on price direction without holding the asset. This unlocks leverage — controlling a larger position with a smaller amount of margin — but it also introduces funding payments and liquidation risk that spot trading does not have.",
    },
    {
      id: "quiz-check",
      type: "quiz",
      title: "Quick check",
      prompt: "Which risk exists for a leveraged futures position but not for a spot purchase of the same asset?",
      choices: [
        { id: "a", label: "Price can go up or down", correct: false },
        { id: "b", label: "Liquidation of the position if losses erode margin", correct: true },
        { id: "c", label: "The asset can be sold at any time", correct: false },
      ],
      explanation:
        "Both spot and futures are exposed to price movement, but only a leveraged futures position can be forcibly liquidated when losses erode the margin backing it.",
    },
    {
      id: "reflect-application",
      type: "reflect",
      title: "Reflect",
      prompt: "Why might a trader choose futures over spot even when they believe in an asset long-term?",
    },
    {
      id: "bridge-practice",
      type: "practice-bridge",
      title: "Compare both on a simulated chart",
      description: "Step through a scenario contrasting a spot hold with a leveraged futures position.",
      scenarioId: "spot-vs-futures-intro",
    },
  ],
};
