"use client";

import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCommandPaletteStore } from "@/features/command-palette/stores/command-palette-store";
import { cn } from "@/lib/utils";

interface CommandPaletteTriggerProps {
  className?: string;
}

/** Visible ⌘K affordance for users who don't discover the keyboard shortcut on their own. */
export function CommandPaletteTrigger({ className }: CommandPaletteTriggerProps) {
  const setOpen = useCommandPaletteStore((state) => state.setOpen);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => setOpen(true)}
      className={cn("gap-2 text-muted-foreground", className)}
    >
      <Search className="size-4" aria-hidden="true" />
      Search
      <kbd className="ml-1 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium">⌘K</kbd>
    </Button>
  );
}
