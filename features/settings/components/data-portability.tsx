"use client";

import { Download, Upload } from "lucide-react";
import { type ChangeEvent, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  exportUserData,
  importUserData,
  serializeUserDataExport,
} from "@/features/settings/utils/export-import";
import { cn } from "@/lib/utils";

const EXPORT_FILE_NAME = "cfa-data-export.json";

interface ImportFeedback {
  tone: "success" | "error";
  text: string;
}

export function DataPortability() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<ImportFeedback | null>(null);

  function handleExport() {
    const json = serializeUserDataExport(exportUserData());
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = EXPORT_FILE_NAME;
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleImportFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      const result = importUserData(text);

      setFeedback(
        result.success
          ? {
              tone: "success",
              text: `Imported progress and ${result.journalEntryCount} journal ${
                result.journalEntryCount === 1 ? "entry" : "entries"
              }.`,
            }
          : { tone: "error", text: result.error },
      );
    };
    reader.readAsText(file);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Export / import data</CardTitle>
        <CardDescription>
          Back up your progress and journal to a file, or restore them on another device. Data stays
          on this device — nothing is uploaded anywhere.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
          <Button type="button" variant="outline" size="sm" onClick={handleExport} className="gap-1.5">
            <Download className="size-4" aria-hidden="true" />
            Export data
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="gap-1.5"
          >
            <Upload className="size-4" aria-hidden="true" />
            Import data
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImportFile}
          />
        </div>
        {feedback ? (
          <p
            className={cn(
              "text-sm",
              feedback.tone === "success" ? "text-foreground" : "text-destructive",
            )}
          >
            {feedback.text}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
