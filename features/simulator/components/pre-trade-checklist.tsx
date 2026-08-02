"use client";

import { Circle, CheckCircle2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export interface PreTradeChecklistItem {
  id: string;
  label: string;
  complete: boolean;
}

interface PreTradeChecklistProps {
  items: PreTradeChecklistItem[];
  stopIntentConfirmed: boolean;
  onStopIntentConfirmedChange: (value: boolean) => void;
  disabled?: boolean;
}

/**
 * Discipline gate shown in the order ticket — every item must be true
 * before a trade can be opened. The first items are derived automatically
 * from the current plan; the last is an explicit affirmation the trader
 * checks themselves, matching real pre-trade routines.
 */
export function PreTradeChecklist({
  items,
  stopIntentConfirmed,
  onStopIntentConfirmedChange,
  disabled = false,
}: PreTradeChecklistProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Pre-trade checklist</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-2 text-sm">
              {item.complete ? (
                <CheckCircle2 className="size-4 shrink-0 text-[var(--chart-up)]" aria-hidden="true" />
              ) : (
                <Circle className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              )}
              <span className={cn(item.complete ? "text-foreground" : "text-muted-foreground")}>{item.label}</span>
            </li>
          ))}
        </ul>

        <Separator />

        <div className="flex items-start gap-2.5">
          <Checkbox
            id="checklist-stop-intent"
            checked={stopIntentConfirmed}
            onCheckedChange={(checked) => onStopIntentConfirmedChange(checked === true)}
            disabled={disabled}
            className="mt-0.5"
          />
          <Label htmlFor="checklist-stop-intent" className="text-sm font-normal text-foreground">
            I will place this stop immediately and won&apos;t move it further away.
          </Label>
        </div>
      </CardContent>
    </Card>
  );
}
