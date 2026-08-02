"use client";

import { useTradingEngine } from "./use-trading-engine";

export function useMarketStructure() {
  const { snapshot } = useTradingEngine();
  const structure = snapshot?.structure;

  return {
    swings: structure?.swings ?? [],
    labeled: structure?.structure ?? [],
    bias: structure?.bias ?? "range",
    lastSwingHigh: structure?.lastSwingHigh ?? null,
    lastSwingLow: structure?.lastSwingLow ?? null,
  };
}
