"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const DEFAULT_CHECKS = [
  "Reviewed higher-timeframe bias",
  "Defined invalidation before entry",
  "Risk ≤ 1% of equity",
  "No revenge trade after a loss",
  "Journaled emotional state",
  "Checked session volume / news",
];

interface DailyChecklistProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DailyChecklist({ open, onOpenChange }: DailyChecklistProps) {
  const [checks, setChecks] = useState<Record<string, boolean>>({});

  const completed = DEFAULT_CHECKS.filter((item) => checks[item]).length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-white/10">
        <DialogHeader>
          <DialogTitle>Daily trading checklist</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          {completed}/{DEFAULT_CHECKS.length} complete — protect process before P&amp;L.
        </p>
        <ul className="space-y-3">
          {DEFAULT_CHECKS.map((item) => (
            <li key={item}>
              <label className="flex items-start gap-3 text-sm">
                <Checkbox
                  checked={Boolean(checks[item])}
                  onCheckedChange={(checked) =>
                    setChecks((prev) => ({ ...prev, [item]: Boolean(checked) }))
                  }
                />
                <span>{item}</span>
              </label>
            </li>
          ))}
        </ul>
        <div className="flex justify-end">
          <Button type="button" onClick={() => onOpenChange(false)}>
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
