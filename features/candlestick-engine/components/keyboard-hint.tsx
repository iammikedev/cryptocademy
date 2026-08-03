"use client";

import { cn } from "@/lib/utils";

interface KeyboardHintProps {
  className?: string;
}

const SHORTCUTS = [
  { keys: "Space", action: "Play / pause" },
  { keys: "← →", action: "Step candles" },
  { keys: "Shift + ← →", action: "Fast step (×5)" },
  { keys: "Delete", action: "Remove drawing" },
  { keys: "Esc", action: "Cancel tool / draft" },
  { keys: "Double-click", action: "Reset viewport" },
  { keys: "Scroll", action: "Zoom at cursor" },
  { keys: "Drag", action: "Pan chart" },
];

export function KeyboardHint({ className }: KeyboardHintProps) {
  return (
    <section
      className={cn(
        "rounded-xl border border-border/50 bg-[var(--glass-bg)] p-3 shadow-[var(--elevation-glass)] backdrop-blur-[var(--glass-blur)]",
        className,
      )}
      aria-label="Keyboard shortcuts"
    >
      <h2 className="text-sm font-semibold text-foreground">Shortcuts</h2>
      <ul className="mt-2 space-y-1.5">
        {SHORTCUTS.map(({ keys, action }) => (
          <li key={keys} className="flex items-center justify-between gap-3 text-xs">
            <kbd className="rounded border border-border/60 bg-muted/30 px-1.5 py-0.5 font-mono text-[10px] text-foreground">
              {keys}
            </kbd>
            <span className="text-muted-foreground">{action}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
