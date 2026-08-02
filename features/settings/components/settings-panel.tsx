"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useProgressStore } from "@/features/progress";
import { DataPortability } from "@/features/settings/components/data-portability";

export function SettingsPanel() {
  const [resetOpen, setResetOpen] = useState(false);
  const reducedMotion = useProgressStore((state) => state.reducedMotion);
  const setReducedMotion = useProgressStore((state) => state.setReducedMotion);
  const resetProgress = useProgressStore((state) => state.resetProgress);

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Preferences</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <Label htmlFor="reduced-motion">Reduced motion</Label>
            <CardDescription>Minimize chart and transition animations across the app.</CardDescription>
          </div>
          <Switch id="reduced-motion" checked={reducedMotion} onCheckedChange={setReducedMotion} />
        </CardContent>
      </Card>

      <DataPortability />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Account</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <Button asChild variant="outline" size="sm">
            <Link href="/settings/account">Account details</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/settings/billing">Billing</Link>
          </Button>
        </CardContent>
      </Card>

      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle className="text-base">Reset progress</CardTitle>
          <CardDescription>
            Clears completed lessons, XP, streaks, and onboarding from this device. This cannot be
            undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog open={resetOpen} onOpenChange={setResetOpen}>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <RotateCcw className="size-4" aria-hidden="true" />
                Reset all progress
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Reset all progress?</AlertDialogTitle>
                <AlertDialogDescription>
                  This clears completed lessons, XP, streaks, and your onboarding path from this
                  device. This cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    resetProgress();
                    setResetOpen(false);
                  }}
                >
                  Reset progress
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
