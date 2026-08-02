import { Lightbulb } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DAILY_TIPS = [
  "Define your stop before you enter — not after. Structure and risk decisions are clearer with no position open.",
  "Leverage changes margin required, not risk. Risk is set by your stop distance and position size.",
  "A single loss following your plan is not a mistake. Abandoning your plan after a loss usually is.",
  "Liquidity often sits just beyond obvious swing highs and lows — that's exactly why stops placed there get run.",
  "Revenge trading after a loss compounds risk when your discipline is already lowest. Step away instead.",
  "Position size should be the output of your risk amount and stop distance — not a guess.",
  "A change of character is a caution flag, not a signal to reverse. Wait for confirmation.",
];

function getTipIndex(): number {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86_400_000,
  );
  return dayOfYear % DAILY_TIPS.length;
}

export function DailyTip() {
  const tip = DAILY_TIPS[getTipIndex()] ?? "Plan the trade, then trade the plan.";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <Lightbulb className="size-5 text-primary" aria-hidden="true" />
        <CardTitle className="text-base">Today&apos;s risk &amp; process tip</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{tip}</p>
      </CardContent>
    </Card>
  );
}
