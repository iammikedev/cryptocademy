import type { ReactNode } from "react";

import { SidebarNav } from "@/components/layout/sidebar-nav";
import { TopBar } from "@/components/layout/top-bar";
import { ScrollArea } from "@/components/ui/scroll-area";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <TopBar />
      <div className="flex flex-1">
        <aside className="hidden w-60 shrink-0 border-r border-border md:block">
          <ScrollArea className="h-[calc(100vh-4.5rem)]">
            <SidebarNav />
          </ScrollArea>
        </aside>
        <main className="flex-1 overflow-x-hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
