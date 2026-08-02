import { PageHeader } from "@/components/layout";
import { RiskCalculatorForm } from "@/features/risk-tools";

export default function RiskToolPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Risk Calculator"
        description="Model risk-per-trade, daily/weekly loss limits, and reward-to-risk against a simulated account."
      />
      <RiskCalculatorForm />
    </div>
  );
}
