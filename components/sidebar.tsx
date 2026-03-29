"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Upload,
  FileText,
  Shield,
  Users,
  LogOut,
  Stethoscope,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Role } from "@prisma/client";

const items = (role: Role) => {
  const base = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/upload", label: "Upload", icon: Upload },
    { href: "/dashboard/reports", label: "Reports", icon: FileText },
  ];
  if (role === "ADMIN") {
    return [
      ...base,
      { href: "/admin", label: "Admin", icon: Shield },
      { href: "/admin/users", label: "Users", icon: Users },
    ];
  }
  return base;
};

export function Sidebar({
  userName,
  userRole,
  userEmail,
}: {
  userName: string | null | undefined;
  userRole: Role;
  userEmail: string | null | undefined;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-800/80 bg-slate-950/60">
      <div className="flex items-center gap-2 px-5 py-6">
        <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-500 text-sm font-bold text-slate-950">
          M
        </span>
        <div>
          <div className="text-sm font-semibold text-slate-50">MediSeg AI</div>
          <div className="text-xs text-slate-500">Clinical support</div>
        </div>
      </div>
      <Separator />
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {items(userRole).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-slate-900 text-cyan-200 shadow-inner shadow-cyan-500/10"
                  : "text-slate-400 hover:bg-slate-900/80 hover:text-slate-100"
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-3 p-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Stethoscope className="size-3.5" />
            {userRole}
          </div>
          <div className="mt-1 truncate text-sm font-medium text-slate-100">
            {userName || "User"}
          </div>
          <div className="truncate text-xs text-slate-500">{userEmail}</div>
        </div>
        <Button
          variant="secondary"
          className="w-full justify-center gap-2"
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
        >
          <LogOut className="size-4" />
          Sign out
        </Button>
      </div>
    </aside>
  );
}
