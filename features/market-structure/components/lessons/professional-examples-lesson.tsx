"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Scenario } from "@/features/trading-engine";
import { cn } from "@/lib/utils";

import { ChartStage } from "../chart-stage";
import { StructureLegend } from "../structure-legend";
import { TeachPanel } from "../teach-panel";
import { generateAssetExample } from "../../lib/market-generator";
import { marketToScenario } from "../../lib/scenario-builder";
import type { StructureLessonDef } from "../../types/lesson";

type Asset = "BTC" | "ETH" | "SOL";

interface ProfessionalExamplesLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
}

export function ProfessionalExamplesLesson({
  lesson,
  onComplete,
}: ProfessionalExamplesLessonProps) {
  const [asset, setAsset] = useState<Asset>("BTC");
  const [variant, setVariant] = useState(0);

  const scenario: Scenario = useMemo(() => {
    const market = generateAssetExample(asset, { seed: 900 + variant, variant });
    return marketToScenario(market, {
      id: `ms-ex-${asset}-${variant}`,
      title: `${asset} structure`,
      description: `Synthetic ${asset} educational example.`,
    });
  }, [asset, variant]);

  return (
    <div className="flex flex-col gap-4">
      <TeachPanel
        title={lesson.title}
        subtitle={lesson.subtitle}
        beat={lesson.teachBeats[0] ?? null}
      />
      <StructureLegend />

      <div className="flex flex-wrap gap-2">
        {(["BTC", "ETH", "SOL"] as const).map((symbol) => (
          <Button
            key={symbol}
            type="button"
            variant={asset === symbol ? "default" : "secondary"}
            className={cn("rounded-2xl", asset === symbol && "bg-[#60A5FA] text-[#05070B]")}
            onClick={() => {
              setAsset(symbol);
              setVariant(0);
            }}
          >
            {symbol}
          </Button>
        ))}
        <Button
          type="button"
          variant="secondary"
          className="rounded-2xl"
          onClick={() => setVariant((v) => v + 1)}
        >
          Next example
        </Button>
      </div>

      <ChartStage scenario={scenario} height={440} />

      <p className="text-xs text-white/35">
        Synthetic OHLC — labeled simulation, not exchange data.
      </p>

      <Button
        type="button"
        className="rounded-2xl bg-[#4ADE80] text-[#05070B]"
        onClick={onComplete}
      >
        Mark complete
      </Button>
    </div>
  );
}
