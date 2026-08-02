import { PageHeader } from "@/components/layout";
import { BadgeGrid } from "@/features/progress";

export default function AchievementsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Achievements"
        description="Milestones earned across lessons and simulated practice."
      />
      <BadgeGrid />
    </div>
  );
}
