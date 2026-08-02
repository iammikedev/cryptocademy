"use client";

import { cn } from "@/lib/utils";
import { useChart } from "../hooks/use-chart";
import { Button } from "@/components/ui/button";

interface EmaOverlayControlsProps {
  className?: string;
}

/** Toggle EMA 20 / 50 / 200 visibility. */
export function EmaOverlayControls({ className }: EmaOverlayControlsProps) {
  const { showEma20, showEma50, showEma200, toggleEma } = useChart();

  return (
    <div className={cn("flex items-center gap-1", className)} role="group" aria-label="EMA overlays">
      <ToggleChip active={showEma20} label="EMA 20" onClick={() => toggleEma(20)} />
      <ToggleChip active={showEma50} label="EMA 50" onClick={() => toggleEma(50)} />
      <ToggleChip active={showEma200} label="EMA 200" onClick={() => toggleEma(200)} />
    </div>
  );
}

function ToggleChip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={active ? "secondary" : "ghost"}
      aria-pressed={active}
      onClick={onClick}
      className="h-7 text-xs"
    >
      {label}
    </Button>
  );
}
