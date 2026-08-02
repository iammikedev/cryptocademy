"use client";

import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useReplayStore } from "@/features/replay/stores/replay-store";
import { getReplayDatasets } from "@/features/replay/utils/historical-candles";
import { cn } from "@/lib/utils";

export function DatasetPicker() {
  const datasets = getReplayDatasets();
  const activeDatasetId = useReplayStore((state) => state.dataset?.id);
  const loadDataset = useReplayStore((state) => state.loadDataset);

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {datasets.map((dataset) => {
        const isActive = dataset.id === activeDatasetId;

        return (
          <button
            key={dataset.id}
            type="button"
            onClick={() => loadDataset(dataset.id)}
            className="text-left"
            aria-pressed={isActive}
          >
            <Card className={cn("h-full transition-colors hover:border-primary/60", isActive && "border-primary")}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2 text-base">
                  {dataset.title}
                  {isActive ? <Check className="size-4 text-primary" aria-hidden="true" /> : null}
                </CardTitle>
                <CardDescription>{dataset.candleCount} candles</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="outline">{isActive ? "Loaded" : "Load session"}</Badge>
              </CardContent>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
