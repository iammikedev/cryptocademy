import { PageHeader } from "@/components/layout";
import { PositionSizeForm } from "@/features/risk-tools";
import { SimulatedBadge } from "@/shared/components/simulated-badge";

export default function PositionSizeToolPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Position Size Calculator"
        description="Calculate contract size from account risk and stop distance — for simulated planning only."
        actions={<SimulatedBadge />}
      />
      <PositionSizeForm />
    </div>
  );
}
