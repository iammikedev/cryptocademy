"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ContinueButtonProps {
  onClick: () => void;
  label?: string;
}

export function ContinueButton({ onClick, label = "Continue" }: ContinueButtonProps) {
  return (
    <Button
      type="button"
      className="rounded-2xl bg-[var(--tr-accent)] px-5 text-[#05070B] hover:bg-[var(--tr-accent)]/90"
      onClick={onClick}
    >
      {label}
      <ArrowRight className="size-4" />
    </Button>
  );
}
