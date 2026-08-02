import { PageHeader } from "@/components/layout";
import { ScenarioLibrary } from "@/features/simulator";
import { SimulatedBadge } from "@/shared/components/simulated-badge";

export default function SimulatorPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Simulator"
        description="Pick a scenario to practice reading market structure on a simulated feed. No real orders are placed."
        actions={<SimulatedBadge />}
      />
      <ScenarioLibrary />
    </div>
  );
}
