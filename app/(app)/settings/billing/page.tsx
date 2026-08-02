import { PageHeader } from "@/components/layout";
import { BillingPlans } from "@/features/saas";

export default function BillingSettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Billing"
        description="Choose a plan. This is a mock checkout for the education platform — no real payment is processed."
      />
      <BillingPlans />
    </div>
  );
}
