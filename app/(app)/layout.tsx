import type { ReactNode } from "react";

import { AppShell } from "@/components/layout";
import { CommandPaletteProvider } from "@/features/command-palette";
import { ProgressHydrator, ProgressionProvider } from "@/features/progress";
import { AuthHydrator } from "@/features/saas";

export default function AppGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ProgressHydrator />
      <AuthHydrator />
      <CommandPaletteProvider />
      <ProgressionProvider>
        <AppShell>{children}</AppShell>
      </ProgressionProvider>
    </>
  );
}
