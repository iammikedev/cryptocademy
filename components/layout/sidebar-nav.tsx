"use client";

import {
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Gauge,
  GraduationCap,
  Medal,
  NotebookPen,
  Settings,
  UserRound,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: Gauge },
  { label: "Learn", href: "/learn", icon: GraduationCap },
  { label: "Practice", href: "/practice/simulator", icon: BarChart3 },
  { label: "Journal", href: "/journal", icon: NotebookPen },
  { label: "Analytics", href: "/analytics", icon: BookOpen },
  { label: "Tools", href: "/tools/position-size", icon: Wrench },
  { label: "Glossary", href: "/glossary", icon: BookOpen },
  { label: "Achievements", href: "/achievements", icon: Award },
  { label: "Leaderboard", href: "/leaderboard", icon: Medal },
  { label: "Profile", href: "/profile", icon: UserRound },
  { label: "Tutor", href: "/tutor", icon: Bot },
  { label: "Settings", href: "/settings", icon: Settings },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="flex flex-col gap-1 p-3">
      {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const active = isActive(pathname, href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-secondary text-secondary-foreground"
                : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
