/**
 * Pure risk-management formulas for the Risk Management Academy.
 * Keep all math here — UI components must not embed calculation logic.
 */

import type {
  DrawdownPoint,
  ExpectancyInput,
  ExpectancyResult,
  KellyInput,
  KellyResult,
  LiquidationSnapshot,
  LosingStreakStats,
  MonteCarloResult,
  MonteCarloTrade,
  PositionSizeInput,
  PositionSizeResult,
  RecoveryRow,
  RiskBudgetInput,
  RiskBudgetResult,
} from "@/types/risk";

/** Gain required to recover from a percentage loss: loss / (1 - loss). */
export function requiredRecoveryGain(lossPercent: number): number {
  if (lossPercent <= 0) return 0;
  if (lossPercent >= 100) return Number.POSITIVE_INFINITY;
  const loss = lossPercent / 100;
  return (loss / (1 - loss)) * 100;
}

export function buildRecoveryTable(lossPercents: readonly number[]): RecoveryRow[] {
  return lossPercents.map((lossPercent) => ({
    lossPercent,
    neededGainPercent: requiredRecoveryGain(lossPercent),
  }));
}

export function remainingAfterLoss(startBalance: number, lossPercent: number): number {
  return startBalance * (1 - lossPercent / 100);
}

/**
 * Futures-style position sizing from account risk % and stop distance.
 * Liquidation estimate uses simplified isolated-margin distance ≈ 1/leverage.
 */
export function calculatePositionSize(input: PositionSizeInput): PositionSizeResult {
  const {
    accountBalance,
    riskPercent,
    entryPrice,
    stopPrice,
    leverage,
    contractSize = 1,
  } = input;

  const dollarRisk = accountBalance * (riskPercent / 100);
  const riskDistance = Math.abs(entryPrice - stopPrice);
  const isValid =
    accountBalance > 0 &&
    riskPercent > 0 &&
    entryPrice > 0 &&
    riskDistance > 0 &&
    leverage > 0;

  if (!isValid) {
    return {
      dollarRisk,
      riskDistance,
      positionSize: 0,
      contracts: 0,
      liquidationEstimate: 0,
      marginUsed: 0,
      notional: 0,
      isValid: false,
    };
  }

  const positionSize = dollarRisk / riskDistance;
  const contracts = positionSize / contractSize;
  const notional = positionSize * entryPrice;
  const marginUsed = notional / leverage;
  const isLong = entryPrice > stopPrice;
  const liqDistance = entryPrice / leverage;
  const liquidationEstimate = isLong ? entryPrice - liqDistance : entryPrice + liqDistance;

  return {
    dollarRisk,
    riskDistance,
    positionSize,
    contracts,
    liquidationEstimate,
    marginUsed,
    notional,
    isValid: true,
  };
}

export function calculateRiskBudget(input: RiskBudgetInput): RiskBudgetResult {
  const {
    balance,
    riskPercent,
    tradesPerDay,
    maxDailyLossPercent,
    winRate,
    expectedRr,
  } = input;

  const perTradeRisk = balance * (riskPercent / 100);
  const maxDailyRisk = balance * (maxDailyLossPercent / 100);
  const capitalAtRisk = perTradeRisk * tradesPerDay;
  const weeklyRisk = maxDailyRisk * 5;
  const monthlyRisk = maxDailyRisk * 21;
  const maxTradesFromDailyCap =
    perTradeRisk > 0 ? Math.floor(maxDailyRisk / perTradeRisk) : 0;

  const p = clamp01(winRate / 100);
  const expectedDailyEdge =
    tradesPerDay * perTradeRisk * (p * expectedRr - (1 - p));

  return {
    maxDailyRisk,
    weeklyRisk,
    monthlyRisk,
    capitalAtRisk,
    maxTradesFromDailyCap,
    expectedDailyEdge,
  };
}

/** Reward:risk visual helper — reward box height relative to risk. */
export function rrBoxHeights(ratio: number): { risk: number; reward: number } {
  const safe = Math.max(ratio, 0.25);
  const total = 1 + safe;
  return {
    risk: 1 / total,
    reward: safe / total,
  };
}

/**
 * Expectancy in dollars (or account units) and in R-multiples.
 * E = (Win% × Avg Win) − (Loss% × Avg Loss)
 * E(R) = (Win% × Avg RR) − (Loss% × 1)
 */
export function calculateExpectancy(input: ExpectancyInput): ExpectancyResult {
  const winRate = clamp01(input.winRate / 100);
  const lossRate = 1 - winRate;
  const averageWin = Math.max(0, input.averageWin);
  const averageLoss = Math.max(0, input.averageLoss);
  const averageRr = Math.max(0, input.averageRr);

  const expectancy = winRate * averageWin - lossRate * averageLoss;
  const expectancyR = winRate * averageRr - lossRate * 1;
  const breakEvenWinRate =
    averageRr + 1 > 0 ? (1 / (averageRr + 1)) * 100 : 100;

  return {
    expectancy,
    expectancyR,
    breakEvenWinRate,
    isPositive: expectancy > 0,
  };
}

/**
 * Kelly fraction for a binary edge with payoff b (reward/risk).
 * f* = (bp − q) / b where q = 1 − p
 */
export function calculateKelly(input: KellyInput): KellyResult {
  const p = clamp01(input.winRate / 100);
  const b = input.rewardRisk;
  const q = 1 - p;

  if (b <= 0) {
    return {
      fullKelly: 0,
      halfKelly: 0,
      quarterKelly: 0,
      recommended: 0,
      isValid: false,
    };
  }

  const full = (b * p - q) / b;
  const fullKelly = Math.max(0, full) * 100;
  const halfKelly = fullKelly / 2;
  const quarterKelly = fullKelly / 4;
  // Beginners: prefer fixed 0.5–1% risk, never full Kelly.
  const recommended = Math.min(1, halfKelly > 0 ? Math.min(halfKelly, 1) : 0.5);

  return {
    fullKelly,
    halfKelly,
    quarterKelly,
    recommended,
    isValid: full > 0,
  };
}

export function simulateMonteCarlo(options: {
  startingEquity: number;
  winRate: number;
  rewardRisk: number;
  tradeCount: number;
  riskPercent: number;
  seed?: number;
}): MonteCarloResult {
  const {
    startingEquity,
    winRate,
    rewardRisk,
    tradeCount,
    riskPercent,
    seed = Date.now(),
  } = options;

  const rng = mulberry32(seed >>> 0);
  const p = clamp01(winRate / 100);
  const riskFrac = riskPercent / 100;

  let equity = startingEquity;
  let peak = startingEquity;
  let maxDrawdownPercent = 0;
  let wins = 0;
  let losses = 0;

  const trades: MonteCarloTrade[] = [];
  const equityCurve: number[] = [equity];

  for (let i = 0; i < tradeCount; i += 1) {
    const won = rng() < p;
    const rMultiple = won ? rewardRisk : -1;
    const riskAmount = equity * riskFrac;
    equity = Math.max(0, equity + riskAmount * rMultiple);

    if (won) wins += 1;
    else losses += 1;

    peak = Math.max(peak, equity);
    if (peak > 0) {
      const dd = ((peak - equity) / peak) * 100;
      maxDrawdownPercent = Math.max(maxDrawdownPercent, dd);
    }

    trades.push({ index: i + 1, won, rMultiple, equity });
    equityCurve.push(equity);
  }

  const expectedGrowthPercent =
    startingEquity > 0 ? ((equity - startingEquity) / startingEquity) * 100 : 0;

  return {
    trades,
    equityCurve,
    wins,
    losses,
    finalEquity: equity,
    maxDrawdownPercent,
    expectedGrowthPercent,
  };
}

/** Theoretical + sampled losing-streak statistics for a given win rate. */
export function calculateLosingStreakStats(
  winRate: number,
  sampleRuns = 200,
  tradesPerRun = 100,
  seed = Date.now(),
): LosingStreakStats {
  const pWin = clamp01(winRate / 100);
  const pLoss = 1 - pWin;
  const expectedStreak = pLoss > 0 && pLoss < 1 ? pLoss / pWin : pLoss === 1 ? tradesPerRun : 0;

  const rng = mulberry32(seed >>> 0);
  const sampleStreaks: number[] = [];
  let sampleMaxStreak = 0;

  for (let run = 0; run < sampleRuns; run += 1) {
    let streak = 0;
    let max = 0;
    for (let t = 0; t < tradesPerRun; t += 1) {
      if (rng() >= pWin) {
        streak += 1;
        max = Math.max(max, streak);
      } else {
        streak = 0;
      }
    }
    sampleStreaks.push(max);
    sampleMaxStreak = Math.max(sampleMaxStreak, max);
  }

  return {
    winRate,
    expectedStreak,
    pStreak5: probabilityOfStreak(pLoss, 5, tradesPerRun),
    pStreak7: probabilityOfStreak(pLoss, 7, tradesPerRun),
    pStreak10: probabilityOfStreak(pLoss, 10, tradesPerRun),
    sampleMaxStreak,
    sampleStreaks,
  };
}

/** Compound drawdown from consecutive losers at a fixed risk %. */
export function simulateDrawdown(
  startingEquity: number,
  riskPercent: number,
  losingTrades: number,
): DrawdownPoint[] {
  const points: DrawdownPoint[] = [{ trade: 0, equity: startingEquity, drawdownPercent: 0 }];
  let equity = startingEquity;

  for (let i = 1; i <= losingTrades; i += 1) {
    equity *= 1 - riskPercent / 100;
    const drawdownPercent = ((startingEquity - equity) / startingEquity) * 100;
    points.push({ trade: i, equity, drawdownPercent });
  }

  return points;
}

export function calculateLiquidationSnapshot(leverage: number): LiquidationSnapshot {
  const safeLeverage = Math.max(1, leverage);
  const marginPercent = (1 / safeLeverage) * 100;
  const liquidationDistancePercent = marginPercent;
  let riskLevel: LiquidationSnapshot["riskLevel"] = "low";
  if (safeLeverage >= 50) riskLevel = "extreme";
  else if (safeLeverage >= 20) riskLevel = "high";
  else if (safeLeverage >= 5) riskLevel = "moderate";

  return {
    leverage: safeLeverage,
    marginPercent,
    liquidationDistancePercent,
    riskLevel,
  };
}

export function formatUsd(value: number, digits = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}

export function formatPercent(value: number, digits = 1): string {
  return `${value.toFixed(digits)}%`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clamp01(value: number): number {
  return clamp(value, 0, 1);
}

/** Approximate P(at least one streak of `k` losses in `n` trials). */
function probabilityOfStreak(pLoss: number, k: number, n: number): number {
  if (pLoss <= 0) return 0;
  if (pLoss >= 1) return 1;
  // Conservative approximation via expected number of streak windows.
  const windows = Math.max(0, n - k + 1);
  const expected = windows * pLoss ** k;
  return clamp01(1 - Math.exp(-expected)) * 100;
}

/** Deterministic PRNG for reproducible-yet-varied Monte Carlo runs. */
function mulberry32(seed: number): () => number {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
