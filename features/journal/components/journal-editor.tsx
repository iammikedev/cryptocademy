"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { JournalEmotion, JournalEntry, JournalEntryDraft } from "@/features/journal/types";
import { MISTAKE_TAG_LABELS, type MistakeTag } from "@/shared/scoring";

const EMOTIONS: JournalEmotion[] = ["calm", "confident", "anxious", "fomo", "frustrated", "disciplined"];
const MISTAKE_TAGS = Object.keys(MISTAKE_TAG_LABELS) as MistakeTag[];

interface JournalEditorProps {
  initialEntry?: JournalEntry;
  onSubmit: (draft: JournalEntryDraft) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

export function JournalEditor({ initialEntry, onSubmit, onCancel, submitLabel = "Save entry" }: JournalEditorProps) {
  const [title, setTitle] = useState(initialEntry?.title ?? "");
  const [body, setBody] = useState(initialEntry?.body ?? "");
  const [emotion, setEmotion] = useState<JournalEmotion | "none">(initialEntry?.emotion ?? "none");
  const [mistakeTags, setMistakeTags] = useState<MistakeTag[]>(initialEntry?.mistakeTags ?? []);

  function toggleMistakeTag(tag: MistakeTag) {
    setMistakeTags((current) =>
      current.includes(tag) ? current.filter((value) => value !== tag) : [...current, tag],
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (title.trim() === "" || body.trim() === "") return;

    onSubmit({
      id: initialEntry?.id,
      createdAt: initialEntry?.createdAt,
      title: title.trim(),
      body: body.trim(),
      emotion: emotion === "none" ? undefined : emotion,
      mistakeTags: mistakeTags.length > 0 ? mistakeTags : undefined,
      scenarioId: initialEntry?.scenarioId,
      processScore: initialEntry?.processScore,
      lessonId: initialEntry?.lessonId,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="journal-title">Title</Label>
        <Input
          id="journal-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What happened?"
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="journal-body">Notes</Label>
        <Textarea
          id="journal-body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Describe the setup, your reasoning, and how you felt."
          rows={5}
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="journal-emotion">Emotion</Label>
        <Select value={emotion} onValueChange={(value) => setEmotion(value as JournalEmotion | "none")}>
          <SelectTrigger id="journal-emotion">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            {EMOTIONS.map((value) => (
              <SelectItem key={value} value={value}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Mistake tags</Label>
        <div className="flex flex-wrap gap-2">
          {MISTAKE_TAGS.map((tag) => {
            const active = mistakeTags.includes(tag);
            return (
              <Button
                key={tag}
                type="button"
                size="sm"
                variant={active ? "secondary" : "outline"}
                onClick={() => toggleMistakeTag(tag)}
              >
                {MISTAKE_TAG_LABELS[tag].label}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end gap-2">
        {onCancel ? (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
