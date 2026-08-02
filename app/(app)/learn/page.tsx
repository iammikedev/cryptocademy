import { PageHeader } from "@/components/layout";
import { LevelMap } from "@/features/academy";

export default function LearnPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Learn"
        description="Work through the curriculum from market fundamentals to systemization."
      />
      <LevelMap />
    </div>
  );
}
