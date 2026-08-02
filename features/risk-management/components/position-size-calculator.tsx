"use client";

import { useMemo, useState } from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  calculatePositionSize,
  formatPercent,
  formatUsd,
} from "@/lib/academy/risk/calculations";
import { DEFAULT_POSITION } from "@/lib/academy/risk/constants";

import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

function Field({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id} className="text-white/70">
          {label}
        </Label>
        <span id={`${id}-value`} className="text-sm tabular-nums text-[#4ADE80]">
          {format(value)}
        </span>
      </div>
      <Slider
        id={id}
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(v) => onChange(v[0] ?? value)}
        aria-valuetext={format(value)}
        aria-labelledby={`${id}-value`}
      />
    </div>
  );
}

export function PositionSizeCalculator() {
  const [balance, setBalance] = useState<number>(DEFAULT_POSITION.accountBalance);
  const [riskPercent, setRiskPercent] = useState<number>(DEFAULT_POSITION.riskPercent);
  const [entry, setEntry] = useState<number>(DEFAULT_POSITION.entryPrice);
  const [stop, setStop] = useState<number>(DEFAULT_POSITION.stopPrice);
  const [leverage, setLeverage] = useState<number>(DEFAULT_POSITION.leverage);

  const result = useMemo(
    () =>
      calculatePositionSize({
        accountBalance: balance,
        riskPercent,
        entryPrice: entry,
        stopPrice: stop,
        leverage,
      }),
    [balance, riskPercent, entry, stop, leverage],
  );

  const metrics = [
    { label: "Dollar risk", value: result.dollarRisk, format: (n: number) => formatUsd(n, 2), glow: "green" as const },
    { label: "Risk distance", value: result.riskDistance, format: (n: number) => formatUsd(n, 0), glow: "blue" as const },
    { label: "Position size", value: result.positionSize, format: (n: number) => n.toFixed(4), glow: "green" as const },
    { label: "Contracts", value: result.contracts, format: (n: number) => n.toFixed(4), glow: "blue" as const },
    { label: "Liquidation est.", value: result.liquidationEstimate, format: (n: number) => formatUsd(n, 0), glow: "red" as const },
    { label: "Margin used", value: result.marginUsed, format: (n: number) => formatUsd(n, 0), glow: "amber" as const },
  ];

  return (
    <AnimatedSection
      id="position-size"
      eyebrow="Lesson 02"
      title="Position Size Calculator"
      subtitle="Define risk first. Size the position so a stop-out costs a known fraction of equity — not your account."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatedCard className="space-y-5">
          <Field
            label="Account balance"
            value={balance}
            min={1000}
            max={100000}
            step={500}
            onChange={setBalance}
            format={(v) => formatUsd(v)}
          />
          <Field
            label="Risk %"
            value={riskPercent}
            min={0.25}
            max={5}
            step={0.25}
            onChange={setRiskPercent}
            format={(v) => formatPercent(v, 2)}
          />
          <Field
            label="Entry price"
            value={entry}
            min={1000}
            max={120000}
            step={100}
            onChange={setEntry}
            format={(v) => formatUsd(v)}
          />
          <Field
            label="Stop price"
            value={stop}
            min={500}
            max={119000}
            step={100}
            onChange={setStop}
            format={(v) => formatUsd(v)}
          />
          <Field
            label="Leverage"
            value={leverage}
            min={1}
            max={100}
            step={1}
            onChange={setLeverage}
            format={(v) => `${v}x`}
          />
          {!result.isValid ? (
            <p className="text-sm text-[#EF4444]" role="alert">
              Stop must differ from entry. Check your prices.
            </p>
          ) : null}
        </AnimatedCard>

        <div className="grid gap-3 sm:grid-cols-2">
          {metrics.map((m) => (
            <AnimatedCard key={m.label} glow={m.glow} className="space-y-1">
              <p className="text-xs text-white/45">{m.label}</p>
              <AnimatedNumber
                value={m.value}
                format={m.format}
                className="text-xl font-semibold text-white"
              />
            </AnimatedCard>
          ))}
          <AnimatedCard glow="green" className="space-y-1 sm:col-span-2">
            <p className="text-xs text-white/45">Notional / Risk:Reward context</p>
            <p className="text-sm text-white/70">
              Notional{" "}
              <AnimatedNumber
                value={result.notional}
                format={(n) => formatUsd(n)}
                className="font-semibold text-white"
              />
              {" · "}
              Risk unit locked at{" "}
              <span className="text-[#4ADE80]">{formatPercent(riskPercent, 2)}</span> of equity.
              Set targets in the R:R lab next.
            </p>
          </AnimatedCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
