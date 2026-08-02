"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { PreTradeChecklist, type PreTradeChecklistItem } from "@/features/simulator/components/pre-trade-checklist";
import { useSimulatorStore } from "@/features/simulator/stores/simulator-store";
import type { OrderSide } from "@/features/simulator/types";

function parseNumber(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function OrderTicket() {
  const scenario = useSimulatorStore((state) => state.scenario);
  const candles = useSimulatorStore((state) => state.candles);
  const equity = useSimulatorStore((state) => state.equity);
  const openPosition = useSimulatorStore((state) => state.openPosition);
  const status = useSimulatorStore((state) => state.status);
  const pendingPlan = useSimulatorStore((state) => state.pendingPlan);
  const setPlan = useSimulatorStore((state) => state.setPlan);
  const openTrade = useSimulatorStore((state) => state.openTrade);

  const [bias, setBias] = useState<OrderSide>(pendingPlan.bias ?? "long");
  const [invalidation, setInvalidation] = useState(pendingPlan.invalidation?.toString() ?? "");
  const [riskPercent, setRiskPercent] = useState(
    pendingPlan.riskPercent?.toString() ?? scenario?.maxRiskPercent.toString() ?? "1",
  );
  const [takeProfit, setTakeProfit] = useState("");
  const [skipStop, setSkipStop] = useState(false);
  const [manualSize, setManualSize] = useState("1");
  const [stopIntentConfirmed, setStopIntentConfirmed] = useState(false);

  const lastClose = candles[candles.length - 1]?.close ?? 0;

  const computedSize = useMemo(() => {
    if (skipStop) return parseNumber(manualSize) ?? 0;
    const stop = parseNumber(invalidation);
    const risk = parseNumber(riskPercent);
    if (stop === null || risk === null || equity <= 0) return 0;
    const riskAmount = equity * (risk / 100);
    const distance = Math.abs(lastClose - stop);
    if (distance <= 0) return 0;
    return riskAmount / distance;
  }, [skipStop, manualSize, invalidation, riskPercent, equity, lastClose]);

  const disabled = !scenario || Boolean(openPosition) || status === "halted";

  const biasDefined = bias === "long" || bias === "short";
  const invalidationValue = parseNumber(invalidation);
  const invalidationSet = !skipStop && invalidationValue !== null;
  const riskPercentValue = parseNumber(riskPercent);
  const riskWithinMax = Boolean(
    !skipStop && riskPercentValue !== null && scenario && riskPercentValue <= scenario.maxRiskPercent,
  );

  const checklistItems: PreTradeChecklistItem[] = [
    { id: "bias", label: "Bias defined (long or short)", complete: biasDefined },
    { id: "invalidation", label: "Invalidation (stop price) set", complete: invalidationSet },
    {
      id: "risk",
      label: `Risk % at or below scenario max (${scenario?.maxRiskPercent ?? 0}%)`,
      complete: riskWithinMax,
    },
  ];

  const checklistComplete = biasDefined && invalidationSet && riskWithinMax && stopIntentConfirmed;

  useEffect(() => {
    if (disabled) {
      setStopIntentConfirmed(false);
    }
  }, [disabled]);

  function handleSavePlan() {
    setPlan({
      bias,
      invalidation: skipStop ? null : parseNumber(invalidation),
      riskPercent: parseNumber(riskPercent),
    });
  }

  function handleOpenTrade() {
    handleSavePlan();
    const stop = skipStop ? null : parseNumber(invalidation);
    const takeProfitValue = parseNumber(takeProfit);
    const size = computedSize > 0 ? computedSize : parseNumber(manualSize) ?? 0;
    if (size <= 0) return;
    openTrade(bias, lastClose, stop, takeProfitValue, size);
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Order ticket</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="order-bias">Bias</Label>
            <Select value={bias} onValueChange={(value) => setBias(value as OrderSide)}>
              <SelectTrigger id="order-bias" disabled={disabled}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="long">Long</SelectItem>
                <SelectItem value="short">Short</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-md border border-dashed border-border px-3 py-2">
            <Label htmlFor="order-skip-stop" className="text-xs text-muted-foreground">
              Skip stop (not recommended)
            </Label>
            <Switch id="order-skip-stop" checked={skipStop} onCheckedChange={setSkipStop} disabled={disabled} />
          </div>

          {!skipStop ? (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="order-invalidation">Invalidation (stop price)</Label>
              <Input
                id="order-invalidation"
                type="number"
                inputMode="decimal"
                placeholder={lastClose ? lastClose.toFixed(2) : "0"}
                value={invalidation}
                onChange={(event) => setInvalidation(event.target.value)}
                disabled={disabled}
              />
            </div>
          ) : (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="order-manual-size">Position size</Label>
              <Input
                id="order-manual-size"
                type="number"
                inputMode="decimal"
                value={manualSize}
                onChange={(event) => setManualSize(event.target.value)}
                disabled={disabled}
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="order-risk-percent">Risk % of equity</Label>
            <Input
              id="order-risk-percent"
              type="number"
              inputMode="decimal"
              value={riskPercent}
              onChange={(event) => setRiskPercent(event.target.value)}
              disabled={disabled || skipStop}
            />
            {scenario ? (
              <p className="text-xs text-muted-foreground">Scenario max: {scenario.maxRiskPercent}%</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="order-take-profit">Take profit (optional)</Label>
            <Input
              id="order-take-profit"
              type="number"
              inputMode="decimal"
              value={takeProfit}
              onChange={(event) => setTakeProfit(event.target.value)}
              disabled={disabled}
            />
          </div>

          {!skipStop ? (
            <p className="text-xs text-muted-foreground">
              Entry ~{lastClose.toFixed(2)} · Size ~{computedSize.toFixed(4)}
            </p>
          ) : null}

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={handleSavePlan} disabled={disabled} className="flex-1">
              Save plan
            </Button>
            <Button
              type="button"
              onClick={handleOpenTrade}
              disabled={disabled || !checklistComplete}
              className="flex-1"
            >
              Open trade
            </Button>
          </div>
          {!disabled && !checklistComplete ? (
            <p className="text-xs text-muted-foreground">Complete the pre-trade checklist below to unlock entry.</p>
          ) : null}
        </CardContent>
      </Card>

      <PreTradeChecklist
        items={checklistItems}
        stopIntentConfirmed={stopIntentConfirmed}
        onStopIntentConfirmedChange={setStopIntentConfirmed}
        disabled={disabled}
      />
    </div>
  );
}
