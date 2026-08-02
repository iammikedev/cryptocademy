import { PageHeader } from "@/components/layout";
import { CmsWorkspace } from "@/features/cms";
import { PlanGate } from "@/features/saas";

export default function CmsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Content Manager"
        description="Author and review supplementary curriculum documents."
      />
      <PlanGate feature="cms">
        <CmsWorkspace />
      </PlanGate>
    </div>
  );
}
