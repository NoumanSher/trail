import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowLeft, Terminal, Layout } from "lucide-react";
import { NAV_GROUPS } from "@/lib/constants/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

// Generate dynamic metadata for SEO and tab titles
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pathname = "/" + slug.join("/");

  let label = "";
  for (const group of NAV_GROUPS) {
    const item = group.items.find((i) => i.href === pathname);
    if (item) {
      label = item.label;
      break;
    }
  }

  if (!label) {
    label = slug
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }

  return {
    title: `${label} (Coming Soon)`,
  };
}

export default async function ComingSoonPage({ params }: PageProps) {
  const { slug } = await params;
  const pathname = "/" + slug.join("/");

  // Search in NAV_GROUPS for matching navigation info
  let label = "";
  let PageIcon = Sparkles;

  for (const group of NAV_GROUPS) {
    const item = group.items.find((i) => i.href === pathname);
    if (item) {
      label = item.label;
      PageIcon = item.icon;
      break;
    }
  }

  // Fallback if the path isn't explicitly in the sidebar navigation
  if (!label) {
    label = slug
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-11rem)] px-4 py-8 animate-[fadeIn_0.4s_ease-out]">
      <Card className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl max-w-lg w-full overflow-hidden relative">
        {/* Visual gradient accent line at the top */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 animate-[shimmer_2s_infinite]" />

        <CardContent className="p-8 md:p-12 text-center flex flex-col items-center">
          {/* Feature Badge */}
          <Badge className="mb-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 border border-violet-100 dark:border-violet-900/50 hover:bg-violet-50 dark:hover:bg-violet-950/40 select-none">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            Feature in Development
          </Badge>

          {/* Central glowing icon layout */}
          <div className="relative mb-6">
            {/* Pulsing halo */}
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 opacity-20 dark:opacity-30 blur-md animate-pulse" />
            
            {/* The main icon frame */}
            <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-950/30 dark:to-indigo-950/30 border border-violet-100 dark:border-violet-900/30 shadow-inner">
              <PageIcon className="w-10 h-10 text-violet-600 dark:text-violet-400 transition-transform duration-300 hover:scale-110" />
            </div>
          </div>

          {/* Typography */}
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {label} Page
          </h1>
          
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-3 max-w-sm leading-relaxed">
            We are working hard to craft a premium administration experience for this section. Thank you for your patience!
          </p>

          {/* Development progress bar */}
          <div className="w-full max-w-xs mt-8 mb-6 space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Terminal className="w-3 h-3 text-slate-400" />
                Status: In Progress
              </span>
              <span className="text-violet-600 dark:text-violet-400">75%</span>
            </div>
            
            <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800/80 overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-800/40">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 shadow-md shadow-violet-500/25 transition-all duration-1000 ease-out" 
                style={{ width: "75%" }} 
              />
            </div>
          </div>

          {/* Return Action */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center mt-4">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "w-full sm:w-auto bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-medium px-6 py-2.5 rounded-xl shadow-lg shadow-violet-500/20 hover:shadow-xl transition-all duration-200 gap-2"
              )}
            >
              <Layout className="w-4 h-4" />
              Go to Dashboard
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
