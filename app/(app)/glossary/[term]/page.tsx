import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout";
import { getGlossaryTerm, GlossaryTermDetail } from "@/features/glossary";

interface GlossaryTermPageProps {
  params: Promise<{ term: string }>;
}

export default async function GlossaryTermPage({ params }: GlossaryTermPageProps) {
  const { term: termId } = await params;
  const term = getGlossaryTerm(decodeURIComponent(termId));

  if (!term) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={term.term} description="Glossary definition" />
      <GlossaryTermDetail term={term} />
    </div>
  );
}
