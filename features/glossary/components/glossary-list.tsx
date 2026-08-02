"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { GlossaryTerm } from "@/features/glossary/data/terms";

interface GlossaryListProps {
  terms: GlossaryTerm[];
}

export function GlossaryList({ terms }: GlossaryListProps) {
  const [query, setQuery] = useState("");

  const filteredTerms = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return terms;
    }
    return terms.filter(
      (term) =>
        term.term.toLowerCase().includes(normalized) || term.definition.toLowerCase().includes(normalized),
    );
  }, [terms, query]);

  return (
    <div className="flex flex-col gap-4">
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search terms..."
        aria-label="Search glossary terms"
        className="max-w-sm"
      />
      {filteredTerms.length === 0 ? (
        <p className="text-sm text-muted-foreground">No terms match &ldquo;{query}&rdquo;.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredTerms.map((term) => (
            <Link key={term.id} href={`/glossary/${term.id}`}>
              <Card className="h-full transition-colors hover:border-primary/60">
                <CardHeader>
                  <CardTitle className="text-base">{term.term}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3">{term.definition}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
