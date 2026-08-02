"use client";

import { useCallback } from "react";

import { useTradingEngine } from "./use-trading-engine";
import { useEngineChartStore } from "../stores/chart-store";
import { useScenarioStore } from "../stores/scenario-store";

export function useScenario() {
  const { loadScenario, snapshot } = useTradingEngine();
  const scenarios = useScenarioStore((s) => s.scenarios);
  const activeId = useScenarioStore((s) => s.activeId);
  const progress = useScenarioStore((s) => s.progress);
  const activeCheckpointId = useScenarioStore((s) => s.activeCheckpointId);
  const setActiveId = useScenarioStore((s) => s.setActiveId);

  const selectScenario = useCallback(
    (id: string) => {
      const ok = loadScenario(id);
      if (ok) {
        setActiveId(id);
        const scenario = scenarios.find((s) => s.meta.id === id);
        if (scenario) {
          useEngineChartStore.getState().fitToData(Math.min(scenario.candles.length, 60));
        }
      }
      return ok;
    },
    [loadScenario, setActiveId, scenarios],
  );

  const active = scenarios.find((s) => s.meta.id === activeId) ?? null;

  return {
    scenarios,
    active,
    activeId,
    progress: progress ?? snapshot?.progress ?? null,
    activeCheckpointId,
    selectScenario,
  };
}
