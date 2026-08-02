import type { DailyRule, PsychologyCard, RecoveryRow, RiskSectionMeta } from "@/types/risk";

import { buildRecoveryTable } from "./calculations";

export const RISK_THEME = {
  background: "#07090D",
  card: "#10151C",
  accent: "#4ADE80",
  danger: "#EF4444",
  warning: "#FACC15",
  blue: "#3B82F6",
} as const;

export const RISK_SECTIONS: readonly RiskSectionMeta[] = [
  { id: "hero", title: "Risk Management Academy", shortTitle: "Hero" },
  { id: "capital-preservation", title: "Capital Preservation", shortTitle: "Capital" },
  { id: "position-size", title: "Position Size Calculator", shortTitle: "Size" },
  { id: "risk-calculator", title: "Risk Calculator", shortTitle: "Budget" },
  { id: "risk-reward", title: "Risk Reward Visualizer", shortTitle: "R:R" },
  { id: "probability", title: "Probability Simulator", shortTitle: "Monte Carlo" },
  { id: "losing-streak", title: "Losing Streak Simulator", shortTitle: "Streaks" },
  { id: "drawdown", title: "Drawdown Simulator", shortTitle: "Drawdown" },
  { id: "leverage", title: "Leverage Simulator", shortTitle: "Leverage" },
  { id: "psychology", title: "Trading Psychology", shortTitle: "Mind" },
  { id: "daily-rules", title: "Daily Risk Rules", shortTitle: "Rules" },
  { id: "expectancy", title: "Trade Expectancy", shortTitle: "Edge" },
  { id: "kelly", title: "Kelly Criterion", shortTitle: "Kelly" },
  { id: "quiz", title: "Risk Quiz", shortTitle: "Quiz" },
  { id: "summary", title: "Final Summary", shortTitle: "Summary" },
] as const;

export const STARTING_BALANCE = 10_000;

export const LOSS_SCENARIOS = [
  { id: "a", label: "Scenario A", lossPercent: 10 },
  { id: "b", label: "Scenario B", lossPercent: 50 },
  { id: "c", label: "Scenario C", lossPercent: 80 },
] as const;

export const RECOVERY_LOSS_PERCENTS = [10, 20, 30, 40, 50, 60, 70, 80, 90] as const;

export const RECOVERY_TABLE: RecoveryRow[] = buildRecoveryTable(RECOVERY_LOSS_PERCENTS);

export const RR_PRESETS = [1, 2, 3, 5] as const;

export const TRADE_COUNT_PRESETS = [100, 500, 1000] as const;

export const DRAWDOWN_RISK_PRESETS = [1, 2, 5, 10] as const;

export const LEVERAGE_PRESETS = [1, 2, 3, 5, 10, 20, 50, 100] as const;

export const DEFAULT_POSITION = {
  accountBalance: 10_000,
  riskPercent: 1,
  entryPrice: 50_000,
  stopPrice: 49_000,
  leverage: 10,
} as const;

export const DEFAULT_RISK_BUDGET = {
  balance: 10_000,
  riskPercent: 1,
  tradesPerDay: 3,
  maxDailyLossPercent: 3,
  winRate: 45,
  expectedRr: 2,
} as const;

export const DEFAULT_EXPECTANCY = {
  winRate: 45,
  averageWin: 200,
  averageLoss: 100,
  averageRr: 2,
} as const;

export const DEFAULT_KELLY = {
  winRate: 45,
  rewardRisk: 2,
} as const;

export const PSYCHOLOGY_CARDS: readonly PsychologyCard[] = [
  {
    id: "fear",
    title: "Fear",
    icon: "fear",
    symptoms: ["Cutting winners early", "Skipping valid setups", "Moving stops closer"],
    cause: "Over-weighting the pain of the last loss relative to the edge of the next trade.",
    recovery: "Pre-commit size and stop. Journal the setup quality — not the outcome.",
  },
  {
    id: "greed",
    title: "Greed",
    icon: "greed",
    symptoms: ["Oversizing after wins", "Chasing entries", "Removing take-profits"],
    cause: "Mistaking a hot streak for skill and believing more risk equals more profit.",
    recovery: "Cap risk per trade. Withdraw or bank a slice of profits on schedule.",
  },
  {
    id: "hope",
    title: "Hope",
    icon: "hope",
    symptoms: ["Holding losers past the stop", "Averaging down", "Ignoring invalidation"],
    cause: "Refusing to accept that a thesis is wrong once capital is already at risk.",
    recovery: "Hard stops only. If invalidated, exit — hope is not a risk plan.",
  },
  {
    id: "fomo",
    title: "FOMO",
    icon: "fomo",
    symptoms: ["Late entries", "Market orders into spikes", "Abandoning the plan"],
    cause: "Social proof and green candles creating urgency without an edge.",
    recovery: "If you missed it, wait for the next A+ setup. There is always another trade.",
  },
  {
    id: "revenge",
    title: "Revenge Trading",
    icon: "revenge",
    symptoms: ["Immediate re-entry after a loss", "Doubling size", "Switching timeframe randomly"],
    cause: "Trying to earn back losses emotionally instead of probabilistically.",
    recovery: "Stop after N losses. Walk away. Next session starts at base risk.",
  },
  {
    id: "tilt",
    title: "Tilt",
    icon: "tilt",
    symptoms: ["Rage clicks", "Rule violations stacking", "Tunnel vision on P&L"],
    cause: "Cognitive overload after volatility or a losing sequence.",
    recovery: "Kill switch: flat and done for the day. Review only after cool-down.",
  },
] as const;

export const DAILY_RISK_RULES: readonly DailyRule[] = [
  {
    id: "max-trades",
    label: "Max 3 trades",
    description: "Quality over quantity — protect decision energy.",
  },
  {
    id: "stop-losses",
    label: "Stop after 2 losses",
    description: "Cut the session before tilt compounds damage.",
  },
  {
    id: "risk-one",
    label: "Risk only 1%",
    description: "Fixed fractional risk keeps drawdowns survivable.",
  },
  {
    id: "no-revenge",
    label: "No revenge trading",
    description: "Losses are data, not a debt you must collect today.",
  },
  {
    id: "no-lev-up",
    label: "Don't increase leverage",
    description: "Leverage changes after losses are usually emotional.",
  },
  {
    id: "predefine",
    label: "Predefine stop & target",
    description: "No trade without invalidation and a measured R:R.",
  },
] as const;

export const QUIZ_PASS_THRESHOLD = 0.7;

export const RECOMMENDED_DAILY_RISK = 1;
export const RECOMMENDED_MAX_TRADES = 3;
