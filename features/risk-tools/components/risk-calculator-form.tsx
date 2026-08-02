"use client";

import { useMemo, useState } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  calculateDailyMaxLoss,
  calculateMaxPositionSize,
  calculateRiskReward,
  calculateWeeklyMaxLoss,
} from "@/features/risk-tools/utils/risk-limits";

function parseNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function RiskCalculatorForm() {
  const [equity, setEquity] = useState("10000");
  const [dailyLossPercent, setDailyLossPercent] = useState("3");
  const [weeklyLossPercent, setWeeklyLossPercent] = useState("6");
  const [riskPercent, setRiskPercent] = useState("1");
  const [entry, setEntry] = useState("100");
  const [stop, setStop] = useState("98");
  const [target, setTarget] = useState("106");

  const equityValue = parseNumber(equity);
  const dailyMaxLoss = calculateDailyMaxLoss(equityValue, parseNumber(dailyLossPercent));
  const weeklyMaxLoss = calculateWeeklyMaxLoss(equityValue, parseNumber(weeklyLossPercent));

  const riskReward = useMemo(
    () =>
      calculateRiskReward({
        entry: parseNumber(entry),
        stop: parseNumber(stop),
        target: parseNumber(target),
      }),
    [entry, stop, target],
  );

  const maxPositionSize = useMemo(
    () => calculateMaxPositionSize(equityValue, parseNumber(riskPercent), parseNumber(entry), parseNumber(stop)),
    [equityValue, riskPercent, entry, stop],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Daily &amp; weekly loss limits</CardTitle>
          <CardDescription>Model how much simulated capital you can risk before you must stop trading.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="risk-equity">Account equity</Label>
            <Input id="risk-equity" type="number" inputMode="decimal" value={equity} onChange={(event) => setEquity(event.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="risk-daily-percent">Daily max loss %</Label>
              <Input
                id="risk-daily-percent"
                type="number"
                inputMode="decimal"
                value={dailyLossPercent}
                onChange={(event) => setDailyLossPercent(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="risk-weekly-percent">Weekly max loss %</Label>
              <Input
                id="risk-weekly-percent"
                type="number"
                inputMode="decimal"
                value={weeklyLossPercent}
                onChange={(event) => setWeeklyLossPercent(event.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-md border border-border bg-muted/40 p-3">
            <div>
              <span className="text-xs text-muted-foreground">Daily max loss</span>
              <p className="text-lg font-semibold tabular-nums">${dailyMaxLoss.toFixed(2)}</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Weekly max loss</span>
              <p className="text-lg font-semibold tabular-nums">${weeklyMaxLoss.toFixed(2)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Risk / reward &amp; position size</CardTitle>
          <CardDescription>Check the reward-to-risk ratio and the max size that keeps risk in bounds.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="risk-entry">Entry</Label>
              <Input id="risk-entry" type="number" inputMode="decimal" value={entry} onChange={(event) => setEntry(event.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="risk-stop">Stop</Label>
              <Input id="risk-stop" type="number" inputMode="decimal" value={stop} onChange={(event) => setStop(event.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="risk-target">Target</Label>
              <Input id="risk-target" type="number" inputMode="decimal" value={target} onChange={(event) => setTarget(event.target.value)} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="risk-percent-per-trade">Risk % per trade</Label>
            <Input
              id="risk-percent-per-trade"
              type="number"
              inputMode="decimal"
              value={riskPercent}
              onChange={(event) => setRiskPercent(event.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-md border border-border bg-muted/40 p-3">
            <div>
              <span className="text-xs text-muted-foreground">Reward : risk</span>
              <p className="text-lg font-semibold tabular-nums">{riskReward.toFixed(2)}R</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Max position size</span>
              <p className="text-lg font-semibold tabular-nums">{maxPositionSize.toFixed(4)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
