"use client";

import { CloudOff, RefreshCw } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { syncPush } from "@/features/saas/api/sync";
import { useAuthStore } from "@/features/saas/stores/auth-store";
import { canAccess } from "@/features/saas/utils/entitlements";
import { cn } from "@/lib/utils";

function formatSyncedAt(iso: string | null): string {
  if (!iso) return "Never synced";
  return `Last synced ${new Date(iso).toLocaleString()}`;
}

/** Cloud sync toggle + manual "sync now" — writes to the mock cloud backup in `features/saas/api/sync.ts`. */
export function SyncStatus() {
  const user = useAuthStore((state) => state.user);
  const syncEnabled = useAuthStore((state) => state.syncEnabled);
  const lastSyncedAt = useAuthStore((state) => state.lastSyncedAt);
  const enableSync = useAuthStore((state) => state.enableSync);
  const disableSync = useAuthStore((state) => state.disableSync);
  const [feedback, setFeedback] = useState<{ tone: "success" | "error"; text: string } | null>(null);

  const canSync = user ? canAccess(user.plan, "sync") : false;

  function handleToggle(checked: boolean) {
    if (checked) {
      enableSync();
    } else {
      disableSync();
    }
    setFeedback(null);
  }

  function handleSyncNow() {
    const result = syncPush();
    setFeedback(
      result.success
        ? { tone: "success", text: "Synced to the mock cloud backup." }
        : { tone: "error", text: result.error },
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-md border border-border p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="sync-enabled">Cloud sync</Label>
          <p className="text-xs text-muted-foreground">
            {canSync
              ? "Mirrors progress and journal entries to a local mock cloud backup."
              : "Upgrade to Pro to sync progress and journal entries across devices."}
          </p>
        </div>
        <Switch
          id="sync-enabled"
          checked={syncEnabled}
          onCheckedChange={handleToggle}
          disabled={!canSync}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {syncEnabled ? (
            <RefreshCw className="size-3.5" aria-hidden="true" />
          ) : (
            <CloudOff className="size-3.5" aria-hidden="true" />
          )}
          {formatSyncedAt(lastSyncedAt)}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleSyncNow}
          disabled={!syncEnabled}
        >
          Sync now
        </Button>
      </div>

      {feedback ? (
        <p className={cn("text-xs", feedback.tone === "success" ? "text-foreground" : "text-destructive")}>
          {feedback.text}
        </p>
      ) : null}
    </div>
  );
}
