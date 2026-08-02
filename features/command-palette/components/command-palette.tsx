"use client";

import { BookOpen, GraduationCap, LineChart, Wrench } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useCommandPaletteStore } from "@/features/command-palette/stores/command-palette-store";
import type { CommandItem, CommandItemKind } from "@/features/command-palette/types";
import { buildCommandIndex, filterCommandItems } from "@/features/command-palette/utils/build-command-index";

const KIND_ICON: Record<CommandItemKind, LucideIcon> = {
  lesson: GraduationCap,
  glossary: BookOpen,
  scenario: LineChart,
  tool: Wrench,
};

/**
 * Simple filter-list command palette — no `cmdk` dependency. Open state is
 * shared via `useCommandPaletteStore` so both the ⌘K listener and any
 * visible trigger button can drive the same dialog.
 */
export function CommandPalette() {
  const router = useRouter();
  const open = useCommandPaletteStore((state) => state.open);
  const setOpen = useCommandPaletteStore((state) => state.setOpen);
  const [query, setQuery] = useState("");

  const items = useMemo(() => buildCommandIndex(), []);
  const results = useMemo(() => filterCommandItems(items, query), [items, query]);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setQuery("");
  }

  function handleSelect(item: CommandItem) {
    handleOpenChange(false);
    router.push(item.href);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md gap-0 overflow-hidden p-0" showCloseButton={false}>
        <DialogHeader className="border-b border-border px-4 pt-4 pb-3 text-left">
          <DialogTitle className="text-sm font-medium text-muted-foreground">Jump to…</DialogTitle>
          <Input
            autoFocus
            placeholder="Search lessons, glossary, scenarios, tools…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </DialogHeader>
        <div className="flex max-h-80 flex-col gap-1 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">No matches.</p>
          ) : (
            results.map((item) => {
              const Icon = KIND_ICON[item.kind];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-secondary/60"
                >
                  <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="flex flex-1 flex-col overflow-hidden">
                    <span className="truncate font-medium text-foreground">{item.title}</span>
                    <span className="truncate text-xs text-muted-foreground">{item.subtitle}</span>
                  </span>
                </button>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
