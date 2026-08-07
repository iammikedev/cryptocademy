"use client";

import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface SettingsBreadcrumbProps {
  section: string;
  className?: string;
}

export function SettingsBreadcrumb({ section, className }: SettingsBreadcrumbProps) {
  return (
    <nav aria-label="Settings breadcrumb" className={cn("text-sm text-muted-foreground", className)}>
      <ol className="flex items-center gap-1.5">
        <li>Settings</li>
        <li aria-hidden="true">
          <ChevronRight className="size-3.5 opacity-60" />
        </li>
        <li className="font-medium text-foreground" aria-current="page">
          {section}
        </li>
      </ol>
    </nav>
  );
}
