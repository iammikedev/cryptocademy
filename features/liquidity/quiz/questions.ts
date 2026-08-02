import type { QuizQuestion } from "../types";

export const LIQUIDITY_QUIZ: readonly QuizQuestion[] = [
  {
    id: "lq-1",
    prompt: "Where does buy-side liquidity typically rest?",
    options: [
      "Below equal lows",
      "Above swing / equal highs",
      "Inside the candle body",
      "Only on the volume profile",
    ],
    correctIndex: 1,
    explain: "Short stops and breakout buy-stops cluster above obvious highs.",
    xp: 25,
  },
  {
    id: "lq-2",
    prompt: "You see equal lows. Should you market-buy the next bounce?",
    options: [
      "Yes — support always holds",
      "No — that zone often gets swept first",
      "Only if RSI is oversold",
      "Yes if volume is low",
    ],
    correctIndex: 1,
    explain: "Equal lows magnetize sell-side liquidity; price often hunts it before reversing.",
    xp: 25,
  },
  {
    id: "lq-3",
    prompt: "A wick spikes above equal highs, then closes back inside the range. Likely?",
    options: [
      "Confirmed bullish breakout",
      "Liquidity sweep / grab",
      "Invalid chart",
      "Guaranteed continuation higher",
    ],
    correctIndex: 1,
    explain: "Close back inside after taking highs is classic sweep behavior.",
    xp: 30,
  },
  {
    id: "lq-4",
    prompt: "Find equal highs: which setup stacks the most buy-side liquidity?",
    options: [
      "Two highs at nearly the same price",
      "A single higher high",
      "A deep pullback low",
      "An open gap only",
    ],
    correctIndex: 0,
    explain: "Overlapping highs pool stops and breakout orders in one band.",
    xp: 25,
  },
  {
    id: "lq-5",
    prompt: "How do you avoid becoming liquidity?",
    options: [
      "Place stops on the obvious swing",
      "Chase every breakout candle",
      "Wait for the sweep, then trade the reaction",
      "Widen stops randomly",
    ],
    correctIndex: 2,
    explain: "Obvious stops are targets. Let liquidity get taken, then join the reaction.",
    xp: 35,
  },
  {
    id: "lq-6",
    prompt: "Why does price “hunt” liquidity?",
    options: [
      "Charts hate round numbers",
      "Resting orders need a counterparty to fill large positions",
      "Retail always wins first",
      "Indicators force it",
    ],
    correctIndex: 1,
    explain: "Large players need opposing liquidity — stops and pending orders provide it.",
    xp: 30,
  },
];
