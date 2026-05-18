import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StoreProvider } from "@/store/StoreProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NexAdmin — Enterprise Administration Platform",
    template: "%s | NexAdmin",
  },
  description:
    "NexAdmin is a professional, enterprise-grade admin panel built with Next.js, Shadcn UI, and TypeScript.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="h-full font-sans antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <StoreProvider>
          <TooltipProvider delay={300}>{children}</TooltipProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
