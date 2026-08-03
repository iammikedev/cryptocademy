"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { IndicatorId } from "../types/indicator";
import { useIndicatorStore } from "../stores/indicator-store";
import { useChartUiStore } from "../stores/ui-store";

const INDICATORS: { id: IndicatorId; label: string }[] = [
  { id: "ema20", label: "EMA 20" },
  { id: "ema50", label: "EMA 50" },
  { id: "ema200", label: "EMA 200" },
  { id: "vwap", label: "VWAP" },
  { id: "volume", label: "Volume" },
  { id: "atr", label: "ATR" },
  { id: "rsi", label: "RSI" },
  { id: "macd", label: "MACD" },
];

interface IndicatorPanelProps {
  className?: string;
}

export function IndicatorPanel({ className }: IndicatorPanelProps) {
  const visibility = useIndicatorStore((s) => s.visibility);
  const toggle = useIndicatorStore((s) => s.toggle);
  const toggleVolume = useChartUiStore((s) => s.toggleVolume);
  const showVolume = useChartUiStore((s) => s.showVolume);

  return (
    <section
      className={cn(
        "space-y-2 rounded-xl border border-border/50 bg-[var(--glass-bg)] p-3 shadow-[var(--elevation-glass)] backdrop-blur-[var(--glass-blur)]",
        className,
      )}
      aria-label="Indicator toggles"
    >
      <h2 className="text-sm font-semibold text-foreground">Indicators</h2>
      <div className="flex flex-wrap gap-1">
        {INDICATORS.map(({ id, label }) => {
          const active = id === "volume" ? showVolume : visibility[id];
          const onToggle = id === "volume" ? toggleVolume : () => toggle(id);
          return (
            <Button
              key={id}
              type="button"
              size="sm"
              variant={active ? "default" : "ghost"}
              aria-pressed={active}
              onClick={onToggle}
            >
              {label}
            </Button>
          );
        })}
      </div>
    </section>
  );
}
