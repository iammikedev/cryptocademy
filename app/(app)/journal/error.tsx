"use client";

import { Button } from "@/components/ui/button";

interface JournalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function JournalError({ reset }: JournalErrorProps) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold tracking-tight">Journal failed to load</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Something went wrong rendering the trade journal. Your local data should still be safe.
        </p>
      </div>
      <Button type="button" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
