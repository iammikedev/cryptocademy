/**
 * Module 01 — Market Structure lesson catalog (18 lessons).
 */

import type { Scenario } from "@/features/trading-engine";

import {
  generateAssetExample,
  generateBearishTrendMarket,
  generateBosMarket,
  generateBullishTrendMarket,
  generateChochMarket,
  generateHigherHighMarket,
  generateHigherLowMarket,
  generateLowerHighMarket,
  generateLowerLowMarket,
  generateRangeMarket,
  generateReplayMarket,
  generateTrendFormationMarket,
} from "../lib/market-generator";
import { marketToScenario } from "../lib/scenario-builder";
import type { StructureLessonDef } from "../types/lesson";

function scenarioFrom(
  factory: () => ReturnType<typeof generateHigherHighMarket>,
  meta: { id: string; title: string; description: string; hideLabels?: boolean },
): () => Scenario {
  return () => marketToScenario(factory(), meta);
}

export const MODULE_01_LESSONS: StructureLessonDef[] = [
  {
    id: "ms-00-intro",
    number: 0,
    slug: "introduction",
    title: "Market Structure",
    subtitle: "Learn how professionals read price.",
    kind: "intro",
    minutes: 2,
    teachBeats: [
      { atIndex: 0, headline: "Structure first", cue: "Swings tell the story before indicators." },
    ],
    createScenario: scenarioFrom(
      () => generateBullishTrendMarket({ seed: 1, startPrice: 64_000 }),
      {
        id: "ms-intro",
        title: "Intro backdrop",
        description: "Animated structure backdrop for the hero.",
      },
    ),
    glossaryKeys: ["swing", "hh", "hl"],
  },
  {
    id: "ms-01-hh",
    number: 1,
    slug: "higher-high",
    title: "Higher High",
    subtitle: "Buyers push a new peak above the last.",
    kind: "animated-structure",
    minutes: 4,
    teachBeats: [
      { atIndex: 7, headline: "Previous high", cue: "Mark the last swing high." },
      { atIndex: 20, headline: "Higher High", cue: "New peak clears the prior high — bullish continuation." },
    ],
    createScenario: scenarioFrom(
      () => generateHigherHighMarket({ seed: 101, startPrice: 64_200 }),
      {
        id: "ms-hh",
        title: "Higher High",
        description: "Animate HH above previous high.",
      },
    ),
    glossaryKeys: ["hh", "swing"],
  },
  {
    id: "ms-02-hl",
    number: 2,
    slug: "higher-low",
    title: "Higher Low",
    subtitle: "Pullback finds support — trend stays intact.",
    kind: "animated-structure",
    minutes: 4,
    teachBeats: [
      { atIndex: 12, headline: "Pullback", cue: "Price retraces into demand." },
      { atIndex: 16, headline: "Higher Low", cue: "Support holds above the prior low." },
    ],
    createScenario: scenarioFrom(
      () => generateHigherLowMarket({ seed: 102, startPrice: 3_400 }),
      {
        id: "ms-hl",
        title: "Higher Low",
        description: "Pullback HL with support zone and trend line.",
      },
    ),
    glossaryKeys: ["hl"],
  },
  {
    id: "ms-03-lh",
    number: 3,
    slug: "lower-high",
    title: "Lower High",
    subtitle: "Price fails to reclaim the prior peak.",
    kind: "animated-structure",
    minutes: 4,
    teachBeats: [
      { atIndex: 5, headline: "Prior high", cue: "This peak was the benchmark." },
      { atIndex: 10, headline: "Lower High", cue: "Failure to make HH — momentum fading." },
    ],
    createScenario: scenarioFrom(
      () => generateLowerHighMarket({ seed: 103, startPrice: 148 }),
      {
        id: "ms-lh",
        title: "Lower High",
        description: "LH shows loss of upside momentum.",
      },
    ),
    glossaryKeys: ["lh"],
  },
  {
    id: "ms-04-ll",
    number: 4,
    slug: "lower-low",
    title: "Lower Low",
    subtitle: "Sellers drive a fresh trough.",
    kind: "animated-structure",
    minutes: 4,
    teachBeats: [
      { atIndex: 4, headline: "Prior low", cue: "Last swing low as reference." },
      { atIndex: 16, headline: "Lower Low", cue: "Sellers dominating — bearish continuation." },
    ],
    createScenario: scenarioFrom(
      () => generateLowerLowMarket({ seed: 104, startPrice: 64_500 }),
      {
        id: "ms-ll",
        title: "Lower Low",
        description: "Strong bearish continuation via LL.",
      },
    ),
    glossaryKeys: ["ll"],
  },
  {
    id: "ms-05-formation",
    number: 5,
    slug: "trend-formation",
    title: "Trend Formation",
    subtitle: "Watch bullish structure flip to bearish.",
    kind: "animated-structure",
    minutes: 5,
    teachBeats: [
      { atIndex: 5, headline: "Bullish leg", cue: "HH → HL → HH → HL" },
      { atIndex: 29, headline: "Character shift", cue: "LH → LL → LH → LL" },
    ],
    createScenario: scenarioFrom(
      () => generateTrendFormationMarket({ seed: 105, startPrice: 63_800 }),
      {
        id: "ms-formation",
        title: "Trend Formation",
        description: "Full bullish then bearish sequence.",
      },
    ),
    glossaryKeys: ["hh", "hl", "lh", "ll"],
  },
  {
    id: "ms-06-bullish",
    number: 6,
    slug: "bullish-trend",
    title: "Bullish Trend",
    subtitle: "Step candles. Call the bias.",
    kind: "interactive-bias",
    minutes: 5,
    expectedBias: "bullish",
    teachBeats: [
      { atIndex: 12, headline: "Read the swings", cue: "Are highs and lows rising?" },
    ],
    createScenario: scenarioFrom(
      () => generateBullishTrendMarket({ seed: 106, startPrice: 64_100 }),
      {
        id: "ms-bullish-interactive",
        title: "Bullish Trend Practice",
        description: "Interactive bias identification.",
        hideLabels: true,
      },
    ),
    glossaryKeys: ["hh", "hl"],
  },
  {
    id: "ms-07-bearish",
    number: 7,
    slug: "bearish-trend",
    title: "Bearish Trend",
    subtitle: "Step candles. Call the bias.",
    kind: "interactive-bias",
    minutes: 5,
    expectedBias: "bearish",
    teachBeats: [
      { atIndex: 12, headline: "Read the swings", cue: "Are highs and lows falling?" },
    ],
    createScenario: scenarioFrom(
      () => generateBearishTrendMarket({ seed: 107, startPrice: 3_380 }),
      {
        id: "ms-bearish-interactive",
        title: "Bearish Trend Practice",
        description: "Interactive bias identification.",
        hideLabels: true,
      },
    ),
    glossaryKeys: ["lh", "ll"],
  },
  {
    id: "ms-08-range",
    number: 8,
    slug: "range-market",
    title: "Range Market",
    subtitle: "Equal highs, equal lows, compression.",
    kind: "range",
    minutes: 5,
    teachBeats: [
      { atIndex: 10, headline: "Equal highs", cue: "Liquidity building above." },
      { atIndex: 18, headline: "Equal lows", cue: "Liquidity building below." },
      { atIndex: 28, headline: "Compression", cue: "Energy coils before expansion." },
    ],
    createScenario: scenarioFrom(
      () => generateRangeMarket({ seed: 108, startPrice: 64_050 }),
      {
        id: "ms-range",
        title: "Range Market",
        description: "Equal highs/lows with liquidity zones.",
      },
    ),
    glossaryKeys: ["range"],
  },
  {
    id: "ms-09-bos",
    number: 9,
    slug: "break-of-structure",
    title: "Break of Structure",
    subtitle: "Trend continues — the high gives way.",
    kind: "bos",
    minutes: 6,
    teachBeats: [
      { atIndex: 6, headline: "Bullish market", cue: "HH and HL already in place." },
      { atIndex: 12, headline: "Reference high", cue: "This HH is the line in the sand." },
      { atIndex: 18, headline: "BOS", cue: "Close through the high — continuation confirmed." },
    ],
    createScenario: scenarioFrom(
      () => generateBosMarket({ seed: 109, startPrice: 64_300 }),
      {
        id: "ms-bos",
        title: "Break of Structure",
        description: "Dramatic bullish BOS with glow.",
      },
    ),
    glossaryKeys: ["bos", "hh"],
  },
  {
    id: "ms-10-choch",
    number: 10,
    slug: "change-of-character",
    title: "Change of Character",
    subtitle: "The first break against the trend.",
    kind: "choch",
    minutes: 6,
    teachBeats: [
      { atIndex: 9, headline: "Bullish character", cue: "HH / HL still intact." },
      { atIndex: 20, headline: "CHOCH", cue: "Close below the HL — character changes." },
    ],
    createScenario: scenarioFrom(
      () => generateChochMarket({ seed: 110, startPrice: 3_450 }),
      {
        id: "ms-choch",
        title: "Change of Character",
        description: "Bullish → CHOCH with visual shift.",
      },
    ),
    glossaryKeys: ["choch", "hl"],
  },
  {
    id: "ms-11-click-hh",
    number: 11,
    slug: "practice-higher-highs",
    title: "Practice: Higher Highs",
    subtitle: "Click every Higher High.",
    kind: "click-practice",
    minutes: 6,
    clickTargets: ["HH"],
    teachBeats: [{ atIndex: 0, headline: "Find the HHs", cue: "Tap each peak that clears the last." }],
    createScenario: () => {
      const market = generateBullishTrendMarket({ seed: Date.now() % 10_000, startPrice: 64_000 });
      return marketToScenario(market, {
        id: `ms-click-hh-${market.seed}`,
        title: "Click HH",
        description: "Practice identifying higher highs.",
        hideLabels: true,
      });
    },
    glossaryKeys: ["hh"],
  },
  {
    id: "ms-12-click-hl",
    number: 12,
    slug: "practice-higher-lows",
    title: "Practice: Higher Lows",
    subtitle: "Click every Higher Low.",
    kind: "click-practice",
    minutes: 6,
    clickTargets: ["HL"],
    teachBeats: [{ atIndex: 0, headline: "Find the HLs", cue: "Tap each trough that holds higher." }],
    createScenario: () => {
      const market = generateBullishTrendMarket({ seed: (Date.now() % 10_000) + 3, startPrice: 3_400 });
      return marketToScenario(market, {
        id: `ms-click-hl-${market.seed}`,
        title: "Click HL",
        description: "Practice identifying higher lows.",
        hideLabels: true,
      });
    },
    glossaryKeys: ["hl"],
  },
  {
    id: "ms-13-click-bos",
    number: 13,
    slug: "practice-bos",
    title: "Practice: BOS",
    subtitle: "Click every Break of Structure.",
    kind: "click-practice",
    minutes: 6,
    clickTargets: ["BOS"],
    teachBeats: [{ atIndex: 0, headline: "Find the BOS", cue: "Where does price close beyond the key high?" }],
    createScenario: () => {
      const market = generateBosMarket({ seed: (Date.now() % 10_000) + 5, startPrice: 64_200 });
      return marketToScenario(market, {
        id: `ms-click-bos-${market.seed}`,
        title: "Click BOS",
        description: "Practice identifying BOS.",
        hideLabels: true,
      });
    },
    glossaryKeys: ["bos"],
  },
  {
    id: "ms-14-click-choch",
    number: 14,
    slug: "practice-choch",
    title: "Practice: CHOCH",
    subtitle: "Click every Change of Character.",
    kind: "click-practice",
    minutes: 6,
    clickTargets: ["CHOCH"],
    teachBeats: [{ atIndex: 0, headline: "Find the CHOCH", cue: "Where does character break against the trend?" }],
    createScenario: () => {
      const market = generateChochMarket({ seed: (Date.now() % 10_000) + 7, startPrice: 3_420 });
      return marketToScenario(market, {
        id: `ms-click-choch-${market.seed}`,
        title: "Click CHOCH",
        description: "Practice identifying CHOCH.",
        hideLabels: true,
      });
    },
    glossaryKeys: ["choch"],
  },
  {
    id: "ms-15-replay",
    number: 15,
    slug: "market-replay",
    title: "Market Replay",
    subtitle: "Predict before the next candle.",
    kind: "market-replay",
    minutes: 10,
    teachBeats: [
      { atIndex: 0, headline: "Live the tape", cue: "Call continuation, reversal, or range." },
    ],
    createScenario: () => {
      const market = generateReplayMarket({ seed: 215, startPrice: 64_000 }, 300);
      return marketToScenario(market, {
        id: "ms-replay-300",
        title: "Market Replay",
        description: "300-candle prediction replay.",
        hideLabels: true,
      });
    },
    glossaryKeys: ["hh", "lh", "range"],
  },
  {
    id: "ms-16-examples",
    number: 16,
    slug: "professional-examples",
    title: "Professional Examples",
    subtitle: "Synthetic BTC · ETH · SOL structure.",
    kind: "professional-examples",
    minutes: 8,
    teachBeats: [
      { atIndex: 0, headline: "Same language", cue: "Structure transfers across assets." },
    ],
    createScenario: () => {
      const market = generateAssetExample("BTC", { seed: 301, variant: 0 });
      return marketToScenario(market, {
        id: "ms-ex-btc",
        title: "BTC Example",
        description: "Synthetic BTC structure example.",
      });
    },
    glossaryKeys: ["bos", "choch"],
  },
  {
    id: "ms-17-quiz",
    number: 17,
    slug: "quiz",
    title: "Module Quiz",
    subtitle: "20 questions. Pass at 80%.",
    kind: "quiz",
    minutes: 12,
    teachBeats: [{ atIndex: 0, headline: "Prove it", cue: "No chart crutches — just understanding." }],
    createScenario: scenarioFrom(
      () => generateBullishTrendMarket({ seed: 317, startPrice: 64_000 }),
      { id: "ms-quiz-bg", title: "Quiz", description: "Background chart." },
    ),
    glossaryKeys: ["bos", "choch", "hh", "hl"],
  },
  {
    id: "ms-18-challenge",
    number: 18,
    slug: "final-challenge",
    title: "Final Challenge",
    subtitle: "Hidden labels. Identify everything.",
    kind: "final-challenge",
    minutes: 12,
    hideLabels: true,
    clickTargets: ["HH", "HL", "LH", "LL", "BOS", "CHOCH"],
    teachBeats: [
      { atIndex: 0, headline: "No training wheels", cue: "Tag HH, HL, LH, LL, BOS, CHOCH." },
    ],
    createScenario: () => {
      const market = generateChochMarket({ seed: 418, startPrice: 64_100 });
      // Enrich with BOS markers from a second pass feel — use choch market which has HH/HL/CHOCH/LL
      return marketToScenario(market, {
        id: "ms-final-challenge",
        title: "Final Challenge",
        description: "Identify all structure labels with annotations hidden.",
        hideLabels: true,
      });
    },
    glossaryKeys: ["hh", "hl", "lh", "ll", "bos", "choch"],
  },
];

export function getLessonById(id: string): StructureLessonDef | undefined {
  return MODULE_01_LESSONS.find((lesson) => lesson.id === id);
}

export function getLessonBySlug(slug: string): StructureLessonDef | undefined {
  return MODULE_01_LESSONS.find((lesson) => lesson.slug === slug);
}

export function getNextLesson(currentId: string): StructureLessonDef | undefined {
  const index = MODULE_01_LESSONS.findIndex((lesson) => lesson.id === currentId);
  if (index < 0) return MODULE_01_LESSONS[0];
  return MODULE_01_LESSONS[index + 1];
}

export const MODULE_01_META = {
  id: "module-01-market-structure",
  title: "Professional Crypto Futures Academy",
  moduleTitle: "Module 01 — Market Structure",
  lessonCount: MODULE_01_LESSONS.length,
} as const;
