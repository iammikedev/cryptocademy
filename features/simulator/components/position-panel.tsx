"use client";

import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSimulatorStore } from "@/features/simulator/stores/simulator-store";
import { cn } from "@/lib/utils";

function parseNumber(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function PositionPanel() {
  const openPosition = useSimulatorStore((state) => state.openPosition);
  const unrealizedPnl = useSimulatorStore((state) => state.unrealizedPnl);
  const markToMarket = useSimulatorStore((state) => state.markToMarket);
  const updateStop = useSimulatorStore((state) => state.updateStop);
  const updateTakeProfit = useSimulatorStore((state) => state.updateTakeProfit);
  const partialExit = useSimulatorStore((state) => state.partialExit);
  const closePosition = useSimulatorStore((state) => state.closePosition);

  const [stopInput, setStopInput] = useState(openPosition?.stop?.toString() ?? "");
  const [takeProfitInput, setTakeProfitInput] = useState(openPosition?.takeProfit?.toString() ?? "");

  useEffect(() => {
    markToMarket();
  }, [markToMarket, openPosition]);

  useEffect(() => {
    setStopInput(openPosition?.stop?.toString() ?? "");
    setTakeProfitInput(openPosition?.takeProfit?.toString() ?? "");
  }, [openPosition?.id]);

  if (!openPosition) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Position</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No open position. Plan a trade to get started.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="text-base">Position</CardTitle>
        <Badge variant={openPosition.side === "long" ? "success" : "destructive"}>
          {openPosition.side.toUpperCase()}
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-xs text-muted-foreground">Entry</span>
            <p className="font-medium tabular-nums">{openPosition.entry.toFixed(2)}</p>
          </div>
          <div>
            <span className="text-xs text-muted-foreground">Size</span>
            <p className="font-medium tabular-nums">{openPosition.size.toFixed(4)}</p>
          </div>
          <div>
            <span className="text-xs text-muted-foreground">Risk</span>
            <p className="font-medium tabular-nums">{openPosition.riskPercent.toFixed(2)}%</p>
          </div>
          <div>
            <span className="text-xs text-muted-foreground">Unrealized P&amp;L</span>
            <p
              className={cn(
                "font-medium tabular-nums",
                unrealizedPnl > 0 && "text-[var(--chart-up)]",
                unrealizedPnl < 0 && "text-[var(--chart-down)]",
              )}
            >
              {unrealizedPnl.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="position-stop">Stop</Label>
          <div className="flex gap-2">
            <Input
              id="position-stop"
              type="number"
              inputMode="decimal"
              value={stopInput}
              onChange={(event) => setStopInput(event.target.value)}
            />
            <Button type="button" variant="outline" onClick={() => updateStop(parseNumber(stopInput))}>
              Update
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="position-take-profit">Take profit</Label>
          <div className="flex gap-2">
            <Input
              id="position-take-profit"
              type="number"
              inputMode="decimal"
              value={takeProfitInput}
              onChange={(event) => setTakeProfitInput(event.target.value)}
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => updateTakeProfit(parseNumber(takeProfitInput))}
            >
              Update
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={() => partialExit(25)}>
            Exit 25%
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => partialExit(50)}>
            Exit 50%
          </Button>
          <Button type="button" variant="destructive" size="sm" onClick={() => closePosition()} className="ml-auto">
            Close position
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
