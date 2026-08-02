import { PageHeader } from "@/components/layout";
import { JournalList } from "@/features/journal";

export default function JournalPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Journal"
        description="Log and review simulated trades to build self-awareness. Process, not P&L, is the focus."
      />
      <JournalList />
    </div>
  );
}
