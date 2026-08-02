"use client";

import { useState } from "react";

import { JOURNAL_EMOTIONS } from "@/lib/academy/psychology/constants";
import type { JournalEmotion, PsychologyJournalEntry } from "@/types/psychology";

import { usePsychologyStore } from "../stores/psychology-store";
import { GlassCard } from "./glass-card";

const emptyForm = {
  emotionBefore: "calm" as JournalEmotion,
  emotionDuring: "discipline" as JournalEmotion,
  emotionAfter: "acceptance" as JournalEmotion,
  confidence: 5,
  mistakes: "",
  lessons: "",
  mood: 5,
  stressLevel: 3,
  sleepHours: 7,
  notes: "",
  outcome: "skipped" as PsychologyJournalEntry["outcome"],
};

export function JournalEntryForm() {
  const addJournalEntry = usePsychologyStore((s) => s.addJournalEntry);
  const [form, setForm] = useState(emptyForm);
  const [saved, setSaved] = useState(false);

  return (
    <GlassCard glow="blue" className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <EmotionSelect
          label="Emotion before"
          value={form.emotionBefore}
          onChange={(emotionBefore) => setForm((f) => ({ ...f, emotionBefore }))}
        />
        <EmotionSelect
          label="Emotion during"
          value={form.emotionDuring}
          onChange={(emotionDuring) => setForm((f) => ({ ...f, emotionDuring }))}
        />
        <EmotionSelect
          label="Emotion after"
          value={form.emotionAfter}
          onChange={(emotionAfter) => setForm((f) => ({ ...f, emotionAfter }))}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <NumberField
          label="Confidence"
          value={form.confidence}
          min={1}
          max={10}
          onChange={(confidence) => setForm((f) => ({ ...f, confidence }))}
        />
        <NumberField
          label="Mood"
          value={form.mood}
          min={1}
          max={10}
          onChange={(mood) => setForm((f) => ({ ...f, mood }))}
        />
        <NumberField
          label="Stress"
          value={form.stressLevel}
          min={1}
          max={10}
          onChange={(stressLevel) => setForm((f) => ({ ...f, stressLevel }))}
        />
        <NumberField
          label="Sleep hours"
          value={form.sleepHours}
          min={0}
          max={14}
          step={0.5}
          onChange={(sleepHours) => setForm((f) => ({ ...f, sleepHours }))}
        />
      </div>

      <label className="block space-y-1">
        <span className="text-[11px] text-white/40">Outcome</span>
        <select
          value={form.outcome}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              outcome: e.target.value as PsychologyJournalEntry["outcome"],
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <option value="win">Win</option>
          <option value="loss">Loss</option>
          <option value="breakeven">Breakeven</option>
          <option value="skipped">Skipped / no trade</option>
        </select>
      </label>

      <TextArea
        label="Mistakes"
        value={form.mistakes}
        onChange={(mistakes) => setForm((f) => ({ ...f, mistakes }))}
      />
      <TextArea
        label="Lessons"
        value={form.lessons}
        onChange={(lessons) => setForm((f) => ({ ...f, lessons }))}
      />
      <TextArea
        label="Notes"
        value={form.notes}
        onChange={(notes) => setForm((f) => ({ ...f, notes }))}
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            addJournalEntry(form);
            setForm(emptyForm);
            setSaved(true);
            window.setTimeout(() => setSaved(false), 2000);
          }}
          className="rounded-full bg-[#A78BFA] px-4 py-2 text-sm font-medium text-[#0B0F14] transition hover:bg-[#C4B5FD] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          Save entry
        </button>
        {saved ? <span className="text-xs text-[#4ADE80]">Saved locally</span> : null}
      </div>
    </GlassCard>
  );
}

export function JournalEntryList() {
  const entries = usePsychologyStore((s) => s.journalEntries);
  const deleteJournalEntry = usePsychologyStore((s) => s.deleteJournalEntry);

  if (entries.length === 0) {
    return (
      <p className="text-sm text-white/45">
        No personal entries yet — sample data will power the reflection dashboard until you log
        some.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {entries.map((entry) => (
        <li key={entry.id}>
          <GlassCard glow="none" className="space-y-2">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs text-white/40">
                  {new Date(entry.createdAt).toLocaleString()}
                </p>
                <p className="text-sm text-white/80">
                  {entry.emotionBefore} → {entry.emotionDuring} → {entry.emotionAfter}
                </p>
              </div>
              <button
                type="button"
                onClick={() => deleteJournalEntry(entry.id)}
                className="text-xs text-white/40 transition hover:text-[#EF4444] focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
              >
                Delete
              </button>
            </div>
            <p className="text-xs text-white/50">
              Confidence {entry.confidence}/10 · Stress {entry.stressLevel}/10 · Sleep{" "}
              {entry.sleepHours}h · {entry.outcome}
            </p>
            {entry.lessons ? (
              <p className="text-sm text-white/65">{entry.lessons}</p>
            ) : null}
          </GlassCard>
        </li>
      ))}
    </ul>
  );
}

function EmotionSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: JournalEmotion;
  onChange: (v: JournalEmotion) => void;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] text-white/40">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as JournalEmotion)}
        className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm capitalize text-white outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
      >
        {JOURNAL_EMOTIONS.map((emotion) => (
          <option key={emotion} value={emotion}>
            {emotion}
          </option>
        ))}
      </select>
    </label>
  );
}

function NumberField({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] text-white/40">
        {label}: {value}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#A78BFA]"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] text-white/40">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        className="w-full resize-y rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
      />
    </label>
  );
}
