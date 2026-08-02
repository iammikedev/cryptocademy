"use client";

import { useMemo, useState, useTransition } from "react";

import type { MonteCarloResult } from "@/types/risk";

import { runProbabilitySimulation } from "@/lib/academy/risk/simulations";

interface UseRiskSimulationParams {
  winRate: number;
  rewardRisk: number;
  tradeCount: number;
  riskPercent?: number;
}

/** Memoized Monte Carlo runs with transition-friendly reseed. */
export function useRiskSimulation(params: UseRiskSimulationParams): {
  result: MonteCarloResult;
  pending: boolean;
  reseeds: () => void;
} {
  const [seed, setSeed] = useState(() => Date.now());
  const [pending, startTransition] = useTransition();

  const result = useMemo(
    () =>
      runProbabilitySimulation({
        winRate: params.winRate,
        rewardRisk: params.rewardRisk,
        tradeCount: params.tradeCount,
        riskPercent: params.riskPercent ?? 1,
        seed,
      }),
    [params.winRate, params.rewardRisk, params.tradeCount, params.riskPercent, seed],
  );

  const reseeds = () => {
    startTransition(() => setSeed(Date.now()));
  };

  return { result, pending, reseeds };
}
