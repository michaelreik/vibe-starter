"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  StickyNote,
  UserRound,
} from "lucide-react";
import { signOut } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    isActive: (pathname: string) => pathname === "/dashboard",
  },
  {
    href: "/notes",
    label: "Notes",
    icon: StickyNote,
    isActive: (pathname: string) => pathname.startsWith("/notes"),
  },
  {
    href: "/account",
    label: "Account",
    icon: UserRound,
    isActive: (pathname: string) => pathname.startsWith("/account"),
  },
];

export function AppSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-dvh min-h-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center justify-center border-b border-sidebar-border px-3 md:justify-start md:px-4">
        <Link
          href="/dashboard"
          className="flex min-w-0 items-center gap-3 font-semibold"
          aria-label="vibe-starter dashboard"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-sidebar-primary text-sm font-bold text-sidebar-primary-foreground">
            VS
          </span>
          <span className="hidden truncate md:block">vibe-starter</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Main navigation">
        {navigation.map((item) => {
          const active = item.isActive(pathname);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              title={item.label}
              className={cn(
                "flex h-10 items-center justify-center gap-3 rounded-lg px-0 text-sm font-medium transition-colors md:justify-start md:px-3",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="hidden truncate md:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-sidebar-border p-3 md:p-4">
        <div className="hidden min-w-0 md:block">
          <p className="text-xs font-medium text-sidebar-foreground/60">
            Signed in
          </p>
          <p className="truncate text-sm">{userEmail}</p>
        </div>
        <div className="flex flex-col items-center gap-2 md:flex-row">
          <ThemeToggle />
          <form action={signOut} className="w-full">
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              className="h-10 w-full justify-center px-0 md:justify-start md:px-3"
              title="Sign out"
            >
              <LogOut className="size-4" aria-hidden="true" />
              <span className="hidden md:inline">Sign out</span>
            </Button>
          </form>
        </div>
      </div>
    </aside>
  );
}
