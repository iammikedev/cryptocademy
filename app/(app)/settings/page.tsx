import { PageHeader } from "@/components/layout";
import { SettingsPanel } from "@/features/settings";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Settings" description="Manage preferences and reset your simulated progress." />
      <SettingsPanel />
    </div>
  );
}
