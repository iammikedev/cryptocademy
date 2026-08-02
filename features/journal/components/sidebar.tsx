"use client";

import {
  BarChart3,
  CalendarDays,
  Camera,
  ClipboardList,
  HeartPulse,
  LayoutDashboard,
  LineChart,
  OctagonAlert,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { JournalView } from "@/features/journal/types/trade";
import { cn } from "@/lib/utils";

const NAV_ITEMS: { id: JournalView; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "trades", label: "Trades", icon: ClipboardList },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "setups", label: "Setups", icon: Sparkles },
  { id: "mistakes", label: "Mistakes", icon: OctagonAlert },
  { id: "emotions", label: "Emotions", icon: HeartPulse },
  { id: "gallery", label: "Gallery", icon: Camera },
  { id: "review", label: "Monthly Review", icon: LineChart },
];

interface JournalSidebarProps {
  activeView: JournalView;
  onChange: (view: JournalView) => void;
}

export function JournalSidebar({ activeView, onChange }: JournalSidebarProps) {
  return (
    <nav
      aria-label="Journal sections"
      className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeView === item.id;
        return (
          <Button
            key={item.id}
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChange(item.id)}
            className={cn(
              "justify-start gap-2 whitespace-nowrap rounded-xl px-3",
              active && "bg-white/[0.08] text-foreground hover:bg-white/[0.1]",
            )}
            aria-current={active ? "page" : undefined}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {item.label}
          </Button>
        );
      })}
    </nav>
  );
}
