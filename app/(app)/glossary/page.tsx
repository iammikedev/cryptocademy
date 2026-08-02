import { PageHeader } from "@/components/layout";
import { getAllGlossaryTerms, GlossaryList } from "@/features/glossary";

export default function GlossaryPage() {
  const terms = getAllGlossaryTerms();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Glossary"
        description="Canonical definitions for trading and market-structure terms used across lessons."
      />
      <GlossaryList terms={terms} />
    </div>
  );
}
