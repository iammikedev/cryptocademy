"use client";

import { cn } from "@/lib/utils";
import { useChart } from "../hooks/use-chart";
import { Button } from "@/components/ui/button";
import { formatVolume } from "../utils/format";

/** Volume pane toggle + spike summary (histogram is canvas-drawn). */
export function VolumeChart({ className }: { className?: string }) {
  const { showVolume, toggleVolume, volume } = useChart();
  const spikes = volume?.bars.filter((b) => b.isSpike).length ?? 0;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 rounded-lg border border-border/40 bg-card/60 px-2 py-1.5 text-xs",
        className,
      )}
    >
      <div>
        <p className="text-muted-foreground">Volume</p>
        <p className="font-mono text-foreground">
          Peak {formatVolume(volume?.maxVolume ?? 0)} · {spikes} spikes
        </p>
      </div>
      <Button
        type="button"
        size="sm"
        variant={showVolume ? "secondary" : "ghost"}
        aria-pressed={showVolume}
        onClick={toggleVolume}
      >
        {showVolume ? "On" : "Off"}
      </Button>
    </div>
  );
}
