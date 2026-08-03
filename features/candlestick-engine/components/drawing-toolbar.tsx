"use client";

import {
  ArrowUpRight,
  Circle,
  Minus,
  MousePointer2,
  Square,
  TrendingUp,
  Type,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { DrawingTool } from "../types/drawing";
import { useDrawing } from "../hooks/use-drawing";

const TOOLS: { id: DrawingTool; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "select", label: "Select", icon: MousePointer2 },
  { id: "trendline", label: "Trendline", icon: TrendingUp },
  { id: "horizontal", label: "Horizontal", icon: Minus },
  { id: "rectangle", label: "Rectangle", icon: Square },
  { id: "circle", label: "Circle", icon: Circle },
  { id: "arrow", label: "Arrow", icon: ArrowUpRight },
  { id: "text", label: "Text", icon: Type },
  { id: "ray", label: "Ray", icon: TrendingUp },
  { id: "risk-box", label: "Risk box", icon: Square },
  { id: "fib-retracement", label: "Fib", icon: Minus },
];

interface DrawingToolbarProps {
  className?: string;
}

export function DrawingToolbar({ className }: DrawingToolbarProps) {
  const { tool, setTool } = useDrawing();

  return (
    <div
      className={cn(
        "flex flex-wrap gap-1 rounded-xl border border-border/50 bg-[var(--glass-bg)] p-2 shadow-[var(--elevation-glass)] backdrop-blur-[var(--glass-blur)]",
        className,
      )}
      role="toolbar"
      aria-label="Drawing tools"
    >
      {TOOLS.map(({ id, label, icon: Icon }) => (
        <Button
          key={id}
          type="button"
          size="sm"
          variant={tool === id ? "default" : "ghost"}
          aria-label={label}
          aria-pressed={tool === id}
          onClick={() => setTool(id)}
        >
          <Icon className="size-3.5" />
          <span className="sr-only">{label}</span>
        </Button>
      ))}
    </div>
  );
}
