import { create } from "zustand";

import type { Candle } from "@/features/chart/types/candle";
import { generateCandles } from "@/features/chart/utils/generate-candles";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import { getScenario } from "@/features/simulator/utils/scenarios";
import {
  calculatePnl,
  calculateRiskPercent,
  calculateUnrealizedPnl,
  isStopMovedAway,
} from "@/features/simulator/utils/trade-math";
import type {
  ClosedTrade,
  OrderSide,
  PendingPlan,
  Position,
  Scenario,
  SimulatorStatus,
} from "@/features/simulator/types";
import { computeProcessScore, type MistakeTag } from "@/shared/scoring";

const EMPTY_PLAN: PendingPlan = { bias: null, invalidation: null, riskPercent: null };

function addMistake(mistakes: MistakeTag[], tag: MistakeTag): MistakeTag[] {
  return mistakes.includes(tag) ? mistakes : [...mistakes, tag];
}

function hasCompletePlan(plan: PendingPlan): boolean {
  return plan.bias !== null && plan.invalidation !== null && plan.riskPercent !== null;
}

interface SimulatorState {
  scenario: Scenario | null;
  candles: Candle[];
  equity: number;
  dailyPnl: number;
  unrealizedPnl: number;
  openPosition: Position | null;
  pendingPlan: PendingPlan;
  status: SimulatorStatus;
  closedTrades: ClosedTrade[];
  mistakes: MistakeTag[];
  lastClosedTrade: ClosedTrade | null;

  loadScenario: (scenarioId: string) => void;
  setPlan: (plan: Partial<PendingPlan>) => void;
  openTrade: (
    side: OrderSide,
    entry: number,
    stop: number | null,
    takeProfit: number | null,
    size: number,
  ) => void;
  updateStop: (stop: number | null) => void;
  updateTakeProfit: (takeProfit: number | null) => void;
  partialExit: (percent: number) => void;
  closePosition: (exitPrice?: number) => void;
  markToMarket: () => void;
  checkDailyLossHalt: () => void;
  reset: () => void;
}

const INITIAL_STATE = {
  scenario: null,
  candles: [],
  equity: 0,
  dailyPnl: 0,
  unrealizedPnl: 0,
  openPosition: null,
  pendingPlan: EMPTY_PLAN,
  status: "idle" as SimulatorStatus,
  closedTrades: [],
  mistakes: [],
  lastClosedTrade: null,
};

let tradeIdCounter = 0;
function nextTradeId(): string {
  tradeIdCounter += 1;
  return `trade-${tradeIdCounter}-${Date.now()}`;
}

export const useSimulatorStore = create<SimulatorState>((set, get) => ({
  ...INITIAL_STATE,

  loadScenario: (scenarioId) => {
    const scenario = getScenario(scenarioId);
    if (!scenario) return;

    set({
      ...INITIAL_STATE,
      scenario,
      candles: generateCandles({ count: 140, seed: scenario.seed }),
      equity: scenario.startingEquity,
      status: "planning",
    });
  },

  setPlan: (plan) => {
    set((state) => ({
      pendingPlan: { ...state.pendingPlan, ...plan },
    }));
  },

  openTrade: (side, entry, stop, takeProfit, size) => {
    const state = get();
    if (!state.scenario || state.status === "halted") {
      if (state.status === "halted") {
        set({ mistakes: addMistake(state.mistakes, "ignored-daily-limit") });
      }
      return;
    }

    const riskPercent = calculateRiskPercent(entry, stop, size, state.equity);
    let mistakes = state.mistakes;

    if (stop === null) {
      mistakes = addMistake(mistakes, "no-stop");
    } else if (riskPercent > state.scenario.maxRiskPercent) {
      mistakes = addMistake(mistakes, "oversized");
    }

    const position: Position = {
      id: nextTradeId(),
      side,
      entry,
      stop,
      takeProfit,
      size,
      riskPercent,
      openedAt: Date.now(),
    };

    set({ openPosition: position, mistakes, status: "trading" });
    useProgressStore.getState().dispatch("TRADE_OPENED", {
      tradeId: position.id,
      riskPercent: position.riskPercent,
    });
  },

  updateStop: (stop) => {
    const state = get();
    if (!state.openPosition) return;

    const movedAway = isStopMovedAway(state.openPosition.side, state.openPosition.stop, stop);
    const riskPercent = calculateRiskPercent(
      state.openPosition.entry,
      stop,
      state.openPosition.size,
      state.equity,
    );

    set({
      openPosition: { ...state.openPosition, stop, riskPercent },
      mistakes: movedAway ? addMistake(state.mistakes, "moved-stop-away") : state.mistakes,
    });
  },

  updateTakeProfit: (takeProfit) => {
    const state = get();
    if (!state.openPosition) return;
    set({ openPosition: { ...state.openPosition, takeProfit } });
  },

  partialExit: (percent) => {
    const state = get();
    const { openPosition, candles } = state;
    if (!openPosition || percent <= 0) return;

    const lastClose = candles[candles.length - 1]?.close ?? openPosition.entry;
    const clampedPercent = Math.min(percent, 100);
    const exitSize = openPosition.size * (clampedPercent / 100);
    const realizedPnl = calculatePnl(openPosition.side, openPosition.entry, lastClose, exitSize);
    const remainingSize = openPosition.size - exitSize;

    if (remainingSize <= 0) {
      get().closePosition(lastClose);
      return;
    }

    set({
      openPosition: { ...openPosition, size: remainingSize },
      equity: state.equity + realizedPnl,
      dailyPnl: state.dailyPnl + realizedPnl,
    });
    get().checkDailyLossHalt();
  },

  closePosition: (exitPrice) => {
    const state = get();
    const { openPosition, candles, scenario } = state;
    if (!openPosition || !scenario) return;

    const exit = exitPrice ?? candles[candles.length - 1]?.close ?? openPosition.entry;
    const pnl = calculatePnl(openPosition.side, openPosition.entry, exit, openPosition.size);
    const hadStop = openPosition.stop !== null;
    const hadPlan = hasCompletePlan(state.pendingPlan);

    const result = computeProcessScore({
      hadStop,
      riskPercent: openPosition.riskPercent,
      maxRiskPercent: scenario.maxRiskPercent,
      hadPlan,
      followedRules: state.mistakes.length === 0,
      reviewed: true,
    });

    const closedTrade: ClosedTrade = {
      id: openPosition.id,
      side: openPosition.side,
      entry: openPosition.entry,
      exit,
      stop: openPosition.stop,
      takeProfit: openPosition.takeProfit,
      size: openPosition.size,
      pnl,
      riskPercent: openPosition.riskPercent,
      hadStop,
      hadPlan,
      processScore: result.score,
      processScoreBreakdown: result.breakdown,
      mistakes: result.mistakes,
      closedAt: Date.now(),
    };

    let mistakes = state.mistakes;
    for (const tag of result.mistakes) {
      mistakes = addMistake(mistakes, tag);
    }

    set({
      openPosition: null,
      unrealizedPnl: 0,
      equity: state.equity + pnl,
      dailyPnl: state.dailyPnl + pnl,
      closedTrades: [...state.closedTrades, closedTrade],
      lastClosedTrade: closedTrade,
      mistakes,
      status: "debrief",
      pendingPlan: EMPTY_PLAN,
    });

    const progress = useProgressStore.getState();
    if (result.score >= 70) {
      progress.dispatch("TRADE_CORRECT", {
        tradeId: closedTrade.id,
        riskReward:
          closedTrade.stop !== null
            ? Math.abs(closedTrade.exit - closedTrade.entry) /
              Math.max(0.0001, Math.abs(closedTrade.entry - closedTrade.stop))
            : undefined,
      });
    }
    if (closedTrade.hadPlan && result.score >= 70) {
      progress.dispatch("PLAN_HOLD_COMPLETE", {});
    }
    // Treat a strong debrief as finishing the scenario session.
    if (result.score >= 80) {
      progress.dispatch("SIMULATION_FINISHED", {
        scenarioId: scenario.id,
        processScore: result.score,
      });
    }

    get().checkDailyLossHalt();
  },

  markToMarket: () => {
    const state = get();
    if (!state.openPosition) {
      if (state.unrealizedPnl !== 0) set({ unrealizedPnl: 0 });
      return;
    }

    const lastClose = state.candles[state.candles.length - 1]?.close;
    if (lastClose === undefined) return;

    set({ unrealizedPnl: calculateUnrealizedPnl(state.openPosition, lastClose) });
  },

  checkDailyLossHalt: () => {
    const state = get();
    if (!state.scenario) return;

    const maxDailyLossAmount = state.scenario.startingEquity * (state.scenario.maxDailyLossPercent / 100);
    if (state.dailyPnl <= -maxDailyLossAmount && state.status !== "halted") {
      set({ status: "halted" });
    }
  },

  reset: () => set({ ...INITIAL_STATE }),
}));
