/**
 * Client providers shell.
 * Single client boundary for app-wide providers: theming, motion, and server-data caching.
 */
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { useState } from "react";

import { AnimationProvider } from "@/components/motion/animation-provider";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <AnimationProvider>{children}</AnimationProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
