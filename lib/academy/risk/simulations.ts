/**
 * Simulation helpers for Risk Management Academy interactive labs.
 * Thin orchestration over pure calculations — no UI imports.
 */

import type { DrawdownPoint, LosingStreakStats, MonteCarloResult } from "@/types/risk";

import {
  calculateLosingStreakStats,
  calculateLiquidationSnapshot,
  simulateDrawdown,
  simulateMonteCarlo,
} from "./calculations";
import { STARTING_BALANCE } from "./constants";

export function runProbabilitySimulation(params: {
  winRate: number;
  rewardRisk: number;
  tradeCount: number;
  riskPercent?: number;
  startingEquity?: number;
  seed?: number;
}): MonteCarloResult {
  return simulateMonteCarlo({
    startingEquity: params.startingEquity ?? STARTING_BALANCE,
    winRate: params.winRate,
    rewardRisk: params.rewardRisk,
    tradeCount: params.tradeCount,
    riskPercent: params.riskPercent ?? 1,
    seed: params.seed,
  });
}

export function runLosingStreakLab(winRate: number, seed?: number): LosingStreakStats {
  return calculateLosingStreakStats(winRate, 200, 100, seed ?? Date.now());
}

export function runDrawdownLab(
  riskPercent: number,
  losingTrades = 20,
  startingEquity = STARTING_BALANCE,
): DrawdownPoint[] {
  return simulateDrawdown(startingEquity, riskPercent, losingTrades);
}

export function runLeverageLab(leverage: number) {
  return calculateLiquidationSnapshot(leverage);
}

/** Sample equity path for hero ambient animation. */
export function generateHeroEquityPath(points = 48, seed = 42): number[] {
  let t = seed >>> 0;
  const rng = () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };

  let equity = 100;
  const path: number[] = [equity];
  for (let i = 1; i < points; i += 1) {
    const drift = 0.35;
    const shock = (rng() - 0.45) * 4;
    equity = Math.max(40, equity + drift + shock);
    path.push(equity);
  }
  return path;
}

export function equityPathToPolyline(
  values: readonly number[],
  width: number,
  height: number,
  padding = 8,
): string {
  if (values.length === 0) return "";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(max - min, 1);
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;

  return values
    .map((v, i) => {
      const x = padding + (i / Math.max(values.length - 1, 1)) * innerW;
      const y = padding + (1 - (v - min) / span) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}
