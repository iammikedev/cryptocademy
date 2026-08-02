import { MousePointerClick } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartCanvas, generateCandles } from "@/features/chart";
import type { InteractiveStep } from "@/shared/content/lesson-schema";

/** Deterministic hash so the same scenario id always renders the same chart. */
function seedFromScenarioId(scenarioId: string): number {
  let hash = 0;
  for (let index = 0; index < scenarioId.length; index += 1) {
    hash = (hash * 31 + scenarioId.charCodeAt(index)) >>> 0;
  }
  return hash || 1;
}

export function InteractivePrompt({ step }: { step: InteractiveStep }) {
  const candles = generateCandles({ count: 80, seed: seedFromScenarioId(step.chartScenarioId) });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <MousePointerClick className="size-5 text-primary" aria-hidden="true" />
        <CardTitle className="text-base">{step.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">{step.instructions}</p>
        <ChartCanvas candles={candles} height={240} />
      </CardContent>
    </Card>
  );
}
