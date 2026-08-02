"use client";

import { cn } from "@/lib/utils";
import { useScenario } from "../hooks/use-scenario";
import { formatPercent } from "../utils/format";

interface ScenarioProgressProps {
  className?: string;
}

export function ScenarioProgress({ className }: ScenarioProgressProps) {
  const { active, progress } = useScenario();

  if (!active || !progress) return null;

  return (
    <div className={cn("space-y-2", className)} aria-label="Scenario progress">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-foreground">{active.meta.title}</p>
          <p className="text-xs text-muted-foreground">
            {active.meta.symbol} · {active.meta.timeframe} · Educational simulation
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {formatPercent(progress.percentComplete)}
        </span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress.percentComplete * 100)}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${progress.percentComplete * 100}%` }}
        />
      </div>
    </div>
  );
}
