"use client";

import { CheckSquare, Download, Plus, RotateCcw, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTradeJournalStore } from "@/features/journal/stores/trade-journal-store";

interface JournalHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

export function JournalHeader({ search, onSearchChange, onExport, onImport }: JournalHeaderProps) {
  const openCreateForm = useTradeJournalStore((state) => state.openCreateForm);
  const setChecklistOpen = useTradeJournalStore((state) => state.setChecklistOpen);
  const resetToSeed = useTradeJournalStore((state) => state.resetToSeed);

  return (
    <header className="flex flex-col gap-4 border-b border-white/6 pb-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-2">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Trade Journal
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Why am I profitable?
        </h1>
        <p className="max-w-xl text-sm text-muted-foreground">
          Simulated futures journal for edge discovery — process, psychology, and risk discipline.
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search coin, tags, notes, mistakes…"
          className="h-10 w-full border-white/10 bg-white/[0.03] sm:w-72"
          aria-label="Global journal search"
        />
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => setChecklistOpen(true)}>
            <CheckSquare className="size-4" aria-hidden="true" />
            Checklist
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={onExport}>
            <Download className="size-4" aria-hidden="true" />
            Export
          </Button>
          <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-input bg-background px-3 text-sm hover:bg-accent hover:text-accent-foreground">
            <Upload className="size-4" aria-hidden="true" />
            Import
            <input
              type="file"
              accept=".csv,text/csv"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) onImport(file);
                event.target.value = "";
              }}
            />
          </label>
          <Button type="button" variant="ghost" size="sm" onClick={resetToSeed} title="Reload demo trades">
            <RotateCcw className="size-4" aria-hidden="true" />
          </Button>
          <Button type="button" size="sm" onClick={openCreateForm}>
            <Plus className="size-4" aria-hidden="true" />
            Log trade
          </Button>
        </div>
      </div>
    </header>
  );
}
