import { PageHeader } from "@/components/layout";
import { ProfilePageClient } from "@/features/home/components/profile-page-client";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Profile"
        description="Your level, streaks, achievements, and mission progress."
      />
      <ProfilePageClient />
    </div>
  );
}
