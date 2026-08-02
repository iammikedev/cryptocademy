import { PageHeader } from "@/components/layout";
import { PlanGate } from "@/features/saas";
import { TutorChat } from "@/features/tutor";

export default function TutorPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Tutor"
        description="Ask curriculum questions and get guided, canned explanations of concepts."
      />
      <PlanGate feature="tutor">
        <TutorChat />
      </PlanGate>
    </div>
  );
}
