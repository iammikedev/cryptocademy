"use client";

import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

import { PageHeader } from "@/components/layout";
import { SkeletonChart } from "@/features/chart";
import { useJournalStore } from "@/features/journal";
import { getScenario } from "@/features/simulator";
import { SimulatedBadge } from "@/shared/components/simulated-badge";

const SimulatorWorkspace = dynamic(
  () => import("@/features/simulator/components/simulator-workspace").then((mod) => mod.SimulatorWorkspace),
  { ssr: false, loading: () => <SkeletonChart height={420} /> },
);

export default function SimulatorScenarioPage() {
  const params = useParams<{ scenarioId: string }>();
  const scenarioId = params.scenarioId;
  const addEntry = useJournalStore((state) => state.addEntry);
  const scenario = getScenario(scenarioId);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={scenario?.title ?? "Scenario"}
        description={scenario?.description ?? "Unknown scenario."}
        actions={<SimulatedBadge />}
      />
      <SimulatorWorkspace
        scenarioId={scenarioId}
        onSaveToJournal={(draft) =>
          addEntry({
            title: draft.title,
            body: draft.body,
            mistakeTags: draft.mistakeTags,
            scenarioId: draft.scenarioId,
            processScore: draft.processScore,
          })
        }
      />
    </div>
  );
}
