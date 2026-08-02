"use client";

import { useMemo, useState } from "react";

import { useTrendStore } from "../../stores/trend-store";
import { computeEma, estimateTrendStrength } from "../../utils/ema";
import { generateEmaInteractivePath } from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { EmaToggle } from "../ui/ema-toggle";
import { GlowCard } from "../ui/glow-card";
import { strengthFromValue, TrendMeter } from "../ui/trend-meter";
import { TrendCard } from "../ui/trend-card";

interface EmaInteractiveLessonProps {
  onContinue: () => void;
}

export function EmaInteractiveLesson({ onContinue }: EmaInteractiveLessonProps) {
  const emaVisibility = useTrendStore((s) => s.emaVisibility);
  const setEmaVisibility = useTrendStore((s) => s.setEmaVisibility);
  const [offset, setOffset] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const candles = useMemo(() => generateEmaInteractivePath(offset), [offset]);
  const ema20 = useMemo(() => computeEma(candles, 20), [candles]);
  const strengthValue = estimateTrendStrength(candles, ema20);
  const strength = strengthFromValue(strengthValue);

  const hoverClose = hoverIndex !== null ? candles[hoverIndex]?.close : null;
  const hoverEma = hoverIndex !== null ? ema20[hoverIndex] : null;

  return (
    <TrendCard
      eyebrow="Lesson 07"
      title="EMA Interactive Lab"
      subtitle="Shift price. Watch EMAs reprice. Hover candles for strength context."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <EmaToggle value={emaVisibility} onChange={setEmaVisibility} />

      <label className="mt-4 block">
        <span className="mb-2 flex items-center justify-between text-xs text-white/50">
          Price shift
          <span className="tabular-nums text-white/70">{offset > 0 ? "+" : ""}{offset.toFixed(1)}</span>
        </span>
        <input
          type="range"
          min={-8}
          max={8}
          step={0.5}
          value={offset}
          onChange={(e) => setOffset(Number(e.target.value))}
          className="w-full accent-[var(--tr-accent)]"
          aria-label="Shift price relative to EMAs"
        />
      </label>

      <TrendChart
        className="mt-4"
        candles={candles}
        ema={emaVisibility}
        interactive
        activeIndex={hoverIndex ?? undefined}
        onCandleHover={setHoverIndex}
        height={300}
        ariaLabel="Interactive EMA reaction chart"
      />

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <GlowCard>
          <p className="text-[11px] uppercase tracking-wide text-white/40">Hover readout</p>
          <p className="mt-2 text-sm text-white/75">
            {hoverClose !== null && hoverClose !== undefined
              ? `Close ${hoverClose.toFixed(2)}${
                  hoverEma !== null && hoverEma !== undefined
                    ? ` · EMA20 ${hoverEma.toFixed(2)} · ${
                        hoverClose >= hoverEma ? "Above" : "Below"
                      }`
                    : ""
                }`
              : "Hover a candle to inspect."}
          </p>
        </GlowCard>
        <div>
          <p className="mb-2 text-[11px] uppercase tracking-wide text-white/40">Trend strength</p>
          <TrendMeter strength={strength} value={strengthValue} />
        </div>
      </div>
    </TrendCard>
  );
}
