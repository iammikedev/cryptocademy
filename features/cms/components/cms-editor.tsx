"use client";

import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { CmsDocument, CmsDocumentDraft, CmsDocumentStatus } from "@/features/cms/types/cms-document";

interface CmsEditorProps {
  document?: CmsDocument;
  onSubmit: (draft: CmsDocumentDraft) => void;
  onDelete?: () => void;
  submitLabel?: string;
}

/**
 * Title + status + markdown body form. Renders the body as plain preformatted text for the
 * preview — no MDX compiler, this is an authoring scaffold, not the published lesson renderer.
 */
export function CmsEditor({ document, onSubmit, onDelete, submitLabel = "Save document" }: CmsEditorProps) {
  const [title, setTitle] = useState(document?.title ?? "");
  const [bodyMarkdown, setBodyMarkdown] = useState(document?.bodyMarkdown ?? "");
  const [status, setStatus] = useState<CmsDocumentStatus>(document?.status ?? "draft");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !bodyMarkdown.trim()) return;

    onSubmit({
      id: document?.id,
      slug: document?.slug ?? "",
      title: title.trim(),
      bodyMarkdown,
      status,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cms-title">Title</Label>
        <Input
          id="cms-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Document title"
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cms-status">Status</Label>
        <Select value={status} onValueChange={(value) => setStatus(value as CmsDocumentStatus)}>
          <SelectTrigger id="cms-status" className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="published">Published</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cms-body">Body (markdown)</Label>
        <Textarea
          id="cms-body"
          value={bodyMarkdown}
          onChange={(event) => setBodyMarkdown(event.target.value)}
          rows={10}
          placeholder="# Heading&#10;&#10;Body copy..."
          required
        />
      </div>

      <div className="rounded-md border border-dashed border-border p-3">
        <p className="mb-2 text-xs font-medium text-muted-foreground">Preview (raw markdown)</p>
        <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap font-sans text-xs text-muted-foreground">
          {bodyMarkdown || "Nothing to preview yet."}
        </pre>
      </div>

      <div className="flex justify-between gap-2">
        {onDelete ? (
          <Button type="button" variant="destructive" size="sm" onClick={onDelete}>
            Delete
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit" size="sm">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
