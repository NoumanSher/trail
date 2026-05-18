import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  ShieldCheck,
  FileText,
  Bell,
  CreditCard,
  HelpCircle,
  Activity,
} from "lucide-react";
import { NavGroup } from "@/types/navigation";

export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/",
        icon: LayoutDashboard,
      },
      {
        label: "Analytics",
        href: "/analytics",
        icon: BarChart3,
      },
      {
        label: "Activity",
        href: "/activity",
        icon: Activity,
        badge: "New",
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        label: "Users",
        href: "/users",
        icon: Users,
        badge: 24,
      },
      {
        label: "Reports",
        href: "/reports",
        icon: FileText,
      },
      {
        label: "Billing",
        href: "/billing",
        icon: CreditCard,
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        label: "Notifications",
        href: "/notifications",
        icon: Bell,
        badge: 3,
      },
      {
        label: "Permissions",
        href: "/permissions",
        icon: ShieldCheck,
      },
      {
        label: "Settings",
        href: "/settings",
        icon: Settings,
      },
      {
        label: "Help & Support",
        href: "/help",
        icon: HelpCircle,
      },
    ],
  },
];

export const APP_NAME = "NexAdmin";
export const APP_VERSION = "v1.0.0";
