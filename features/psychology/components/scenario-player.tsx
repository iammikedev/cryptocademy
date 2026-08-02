"use client";

import { useMemo, useState } from "react";

import { pickRandomScenarios } from "@/lib/academy/psychology/scenarios";
import type { DecisionAction } from "@/types/psychology";

import { DecisionCard } from "./decision-card";

interface ScenarioPlayerProps {
  batchSize?: number;
}

export function ScenarioPlayer({ batchSize = 5 }: ScenarioPlayerProps) {
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<DecisionAction | null>(null);

  const batch = useMemo(() => pickRandomScenarios(batchSize), [batchSize, seed]);
  const scenario = batch[index] ?? batch[0];

  if (!scenario) {
    return <p className="text-sm text-white/50">No scenarios available.</p>;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-white/50">
          Scenario {index + 1} of {batch.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={!selected}
            onClick={() => {
              if (index >= batch.length - 1) {
                setSeed((s) => s + 1);
                setIndex(0);
              } else {
                setIndex((i) => i + 1);
              }
              setSelected(null);
            }}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition enabled:hover:bg-white/10 disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
          >
            {index >= batch.length - 1 ? "New batch" : "Next scenario"}
          </button>
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setIndex(0);
              setSelected(null);
            }}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
          >
            Shuffle
          </button>
        </div>
      </div>

      <DecisionCard scenario={scenario} selected={selected} onSelect={setSelected} />
    </div>
  );
}
