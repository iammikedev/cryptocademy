"use client";

import { Download, Eraser, RotateCcw, Trash2, Upload } from "lucide-react";
import Link from "next/link";
import { type ChangeEvent, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { useProgressStore } from "@/features/progress";
import { DataPortability } from "@/features/settings/components/data-portability";
import { SettingsCard } from "@/features/settings/components/settings-card";
import { SettingsResetDialog } from "@/features/settings/components/settings-reset-dialog";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { useSettings } from "@/features/settings/hooks/use-settings";
import {
  parseSettingsImport,
  serializeSettingsExport,
} from "@/features/settings/utils/persistence";
import { cn } from "@/lib/utils";

interface SectionProps {
  hidden?: boolean;
}

export function DataSettingsSection({ hidden }: SectionProps) {
  const { settings, replaceSettings, resetSettings } = useSettings();
  const resetProgress = useProgressStore((state) => state.resetProgress);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<{ tone: "success" | "error"; text: string } | null>(
    null,
  );

  function handleExportSettings() {
    const json = serializeSettingsExport(settings);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cfa-settings-export.json";
    link.click();
    URL.revokeObjectURL(url);
    setFeedback({ tone: "success", text: "Settings exported." });
  }

  function handleImportSettings(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      const result = parseSettingsImport(text);
      if (!result.success) {
        setFeedback({ tone: "error", text: result.error });
        return;
      }
      replaceSettings(result.settings);
      setFeedback({ tone: "success", text: "Settings imported." });
    };
    reader.readAsText(file);
  }

  function clearCache() {
    try {
      const keys = Object.keys(localStorage).filter(
        (key) =>
          key.startsWith("cfa-") &&
          key !== "cfa-progress" &&
          key !== "cfa-journal" &&
          key !== "cfa-settings",
      );
      for (const key of keys) {
        localStorage.removeItem(key);
      }
      setFeedback({ tone: "success", text: "Non-essential cache cleared." });
    } catch {
      setFeedback({ tone: "error", text: "Could not clear cache on this device." });
    }
  }

  return (
    <SettingsSection
      id="data"
      title="Data"
      description="Export, import, and reset controls. Progress and journal stay on this device."
      hidden={hidden}
    >
      <SettingsCard title="Settings portability" description="Move preferences between devices.">
        <div className="flex flex-col gap-2 px-1 py-2 sm:flex-row sm:flex-wrap sm:gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={handleExportSettings}
          >
            <Download className="size-4" aria-hidden="true" />
            Export settings
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="size-4" aria-hidden="true" />
            Import settings
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImportSettings}
          />
          <SettingsResetDialog
            title="Reset all settings?"
            description="This restores every preference to its default value. Progress and journal data are not affected."
            confirmLabel="Reset settings"
            triggerLabel="Reset settings"
            triggerVariant="outline"
            icon={<RotateCcw className="size-4" aria-hidden="true" />}
            onConfirm={() => {
              resetSettings();
              setFeedback({ tone: "success", text: "Settings restored to defaults." });
            }}
          />
        </div>
        {feedback ? (
          <p
            className={cn(
              "px-1 text-sm",
              feedback.tone === "success" ? "text-foreground" : "text-destructive",
            )}
          >
            {feedback.text}
          </p>
        ) : null}
      </SettingsCard>

      <DataPortability />

      <SettingsCard title="Maintenance" description="Clear local caches and revisit onboarding.">
        <div className="flex flex-col gap-2 px-1 py-2 sm:flex-row sm:flex-wrap sm:gap-3">
          <Button type="button" variant="outline" size="sm" className="gap-1.5" onClick={clearCache}>
            <Eraser className="size-4" aria-hidden="true" />
            Clear cache
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/onboarding">Reset onboarding</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/settings/account">Account</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/settings/billing">Billing</Link>
          </Button>
          <SettingsResetDialog
            title="Reset all progress?"
            description="Clears completed lessons, XP, streaks, and onboarding from this device. This cannot be undone."
            confirmLabel="Reset progress"
            triggerLabel="Clear simulator history & progress"
            icon={<Trash2 className="size-4" aria-hidden="true" />}
            onConfirm={() => resetProgress()}
          />
        </div>
      </SettingsCard>
    </SettingsSection>
  );
}
