"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SMC_TOGGLE_LABELS, SMC_TOGGLE_ORDER } from "../overlays";
import { useChartUiStore } from "../stores/ui-store";

interface SmcPanelProps {
  className?: string;
}

export function SmcPanel({ className }: SmcPanelProps) {
  const showSmc = useChartUiStore((s) => s.showSmc);
  const toggleSmc = useChartUiStore((s) => s.toggleSmc);

  return (
    <section
      className={cn(
        "space-y-2 rounded-xl border border-border/50 bg-[var(--glass-bg)] p-3 shadow-[var(--elevation-glass)] backdrop-blur-[var(--glass-blur)]",
        className,
      )}
      aria-label="SMC overlay toggles"
    >
      <h2 className="text-sm font-semibold text-foreground">Smart Money Concepts</h2>
      <div className="flex max-h-56 flex-wrap gap-1 overflow-y-auto">
        {SMC_TOGGLE_ORDER.map((id) => (
          <Button
            key={id}
            type="button"
            size="sm"
            variant={showSmc[id] ? "default" : "ghost"}
            aria-pressed={showSmc[id]}
            onClick={() => toggleSmc(id)}
          >
            {SMC_TOGGLE_LABELS[id]}
          </Button>
        ))}
      </div>
    </section>
  );
}
