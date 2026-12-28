"use client";

import React from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { LeadModalProvider } from "./LeadModalProvider";

interface SubpageShellProps {
  children: React.ReactNode;
  defaultService?: string;
}

export function SubpageShell({ children, defaultService }: SubpageShellProps) {
  return (
    <LeadModalProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header isSubpage defaultService={defaultService} />

      <main id="main-content">{children}</main>

      <Footer />
      <FloatingActions />
    </LeadModalProvider>
  );
}
