import type { Metadata } from "next";
import {
  Users,
  TrendingUp,
  ShoppingCart,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Clock,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const metadata: Metadata = {
  title: "Dashboard",
};

// ---------------------------------------------------------------------------
// Static demo data
// ---------------------------------------------------------------------------
const STATS = [
  {
    label: "Total Users",
    value: "24,521",
    change: "+12.5%",
    trend: "up" as const,
    icon: Users,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/40",
  },
  {
    label: "Monthly Revenue",
    value: "$84,240",
    change: "+8.2%",
    trend: "up" as const,
    icon: DollarSign,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
  },
  {
    label: "New Orders",
    value: "1,893",
    change: "-3.1%",
    trend: "down" as const,
    icon: ShoppingCart,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/40",
  },
  {
    label: "Growth Rate",
    value: "18.7%",
    change: "+4.6%",
    trend: "up" as const,
    icon: TrendingUp,
    color: "text-sky-600 dark:text-sky-400",
    bg: "bg-sky-50 dark:bg-sky-950/40",
  },
];

const RECENT_ACTIVITY = [
  { user: "Sarah Connor", action: "Created a new report", time: "2m ago", initials: "SC", role: "Editor" },
  { user: "John Matrix", action: "Updated billing settings", time: "14m ago", initials: "JM", role: "Admin" },
  { user: "Ellen Ripley", action: "Invited 3 new users", time: "1h ago", initials: "ER", role: "Admin" },
  { user: "James Cameron", action: "Exported analytics data", time: "2h ago", initials: "JC", role: "Viewer" },
  { user: "Kyle Reese", action: "Changed notification preferences", time: "3h ago", initials: "KR", role: "Editor" },
];

const QUICK_STATS = [
  { label: "Active Sessions", value: "342", icon: Activity },
  { label: "Avg. Response Time", value: "124ms", icon: Clock },
];

// ---------------------------------------------------------------------------
// Components
// ---------------------------------------------------------------------------
function StatCard({
  label,
  value,
  change,
  trend,
  icon: Icon,
  color,
  bg,
}: (typeof STATS)[number]) {
  const isUp = trend === "up";
  return (
    <Card className="relative overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div>
          <CardDescription className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            {label}
          </CardDescription>
          <CardTitle className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
            {value}
          </CardTitle>
        </div>
        <span className={`flex items-center justify-center w-10 h-10 rounded-xl ${bg}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </span>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-1">
          {isUp ? (
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />
          )}
          <span
            className={`text-xs font-semibold ${isUp
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
              }`}
          >
            {change}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500">
            vs last month
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Welcome back! Here&apos;s what&apos;s happening today.
        </p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity — 2/3 width */}
        <Card className="lg:col-span-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold text-slate-800 dark:text-slate-100">
                Recent Activity
              </CardTitle>
              <button className="text-xs text-violet-600 dark:text-violet-400 hover:underline font-medium">
                View all
              </button>
            </div>
          </CardHeader>
          <CardContent className="space-y-0 divide-y divide-slate-100 dark:divide-slate-800">
            {RECENT_ACTIVITY.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <Avatar className="w-8 h-8 shrink-0">
                  <AvatarFallback className="bg-gradient-to-br from-violet-500 to-indigo-500 text-white text-xs font-semibold">
                    {item.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                    {item.user}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 truncate">
                    {item.action}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">
                    {item.time}
                  </span>
                  <Badge
                    variant="secondary"
                    className="text-[10px] h-4 px-1.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-0"
                  >
                    {item.role}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Right column */}
        <div className="space-y-4">
          {/* Quick stats */}
          {QUICK_STATS.map(({ label, value, icon: Icon }) => (
            <Card
              key={label}
              className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm"
            >
              <CardContent className="flex items-center gap-4 pt-5 pb-5">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/40">
                  <Icon className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                </span>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {value}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    {label}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* System health */}
          <Card className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                System Health
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "API", value: 99 },
                { label: "Database", value: 87 },
                { label: "Storage", value: 62 },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {label}
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {value}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-700"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
