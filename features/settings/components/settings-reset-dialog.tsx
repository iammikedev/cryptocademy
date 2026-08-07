"use client";

import type { ReactNode } from "react";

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

interface SettingsResetDialogProps {
  title: string;
  description: string;
  confirmLabel?: string;
  triggerLabel: string;
  triggerVariant?: "destructive" | "outline" | "secondary";
  onConfirm: () => void;
  icon?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function SettingsResetDialog({
  title,
  description,
  confirmLabel = "Reset",
  triggerLabel,
  triggerVariant = "destructive",
  onConfirm,
  icon,
  open,
  onOpenChange,
}: SettingsResetDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogTrigger asChild>
        <Button type="button" variant={triggerVariant} size="sm" className="gap-1.5">
          {icon}
          {triggerLabel}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>{confirmLabel}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
