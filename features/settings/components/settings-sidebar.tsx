"use client";

import {
  Accessibility,
  Beaker,
  Bell,
  BookOpen,
  ChartCandlestick,
  Database,
  Info,
  LayoutDashboard,
  Palette,
  Shield,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";
import type {
  SettingsCategoryId,
  SettingsCategoryMeta,
} from "@/features/settings/types/settings";

const CATEGORY_ICONS: Record<SettingsCategoryId, LucideIcon> = {
  general: LayoutDashboard,
  appearance: Palette,
  learning: BookOpen,
  trading: ChartCandlestick,
  simulator: Sparkles,
  accessibility: Accessibility,
  notifications: Bell,
  data: Database,
  privacy: Shield,
  experimental: Beaker,
  about: Info,
};

interface SettingsSidebarProps {
  categories: SettingsCategoryMeta[];
  activeCategory: string;
  onSelect: (id: SettingsCategoryId) => void;
  className?: string;
}

export function SettingsSidebar({
  categories,
  activeCategory,
  onSelect,
  className,
}: SettingsSidebarProps) {
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(
    0,
    categories.findIndex((category) => category.id === activeCategory),
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const node = listRef.current;
      if (!node || !node.contains(document.activeElement)) return;
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const delta = event.key === "ArrowDown" ? 1 : -1;
      const next = (activeIndex + delta + categories.length) % categories.length;
      const nextId = categories[next]?.id;
      if (nextId) onSelect(nextId);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, categories, onSelect]);

  return (
    <nav
      aria-label="Settings categories"
      className={cn("flex flex-col gap-1", className)}
      ref={listRef}
    >
      {categories.map((category) => {
        const Icon = CATEGORY_ICONS[category.id];
        const active = category.id === activeCategory;
        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelect(category.id)}
            aria-current={active ? "true" : undefined}
            className={cn(
              "relative flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors",
              "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              active
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
            )}
          >
            {active && !reduced ? (
              <motion.span
                layoutId="settings-sidebar-indicator"
                className="absolute inset-0 rounded-xl bg-muted/70"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            {active && reduced ? (
              <span className="absolute inset-0 rounded-xl bg-muted/70" />
            ) : null}
            <Icon className="relative size-4 shrink-0" aria-hidden="true" />
            <span className="relative truncate">{category.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
