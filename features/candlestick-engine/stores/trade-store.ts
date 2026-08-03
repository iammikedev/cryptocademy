import { create } from "zustand";

import type { OpenPosition, TradeMetrics } from "../types/trade";

interface TradeStoreState extends TradeMetrics {
  setMetrics: (metrics: TradeMetrics) => void;
  openLong: () => void;
  openShort: () => void;
  close: () => void;
  updateSl: (stopLoss: number | null) => void;
  updateTp: (takeProfit: number | null) => void;
  reset: () => void;
}

const INITIAL: TradeMetrics = {
  pnl: 0,
  rr: null,
  risk: null,
  winRate: 0,
  drawdown: 0,
  openPosition: null,
};

export const useTradeStore = create<TradeStoreState>((set, get) => ({
  ...INITIAL,
  setMetrics: (metrics) => set({ ...metrics }),
  openLong: () => {
    const position = get().openPosition;
    if (position?.side === "long") return;
    set({
      openPosition: {
        side: "long",
        entryPrice: 0,
        entryIndex: 0,
        entryTime: 0,
        size: 1,
        stopLoss: null,
        takeProfit: null,
        riskPercent: null,
      } satisfies OpenPosition,
    });
  },
  openShort: () => {
    const position = get().openPosition;
    if (position?.side === "short") return;
    set({
      openPosition: {
        side: "short",
        entryPrice: 0,
        entryIndex: 0,
        entryTime: 0,
        size: 1,
        stopLoss: null,
        takeProfit: null,
        riskPercent: null,
      } satisfies OpenPosition,
    });
  },
  close: () => set({ openPosition: null }),
  updateSl: (stopLoss) => {
    const position = get().openPosition;
    if (!position) return;
    set({ openPosition: { ...position, stopLoss } });
  },
  updateTp: (takeProfit) => {
    const position = get().openPosition;
    if (!position) return;
    set({ openPosition: { ...position, takeProfit } });
  },
  reset: () => set({ ...INITIAL }),
}));
