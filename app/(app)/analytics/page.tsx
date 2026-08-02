import { PageHeader } from "@/components/layout";
import { AnalyticsDashboard } from "@/features/analytics";
import { PlanGate } from "@/features/saas";

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Analytics"
        description="Skill breadth, execution trends, and behavioral patterns derived from your lessons and journal."
      />
      <PlanGate feature="analytics">
        <AnalyticsDashboard />
      </PlanGate>
    </div>
  );
}
