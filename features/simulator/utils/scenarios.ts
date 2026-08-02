import type { Scenario, ScenarioSkillCategory } from "@/features/simulator/types/scenario";

/**
 * Seeded practice scenarios. Seeds are fixed so every trader who picks a
 * scenario sees the exact same candle series — fair comparison, reproducible
 * lesson bridges. `skillCategory` powers the scenario library filter and
 * loosely maps to curriculum levels 2, 6, 7, and 8.
 */
export const SIMULATOR_SCENARIOS: Scenario[] = [
  {
    id: "trend-continuation",
    title: "Trend Continuation",
    description:
      "A clean uptrend is underway. Practice entering on continuation signals instead of chasing every green candle.",
    skillFocus: "Trend-following entries with disciplined risk",
    skillCategory: "entries",
    seed: 101,
    startingEquity: 10_000,
    maxDailyLossPercent: 3,
    maxRiskPercent: 1,
  },
  {
    id: "range-fade",
    title: "Range Fade",
    description:
      "Price is chopping between well-defined support and resistance. Practice fading extremes with tight invalidation.",
    skillFocus: "Range boundaries and mean-reversion entries",
    skillCategory: "entries",
    seed: 202,
    startingEquity: 10_000,
    maxDailyLossPercent: 3,
    maxRiskPercent: 1,
  },
  {
    id: "stop-hunt-drill",
    title: "Stop Hunt Drill",
    description:
      "A liquidity sweep tests the obvious stop level before reversing hard. Practice recognizing the trap before it triggers you.",
    skillFocus: "Liquidity pools and avoiding predictable stop placement",
    skillCategory: "structure",
    seed: 303,
    startingEquity: 10_000,
    maxDailyLossPercent: 2,
    maxRiskPercent: 0.75,
  },
  {
    id: "breakout-follow-through",
    title: "Breakout Follow-Through",
    description:
      "Resistance finally gives way on expanding range. Practice entering the breakout itself instead of the retest, and sizing for the wider stop it demands.",
    skillFocus: "Breakout entries with volume-backed conviction",
    skillCategory: "entries",
    seed: 404,
    startingEquity: 10_000,
    maxDailyLossPercent: 3,
    maxRiskPercent: 1,
  },
  {
    id: "retest-confirmation",
    title: "Retest Confirmation",
    description:
      "Price breaks a level, pulls back to retest it as new support, and holds. Practice waiting for the retest instead of chasing the initial break.",
    skillFocus: "Retest entries and patience after a breakout",
    skillCategory: "entries",
    seed: 505,
    startingEquity: 10_000,
    maxDailyLossPercent: 3,
    maxRiskPercent: 1,
  },
  {
    id: "tight-risk-drill",
    title: "Tight Risk Drill",
    description:
      "A choppy, wick-heavy session with a strict 0.5% max risk. Practice sizing precisely so a stop-out never threatens the account.",
    skillFocus: "Position sizing precision under a hard risk cap",
    skillCategory: "risk",
    seed: 606,
    startingEquity: 10_000,
    maxDailyLossPercent: 2,
    maxRiskPercent: 0.5,
  },
  {
    id: "reward-ratio-lab",
    title: "Reward Ratio Lab",
    description:
      "A trending session with clear swing targets. Practice setting take-profits that keep your realized reward-to-risk above 2:1.",
    skillFocus: "Risk-reward planning before entry",
    skillCategory: "risk",
    seed: 707,
    startingEquity: 10_000,
    maxDailyLossPercent: 3,
    maxRiskPercent: 1,
  },
  {
    id: "max-loss-lockout",
    title: "Max Loss Lockout",
    description:
      "A rough session with a low daily loss cap. Practice recognizing when to stop trading for the day instead of trying to \"win it back\".",
    skillFocus: "Respecting the daily loss limit once it's near",
    skillCategory: "risk",
    seed: 808,
    startingEquity: 10_000,
    maxDailyLossPercent: 1.5,
    maxRiskPercent: 0.5,
  },
  {
    id: "revenge-trade-trap",
    title: "Revenge Trade Trap",
    description:
      "A stop-out is immediately followed by a tempting, low-quality setup. Practice recognizing the urge to re-enter without a fresh plan.",
    skillFocus: "Catching the revenge re-entry impulse after a loss",
    skillCategory: "psychology",
    seed: 909,
    startingEquity: 10_000,
    maxDailyLossPercent: 3,
    maxRiskPercent: 1,
  },
  {
    id: "fomo-chase",
    title: "FOMO Chase",
    description:
      "A sharp, already-extended move tempts a late entry. Practice waiting for your setup instead of chasing a candle that's already gone.",
    skillFocus: "Resisting FOMO entries on extended moves",
    skillCategory: "psychology",
    seed: 1010,
    startingEquity: 10_000,
    maxDailyLossPercent: 3,
    maxRiskPercent: 1,
  },
  {
    id: "fear-greed-swing",
    title: "Fear & Greed Swing",
    description:
      "Sentiment swings hard between panic and euphoria across the session. Practice sizing and holding trades the same way regardless of how the last candle felt.",
    skillFocus: "Keeping process constant through emotional extremes",
    skillCategory: "psychology",
    seed: 1111,
    startingEquity: 10_000,
    maxDailyLossPercent: 3,
    maxRiskPercent: 1,
  },
];

export const SCENARIO_SKILL_CATEGORIES: { value: ScenarioSkillCategory; label: string }[] = [
  { value: "structure", label: "Structure" },
  { value: "entries", label: "Entries" },
  { value: "risk", label: "Risk" },
  { value: "psychology", label: "Psychology" },
];

export function getScenario(id: string): Scenario | undefined {
  return SIMULATOR_SCENARIOS.find((scenario) => scenario.id === id);
}

export function getScenariosByCategory(category: ScenarioSkillCategory): Scenario[] {
  return SIMULATOR_SCENARIOS.filter((scenario) => scenario.skillCategory === category);
}
