import { PageHeader } from "@/components/layout";
import { AccountPanel } from "@/features/saas";

export default function AccountSettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Account" description="Profile, sign-in, and cloud sync for this device." />
      <AccountPanel />
    </div>
  );
}
