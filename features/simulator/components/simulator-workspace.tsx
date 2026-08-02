"use client";

import { useEffect } from "react";

import { ChartCanvas } from "@/features/chart";
import { AccountStrip } from "@/features/simulator/components/account-strip";
import { OrderTicket } from "@/features/simulator/components/order-ticket";
import { PositionPanel } from "@/features/simulator/components/position-panel";
import { TradeScorecard } from "@/features/simulator/components/trade-scorecard";
import { useSimulatorStore } from "@/features/simulator/stores/simulator-store";
import type { JournalDraft } from "@/features/simulator/types";
import { DisclaimerBanner } from "@/shared/components/disclaimer-banner";

interface SimulatorWorkspaceProps {
  scenarioId: string;
  onSaveToJournal?: (draft: JournalDraft) => void;
}

export function SimulatorWorkspace({ scenarioId, onSaveToJournal }: SimulatorWorkspaceProps) {
  const scenario = useSimulatorStore((state) => state.scenario);
  const candles = useSimulatorStore((state) => state.candles);
  const status = useSimulatorStore((state) => state.status);
  const lastClosedTrade = useSimulatorStore((state) => state.lastClosedTrade);
  const loadScenario = useSimulatorStore((state) => state.loadScenario);
  const reset = useSimulatorStore((state) => state.reset);

  useEffect(() => {
    loadScenario(scenarioId);
    return () => reset();
  }, [scenarioId, loadScenario, reset]);

  if (!scenario) {
    return <p className="text-sm text-muted-foreground">Loading scenario…</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <DisclaimerBanner compact />
      <AccountStrip />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <ChartCanvas candles={candles} height={420} />
        <div className="flex flex-col gap-6">
          <OrderTicket />
          <PositionPanel />
        </div>
      </div>

      {status === "debrief" && lastClosedTrade ? (
        <TradeScorecard trade={lastClosedTrade} scenarioId={scenarioId} onSaveToJournal={onSaveToJournal} />
      ) : null}
    </div>
  );
}
