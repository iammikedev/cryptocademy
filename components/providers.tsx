/**
 * Client providers shell.
 * Wire ThemeProvider, QueryClientProvider, etc. when feature work begins.
 * Keep this file as the single client boundary for app-wide providers.
 */
"use client";

import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
