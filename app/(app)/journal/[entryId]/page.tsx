import { JournalEntryDetail } from "@/features/journal";

interface JournalEntryPageProps {
  params: Promise<{ entryId: string }>;
}

export default async function JournalEntryPage({ params }: JournalEntryPageProps) {
  const { entryId } = await params;

  return <JournalEntryDetail entryId={entryId} />;
}
