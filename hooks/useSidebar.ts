"use client";

import { useContext } from "react";
import { SidebarContext } from "@/contexts/SidebarContext";
import { SidebarContextValue } from "@/types/navigation";

/**
 * Typed hook to access the SidebarContext.
 * Must be used inside <SidebarProvider>.
 */
export function useSidebar(): SidebarContextValue {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error("useSidebar must be used within a <SidebarProvider>");
  }
  return ctx;
}
