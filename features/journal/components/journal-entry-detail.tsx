"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JournalEditor } from "@/features/journal/components/journal-editor";
import { useJournalStore } from "@/features/journal/stores/journal-store";
import { MISTAKE_TAG_LABELS } from "@/shared/scoring";

function formatDateTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

interface JournalEntryDetailProps {
  entryId: string;
}

export function JournalEntryDetail({ entryId }: JournalEntryDetailProps) {
  const router = useRouter();
  const entry = useJournalStore((state) => state.entries.find((candidate) => candidate.id === entryId));
  const updateEntry = useJournalStore((state) => state.updateEntry);
  const deleteEntry = useJournalStore((state) => state.deleteEntry);
  const [isEditing, setIsEditing] = useState(false);

  if (!entry) {
    return (
      <Card>
        <CardContent className="flex flex-col gap-3 py-8 text-center">
          <p className="text-sm text-muted-foreground">This journal entry could not be found.</p>
          <Link href="/journal" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            Back to journal
          </Link>
        </CardContent>
      </Card>
    );
  }

  if (isEditing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Edit entry</CardTitle>
        </CardHeader>
        <CardContent>
          <JournalEditor
            initialEntry={entry}
            submitLabel="Save changes"
            onCancel={() => setIsEditing(false)}
            onSubmit={(draft) => {
              updateEntry(entry.id, draft);
              setIsEditing(false);
            }}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Link
        href="/journal"
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to journal
      </Link>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-lg">{entry.title}</CardTitle>
            <span className="text-xs text-muted-foreground">{formatDateTime(entry.createdAt)}</span>
          </div>
          {entry.processScore !== undefined ? (
            <Badge variant="outline">Process score {entry.processScore}</Badge>
          ) : null}
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="whitespace-pre-wrap text-sm text-foreground">{entry.body}</p>

          <div className="flex flex-wrap gap-2">
            {entry.emotion ? <Badge variant="secondary">Felt {entry.emotion}</Badge> : null}
            {entry.scenarioId ? <Badge variant="outline">Scenario: {entry.scenarioId}</Badge> : null}
            {entry.lessonId ? <Badge variant="outline">Lesson: {entry.lessonId}</Badge> : null}
          </div>

          {entry.mistakeTags && entry.mistakeTags.length > 0 ? (
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-foreground">Mistakes flagged</span>
              <div className="flex flex-wrap gap-1.5">
                {entry.mistakeTags.map((tag) => (
                  <Badge key={tag} variant="secondary" title={MISTAKE_TAG_LABELS[tag].description}>
                    {MISTAKE_TAG_LABELS[tag].label}
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                deleteEntry(entry.id);
                router.push("/journal");
              }}
            >
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
