"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { JournalEditor } from "@/features/journal/components/journal-editor";
import { useJournalStore } from "@/features/journal/stores/journal-store";
import { EmptyState } from "@/shared/components/empty-state";
import { MISTAKE_TAG_LABELS } from "@/shared/scoring";

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function JournalList() {
  const entries = useJournalStore((state) => state.entries);
  const addEntry = useJournalStore((state) => state.addEntry);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <Button type="button" onClick={() => setDialogOpen(true)} className="gap-1.5">
            <Plus aria-hidden="true" />
            New entry
          </Button>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New journal entry</DialogTitle>
            </DialogHeader>
            <JournalEditor
              onSubmit={(draft) => {
                addEntry(draft);
                setDialogOpen(false);
              }}
              onCancel={() => setDialogOpen(false)}
              submitLabel="Create entry"
            />
          </DialogContent>
        </Dialog>
      </div>

      {entries.length === 0 ? (
        <EmptyState
          title="No journal entries yet"
          description="Log a reflection after your next simulated trade."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {entries.map((entry) => (
            <Link key={entry.id} href={`/journal/${entry.id}`}>
              <Card className="transition-colors hover:border-primary/60">
                <CardHeader className="flex flex-row items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <CardTitle className="text-base">{entry.title}</CardTitle>
                    <span className="text-xs text-muted-foreground">{formatDate(entry.createdAt)}</span>
                  </div>
                  {entry.processScore !== undefined ? (
                    <Badge variant="outline">Score {entry.processScore}</Badge>
                  ) : null}
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <p className="line-clamp-2 text-sm text-muted-foreground">{entry.body}</p>
                  {entry.mistakeTags && entry.mistakeTags.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {entry.mistakeTags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {MISTAKE_TAG_LABELS[tag].label}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
