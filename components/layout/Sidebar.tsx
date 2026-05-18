"use client";

import Link from "next/link";
import { useSidebar } from "@/hooks/useSidebar";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";
import { SidebarNav } from "@/components/layout/SidebarNav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { NAV_GROUPS, APP_NAME, APP_VERSION } from "@/lib/constants/navigation";
import { ShieldCheck, ChevronsLeft, ChevronsRight, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Sidebar inner content (shared by desktop + mobile sheet)
// ---------------------------------------------------------------------------
interface SidebarContentProps {
  isCollapsed: boolean;
  onNavigate?: () => void;
}

function SidebarInner({ isCollapsed, onNavigate }: SidebarContentProps) {
  const { toggleCollapsed } = useSidebar();
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const handleLogout = () => dispatch(logout());

  const initials = user?.firstName
    ? `${user.firstName[0]}${user.lastName?.[0] ?? ""}`.toUpperCase()
    : "AD";

  return (
    <div className="flex flex-col h-full">
      {/* ── Header ─────────────────────────────── */}
      <div
        className={cn(
          "flex items-center h-16 px-4 shrink-0",
          isCollapsed ? "justify-center" : "justify-between"
        )}
      >
        {!isCollapsed && (
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            onClick={onNavigate}
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-md shadow-violet-500/30">
              <ShieldCheck className="w-4 h-4 text-white" />
            </span>
            <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              {APP_NAME}
            </span>
          </Link>
        )}

        {isCollapsed && (
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-md shadow-violet-500/30">
            <ShieldCheck className="w-4 h-4 text-white" />
          </span>
        )}

        {/* Collapse toggle — desktop only */}
        <button
          onClick={toggleCollapsed}
          className={cn(
            "hidden lg:flex items-center justify-center w-6 h-6 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all",
            isCollapsed && "mt-0"
          )}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronsRight className="w-4 h-4" />
          ) : (
            <ChevronsLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      <Separator className="bg-slate-200 dark:bg-slate-800" />

      {/* ── Navigation ─────────────────────────── */}
      <SidebarNav
        groups={NAV_GROUPS}
        isCollapsed={isCollapsed}
        onNavigate={onNavigate}
      />

      <Separator className="bg-slate-200 dark:bg-slate-800" />

      {/* ── User Profile + Logout ───────────────── */}
      <div
        className={cn(
          "flex items-center gap-3 p-4 shrink-0",
          isCollapsed && "justify-center px-2"
        )}
      >
        <Avatar className="w-8 h-8 shrink-0 ring-2 ring-violet-200 dark:ring-violet-900">
          <AvatarFallback className="bg-gradient-to-br from-violet-600 to-indigo-600 text-white text-xs font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>

        {!isCollapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
              {user ? `${user.firstName} ${user.lastName}` : "Admin"}
            </p>
            <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
          </div>
        )}

        {!isCollapsed ? (
          <button
            onClick={handleLogout}
            className="shrink-0 text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-950/30"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        ) : (
          <Tooltip>
            <TooltipTrigger
              onClick={handleLogout}
              className="text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-950/30"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </TooltipTrigger>
            <TooltipContent side="right" className="text-xs">
              Logout
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* ── Version ─────────────────────────────── */}
      {!isCollapsed && (
        <p className="px-4 pb-3 text-[10px] text-slate-300 dark:text-slate-600">
          {APP_VERSION}
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Desktop Sidebar
// ---------------------------------------------------------------------------
function DesktopSidebar() {
  const { isCollapsed } = useSidebar();

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col h-screen sticky top-0 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-all duration-300 ease-in-out overflow-hidden",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <SidebarInner isCollapsed={isCollapsed} />
    </aside>
  );
}

// ---------------------------------------------------------------------------
// Mobile Sidebar (Sheet)
// ---------------------------------------------------------------------------
function MobileSidebar() {
  const { isMobileOpen, closeMobile } = useSidebar();

  return (
    <Sheet open={isMobileOpen} onOpenChange={closeMobile}>
      <SheetContent
        side="left"
        className="p-0 w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
      >
        <SidebarInner isCollapsed={false} onNavigate={closeMobile} />
      </SheetContent>
    </Sheet>
  );
}

// ---------------------------------------------------------------------------
// Public export — renders both, each handling its own visibility
// ---------------------------------------------------------------------------
export function Sidebar() {
  return (
    <>
      <DesktopSidebar />
      <MobileSidebar />
    </>
  );
}
