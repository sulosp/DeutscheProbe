"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { PrivateExamProvider } from "@/components/private-exams";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange storageKey="deutscheprobe-theme">
      <PrivateExamProvider>{children}</PrivateExamProvider>
    </ThemeProvider>
  );
}
