import React from "react";
import { APP_NAME, APP_VERSION } from "@/lib/constants/navigation";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="shrink-0 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-6 py-3">
        {/* Brand */}
        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-violet-500" />
          <span className="text-xs font-medium">
            {APP_NAME}{" "}
            <span className="text-slate-300 dark:text-slate-600">
              {APP_VERSION}
            </span>
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-slate-600 dark:text-slate-400">
            {APP_NAME}
          </span>
          . All rights reserved.
        </p>

        {/* Status indicator */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          All systems operational
        </div>
      </div>
    </footer>
  );
}
