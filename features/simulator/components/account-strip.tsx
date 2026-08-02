"use client";

import { AlertTriangle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useSimulatorStore } from "@/features/simulator/stores/simulator-store";
import { calculateRiskAmount } from "@/features/simulator/utils/trade-math";
import { SimulatedBadge } from "@/shared/components/simulated-badge";
import { cn } from "@/lib/utils";

function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function AccountStrip() {
  const scenario = useSimulatorStore((state) => state.scenario);
  const equity = useSimulatorStore((state) => state.equity);
  const dailyPnl = useSimulatorStore((state) => state.dailyPnl);
  const unrealizedPnl = useSimulatorStore((state) => state.unrealizedPnl);
  const openPosition = useSimulatorStore((state) => state.openPosition);
  const status = useSimulatorStore((state) => state.status);

  const openRisk = openPosition
    ? calculateRiskAmount(openPosition.entry, openPosition.stop, openPosition.size)
    : 0;
  const maxDailyLossAmount = scenario ? scenario.startingEquity * (scenario.maxDailyLossPercent / 100) : 0;
  const dailyLossUsedPercent = maxDailyLossAmount > 0 ? Math.min((-dailyPnl / maxDailyLossAmount) * 100, 100) : 0;

  return (
    <Card>
      <CardContent className="flex flex-wrap items-center gap-6 py-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Equity</span>
          <span className="text-lg font-semibold tabular-nums">{formatCurrency(equity)}</span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Open risk</span>
          <span className="text-lg font-semibold tabular-nums">{formatCurrency(openRisk)}</span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Unrealized P&amp;L</span>
          <span
            className={cn(
              "text-lg font-semibold tabular-nums",
              unrealizedPnl > 0 && "text-[var(--chart-up)]",
              unrealizedPnl < 0 && "text-[var(--chart-down)]",
            )}
          >
            {formatCurrency(unrealizedPnl)}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Daily P&amp;L vs limit</span>
          <span
            className={cn(
              "text-lg font-semibold tabular-nums",
              dailyPnl > 0 && "text-[var(--chart-up)]",
              dailyPnl < 0 && "text-[var(--chart-down)]",
            )}
          >
            {formatCurrency(dailyPnl)}{" "}
            <span className="text-xs font-normal text-muted-foreground">
              / -{formatCurrency(maxDailyLossAmount)} ({dailyLossUsedPercent.toFixed(0)}% used)
            </span>
          </span>
        </div>

        {status === "halted" ? (
          <Badge variant="destructive" className="gap-1">
            <AlertTriangle aria-hidden="true" />
            Daily loss limit hit — trading halted
          </Badge>
        ) : null}

        <div className="ml-auto">
          <SimulatedBadge />
        </div>
      </CardContent>
    </Card>
  );
}
