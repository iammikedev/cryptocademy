import { create } from "zustand";

import type { EngineCandle } from "../types/candle";
import type { MarketBias } from "../types/market-structure";
import type { VolumeBucket } from "../types/playback";

interface TradingStoreState {
  currentPrice: number;
  currentCandle: EngineCandle | null;
  bias: MarketBias;
  volumeProfile: VolumeBucket[];
  scenarioProgressPercent: number;
  setSnapshot: (snapshot: {
    currentPrice: number;
    currentCandle: EngineCandle | null;
    bias: MarketBias;
    volumeProfile: VolumeBucket[];
    scenarioProgressPercent: number;
  }) => void;
  reset: () => void;
}

export const useTradingStore = create<TradingStoreState>((set) => ({
  currentPrice: 0,
  currentCandle: null,
  bias: "range",
  volumeProfile: [],
  scenarioProgressPercent: 0,
  setSnapshot: (snapshot) => set(snapshot),
  reset: () =>
    set({
      currentPrice: 0,
      currentCandle: null,
      bias: "range",
      volumeProfile: [],
      scenarioProgressPercent: 0,
    }),
}));
