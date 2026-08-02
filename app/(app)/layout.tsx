import type { ReactNode } from "react";

import { AppShell } from "@/components/layout";
import { CommandPaletteProvider } from "@/features/command-palette";
import { ProgressHydrator } from "@/features/progress";
import { AuthHydrator } from "@/features/saas";

export default function AppGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ProgressHydrator />
      <AuthHydrator />
      <CommandPaletteProvider />
      <AppShell>{children}</AppShell>
    </>
  );
}
