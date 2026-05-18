"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavGroup } from "@/types/navigation";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  groups: NavGroup[];
  isCollapsed: boolean;
  onNavigate?: () => void;
}

export function SidebarNav({ groups, isCollapsed, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-6 scrollbar-thin">
      {groups.map((group) => (
        <div key={group.title}>
          {/* Group label — hidden when collapsed */}
          {!isCollapsed && (
            <p className="px-2 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {group.title}
            </p>
          )}

          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              const linkContent = (
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-all duration-150 relative",
                    isActive
                      ? "bg-violet-600 text-white shadow-md shadow-violet-500/20"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white",
                    isCollapsed && "justify-center px-2"
                  )}
                >
                  {/* Active indicator bar */}
                  {isActive && !isCollapsed && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-white/60 rounded-r-full" />
                  )}

                  <Icon
                    className={cn(
                      "shrink-0 transition-colors",
                      isCollapsed ? "w-5 h-5" : "w-4 h-4",
                      isActive
                        ? "text-white"
                        : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                    )}
                  />

                  {!isCollapsed && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge !== undefined && (
                        <Badge
                          className={cn(
                            "ml-auto h-5 min-w-5 px-1.5 text-[10px] font-semibold",
                            isActive
                              ? "bg-white/20 text-white border-0"
                              : "bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 border-0"
                          )}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </Link>
              );

              return (
                <li key={item.href}>
                  {isCollapsed ? (
                    <Tooltip>
                      <TooltipTrigger render={linkContent} />
                      <TooltipContent side="right" className="text-xs">
                        {item.label}
                        {item.badge !== undefined && (
                          <span className="ml-1.5 text-violet-400">
                            ({item.badge})
                          </span>
                        )}
                      </TooltipContent>
                    </Tooltip>
                  ) : (
                    linkContent
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
