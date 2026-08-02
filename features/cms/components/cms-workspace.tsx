"use client";

import { Info, Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CmsEditor } from "@/features/cms/components/cms-editor";
import { CmsList } from "@/features/cms/components/cms-list";
import { useCmsStore } from "@/features/cms/stores/cms-store";
import { EmptyState } from "@/shared/components/empty-state";

/**
 * Two-pane content authoring workspace: a document list plus the editor for the current
 * selection. This is a content-ops authoring scaffold — it does not publish to the live
 * curriculum; lesson content still lives in `shared/content/lessons/`.
 */
export function CmsWorkspace() {
  const documents = useCmsStore((state) => state.documents);
  const createDocument = useCmsStore((state) => state.createDocument);
  const updateDocument = useCmsStore((state) => state.updateDocument);
  const deleteDocument = useCmsStore((state) => state.deleteDocument);
  const [selectedId, setSelectedId] = useState<string | null>(documents[0]?.id ?? null);
  const [creating, setCreating] = useState(false);

  const selectedDocument = documents.find((document) => document.id === selectedId) ?? null;

  function handleCreate() {
    setCreating(true);
    setSelectedId(null);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-2 rounded-md border border-border bg-muted/60 p-3 text-xs text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        <p>
          Authoring scaffold for content ops — drafts saved here stay local to this device and do
          not affect the published curriculum lessons.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[16rem_1fr]">
        <div className="flex flex-col gap-3">
          <Button type="button" size="sm" onClick={handleCreate} className="gap-1.5">
            <Plus className="size-4" aria-hidden="true" />
            New document
          </Button>
          {documents.length > 0 ? (
            <CmsList
              documents={documents}
              selectedId={creating ? null : selectedId}
              onSelect={(id) => {
                setCreating(false);
                setSelectedId(id);
              }}
            />
          ) : (
            <EmptyState title="No documents yet" description="Create your first draft." />
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {creating ? "New document" : (selectedDocument?.title ?? "Select a document")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {creating ? (
              <CmsEditor
                key="new"
                submitLabel="Create document"
                onSubmit={(draft) => {
                  const created = createDocument(draft);
                  setCreating(false);
                  setSelectedId(created.id);
                }}
              />
            ) : selectedDocument ? (
              <CmsEditor
                key={selectedDocument.id}
                document={selectedDocument}
                submitLabel="Save changes"
                onSubmit={(draft) => updateDocument(selectedDocument.id, draft)}
                onDelete={() => {
                  deleteDocument(selectedDocument.id);
                  setSelectedId(documents.find((document) => document.id !== selectedDocument.id)?.id ?? null);
                }}
              />
            ) : (
              <p className="text-sm text-muted-foreground">Choose a document from the list, or create a new one.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
