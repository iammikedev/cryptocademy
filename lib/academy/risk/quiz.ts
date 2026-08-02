import type { QuizQuestion } from "@/types/risk";

/** 20 risk-management questions — shuffled at runtime. */
export const RISK_QUIZ: readonly QuizQuestion[] = [
  {
    id: "rq-01",
    prompt: "What is the primary goal of risk management?",
    options: [
      "Maximize every trade's profit",
      "Stay solvent long enough for edge to compound",
      "Use the highest available leverage",
      "Win every session",
    ],
    correctIndex: 1,
    explain:
      "Survival comes first. An edge only matters if you are still in the game when probability works.",
  },
  {
    id: "rq-02",
    prompt: "After a 50% drawdown, how much gain is needed to recover?",
    options: ["50%", "67%", "100%", "150%"],
    correctIndex: 2,
    explain: "Loss asymmetry: at −50% you need +100% just to return to break-even.",
  },
  {
    id: "rq-03",
    prompt: "Position size should primarily be driven by:",
    options: [
      "How confident you feel",
      "Account risk % and stop distance",
      "The influencer's lot size",
      "Maximum exchange leverage",
    ],
    correctIndex: 1,
    explain: "Size = dollar risk ÷ stop distance. Feeling confident is not a risk formula.",
  },
  {
    id: "rq-04",
    prompt: "Risking 1% per trade means:",
    options: [
      "You lose 1% of the position if wrong",
      "You lose ~1% of account equity if the stop hits",
      "You always use 1x leverage",
      "You take one trade per day",
    ],
    correctIndex: 1,
    explain: "Fixed fractional risk ties loss magnitude to account equity, not to notional size.",
  },
  {
    id: "rq-05",
    prompt: "A 1:3 risk-reward means:",
    options: [
      "You risk $3 to make $1",
      "You risk $1 to target $3",
      "Win rate must be 75%",
      "Leverage is 3x",
    ],
    correctIndex: 1,
    explain: "Reward is three times the defined risk unit (R).",
  },
  {
    id: "rq-06",
    prompt: "Higher leverage primarily:",
    options: [
      "Guarantees higher profits",
      "Moves liquidation closer and amplifies mistakes",
      "Removes the need for a stop",
      "Improves win rate",
    ],
    correctIndex: 1,
    explain: "Leverage shrinks the distance to liquidation; it does not create edge.",
  },
  {
    id: "rq-07",
    prompt: "Even with a 60% win rate, losing streaks:",
    options: [
      "Are impossible over 100 trades",
      "Still occur and must be sized for",
      "Only happen to beginners",
      "Mean the strategy is broken",
    ],
    correctIndex: 1,
    explain: "Variance produces streaks. Risk sizing must survive the bad sequences.",
  },
  {
    id: "rq-08",
    prompt: "Expectancy measures:",
    options: [
      "How many trades you take",
      "Average expected value per trade",
      "Maximum leverage allowed",
      "Your last week's P&L only",
    ],
    correctIndex: 1,
    explain: "E = (Win% × Avg Win) − (Loss% × Avg Loss). Positive expectancy is the long-run engine.",
  },
  {
    id: "rq-09",
    prompt: "Full Kelly sizing for beginners is usually:",
    options: [
      "Ideal because it maximizes growth",
      "Too aggressive due to estimation error and drawdowns",
      "Required by exchanges",
      "The same as 1% fixed risk",
    ],
    correctIndex: 1,
    explain: "Kelly assumes perfect edge estimates. Half/quarter Kelly or fixed 0.5–1% is safer.",
  },
  {
    id: "rq-10",
    prompt: "A sensible daily loss limit exists to:",
    options: [
      "Increase trade frequency",
      "Stop emotional compounding after a bad start",
      "Force revenge trades before close",
      "Unlock higher leverage",
    ],
    correctIndex: 1,
    explain: "Daily caps protect psychology and capital when variance clusters.",
  },
  {
    id: "rq-11",
    prompt: "Revenge trading typically looks like:",
    options: [
      "Waiting for the next A+ setup",
      "Immediately re-entering larger to 'get it back'",
      "Journaling the loss calmly",
      "Reducing size after a loss",
    ],
    correctIndex: 1,
    explain: "Revenge trading substitutes emotion for process and often blows risk limits.",
  },
  {
    id: "rq-12",
    prompt: "If stop distance doubles and dollar risk stays fixed, position size should:",
    options: ["Double", "Halve", "Stay the same", "Go to max leverage"],
    correctIndex: 1,
    explain: "Size = risk ÷ distance. Wider stop → smaller size for the same dollar risk.",
  },
  {
    id: "rq-13",
    prompt: "Risking 10% per trade through 20 losses leaves roughly:",
    options: ["~90% of capital", "~50% of capital", "~12% of capital", "~0% of capital"],
    correctIndex: 2,
    explain: "Compounding: (0.9)^20 ≈ 12%. Large risk % destroys accounts in streaks.",
  },
  {
    id: "rq-14",
    prompt: "Positive expectancy with a low win rate is possible when:",
    options: [
      "Average wins are much larger than average losses",
      "You use 100x leverage",
      "You never use stops",
      "You trade every candle",
    ],
    correctIndex: 0,
    explain: "Many trend systems win less than half the time but pay more than 1R on winners.",
  },
  {
    id: "rq-15",
    prompt: "Capital preservation matters because losses and gains are:",
    options: [
      "Symmetric — −20% needs +20%",
      "Asymmetric — recovery requires a larger percentage gain",
      "Irrelevant if leverage is high",
      "Only important for stocks",
    ],
    correctIndex: 1,
    explain: "Percentage math is asymmetric. Small permanent losses are easier to recover.",
  },
  {
    id: "rq-16",
    prompt: "A max daily trade count helps mainly by:",
    options: [
      "Raising fees for the exchange",
      "Forcing selectivity and limiting tilt volume",
      "Increasing average R automatically",
      "Removing the need for stops",
    ],
    correctIndex: 1,
    explain: "Fewer planned trades reduce overtrading and protect decision quality.",
  },
  {
    id: "rq-17",
    prompt: "Liquidation risk rises fastest when you:",
    options: [
      "Tighten risk % and widen stops thoughtfully",
      "Raise leverage while keeping a tight invalidation",
      "Reduce size after wins",
      "Trade with 1x and defined risk",
    ],
    correctIndex: 1,
    explain: "High leverage + tight market structure = liquidation can hit before your thesis stop.",
  },
  {
    id: "rq-18",
    prompt: "Monte Carlo simulation in trading education is used to:",
    options: [
      "Predict the exact next candle",
      "Explore distribution of outcomes under an edge assumption",
      "Replace backtests entirely",
      "Set exchange funding rates",
    ],
    correctIndex: 1,
    explain: "It shows paths and variance — not a crystal ball for the next trade.",
  },
  {
    id: "rq-19",
    prompt: "The break-even win rate for 1:2 R:R is approximately:",
    options: ["50%", "33%", "67%", "25%"],
    correctIndex: 1,
    explain: "Break-even ≈ 1 / (1 + RR) → 1/3 ≈ 33% when average loss is 1R and win is 2R.",
  },
  {
    id: "rq-20",
    prompt: "Which mindset best matches professional risk management?",
    options: [
      "I must make it back today",
      "Protect capital; let a positive edge compound over many trades",
      "Double size until I'm green",
      "Ignore drawdowns if the thesis is strong",
    ],
    correctIndex: 1,
    explain: "Professionals optimize survival and process. Profit is a byproduct of edge × time.",
  },
];

/** Fisher–Yates shuffle (pure) — returns a new array. */
export function shuffleQuiz<T>(items: readonly T[], seed = Date.now()): T[] {
  const arr = [...items];
  let t = seed >>> 0;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    const j = ((r ^ (r >>> 14)) >>> 0) % (i + 1);
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}

export function scoreQuiz(correctCount: number, total: number): number {
  if (total <= 0) return 0;
  return correctCount / total;
}
