/**
 * 20 interactive quiz questions for Module 01.
 */

import type { QuizQuestion } from "../types/lesson";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "What sequence defines a bullish market structure?",
    options: ["HH + HL", "LH + LL", "Equal highs only", "Lower highs only"],
    correctIndex: 0,
    explain: "Rising peaks and rising troughs = bullish structure.",
  },
  {
    id: "q2",
    prompt: "A Higher High means…",
    options: [
      "Price made a new swing high above the last",
      "Price closed below support",
      "Volume spiked",
      "EMA crossed",
    ],
    correctIndex: 0,
    explain: "HH is purely about swing high vs prior swing high.",
  },
  {
    id: "q3",
    prompt: "A Higher Low typically appears during…",
    options: ["Bullish pullbacks", "Capitulation dumps", "Funding flips", "Gap fills only"],
    correctIndex: 0,
    explain: "HL = buyers defending a higher trough in an uptrend.",
  },
  {
    id: "q4",
    prompt: "Lower High + Lower Low describes…",
    options: ["Bearish structure", "Bullish structure", "A clean range", "Inducement only"],
    correctIndex: 0,
    explain: "Falling peaks and troughs = bearish structure.",
  },
  {
    id: "q5",
    prompt: "In an uptrend, BOS is typically…",
    options: [
      "Close above the prior swing high",
      "Wick below the prior low",
      "Touch of EMA200",
      "Equal highs forming",
    ],
    correctIndex: 0,
    explain: "BOS continues with the trend — uptrend BOS breaks the last HH.",
  },
  {
    id: "q6",
    prompt: "CHOCH in an uptrend often starts with…",
    options: [
      "Close below a recent higher low",
      "New all-time high",
      "Equal lows only",
      "Funding turning positive",
    ],
    correctIndex: 0,
    explain: "CHOCH breaks against the prior bullish character.",
  },
  {
    id: "q7",
    prompt: "BOS vs CHOCH — which implies continuation?",
    options: ["BOS", "CHOCH", "Both equally", "Neither"],
    correctIndex: 0,
    explain: "BOS = with-trend continuation; CHOCH = against-trend warning.",
  },
  {
    id: "q8",
    prompt: "A range is best described as…",
    options: [
      "Overlapping swings without HH/HL or LH/LL progression",
      "Only green candles",
      "Only red candles",
      "A single BOS",
    ],
    correctIndex: 0,
    explain: "No stepping structure = range / consolidation.",
  },
  {
    id: "q9",
    prompt: "Equal highs in a range often mark…",
    options: [
      "Liquidity resting above price",
      "Guaranteed breakout down",
      "Invalid structure",
      "Funding payment",
    ],
    correctIndex: 0,
    explain: "Stops / liquidity commonly pool beyond equal highs.",
  },
  {
    id: "q10",
    prompt: "After a bullish BOS, the broken high often becomes…",
    options: ["Potential support on retest", "Always resistance", "Meaningless", "A CHOCH"],
    correctIndex: 0,
    explain: "Broken structure can flip role — watch the retest.",
  },
  {
    id: "q11",
    prompt: "Failure to make a Higher High after an HL suggests…",
    options: ["Loss of upside momentum", "Stronger bullish impulse", "Always a BOS", "Range end only"],
    correctIndex: 0,
    explain: "LH after HL is early momentum loss — watch for CHOCH.",
  },
  {
    id: "q12",
    prompt: "Structure is primarily…",
    options: [
      "Descriptive of what price has done",
      "A guarantee of next candle direction",
      "A live order signal",
      "Independent of swings",
    ],
    correctIndex: 0,
    explain: "Structure describes history — not a promise.",
  },
  {
    id: "q13",
    prompt: "In a downtrend, BOS confirmation is…",
    options: [
      "Close below the prior swing low",
      "Wick above prior high",
      "Touch of VWAP",
      "Higher high",
    ],
    correctIndex: 0,
    explain: "Bearish BOS continues lower by breaking the last LL.",
  },
  {
    id: "q14",
    prompt: "CHOCH is best treated as…",
    options: [
      "An early warning, not full confirmation",
      "Stronger than BOS",
      "Identical to BOS",
      "A volume indicator",
    ],
    correctIndex: 0,
    explain: "CHOCH warns; wait for follow-through structure.",
  },
  {
    id: "q15",
    prompt: "Compression in a range often precedes…",
    options: [
      "An expansion / break of the range",
      "Zero volume forever",
      "Guaranteed HH",
      "Guaranteed LL",
    ],
    correctIndex: 0,
    explain: "Tight equal highs/lows build energy for a break.",
  },
  {
    id: "q16",
    prompt: "Which label marks a trough above the prior trough?",
    options: ["HL", "LL", "LH", "BOS"],
    correctIndex: 0,
    explain: "Higher Low = rising trough.",
  },
  {
    id: "q17",
    prompt: "Internal structure refers to…",
    options: [
      "Smaller swings inside a larger leg",
      "Only daily candles",
      "Funding rates",
      "Open interest only",
    ],
    correctIndex: 0,
    explain: "Internal = finer swings within external structure.",
  },
  {
    id: "q18",
    prompt: "A wick beyond a level without a close…",
    options: [
      "Is weaker confirmation than a close for BOS teaching",
      "Always counts as BOS",
      "Always counts as CHOCH",
      "Invalidates the chart",
    ],
    correctIndex: 0,
    explain: "This academy teaches BOS/CHOCH with closes beyond swings.",
  },
  {
    id: "q19",
    prompt: "Bullish continuation after a pullback often needs…",
    options: ["HL then a BOS of the prior high", "Immediate LL", "Equal lows only", "LH then LL"],
    correctIndex: 0,
    explain: "Defend HL, then break the high — classic continuation.",
  },
  {
    id: "q20",
    prompt: "When labels are hidden, you should identify structure by…",
    options: [
      "Comparing successive swing highs and lows",
      "Candle color alone",
      "Volume color alone",
      "Random guessing",
    ],
    correctIndex: 0,
    explain: "Always compare swings — labels are training wheels.",
  },
];

export const QUIZ_PASS_THRESHOLD = 0.8;
