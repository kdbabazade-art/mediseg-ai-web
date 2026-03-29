"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#product", label: "Product" },
  { href: "#workflow", label: "Workflow" },
  { href: "#solutions", label: "Solutions" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onLanding = pathname === "/";

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-500 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/25">
            M
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight text-slate-50">MediSeg AI</div>
            <div className="text-[11px] text-slate-400">Clinical imaging intelligence</div>
          </div>
        </Link>

        {onLanding ? (
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-300 transition hover:text-cyan-300"
              >
                {l.label}
              </a>
            ))}
          </nav>
        ) : (
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/dashboard" className="text-sm text-slate-300 hover:text-cyan-300">
              Dashboard
            </Link>
            <Link href="/dashboard/upload" className="text-sm text-slate-300 hover:text-cyan-300">
              Upload
            </Link>
          </nav>
        )}

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" asChild>
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Start triage demo</Link>
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden rounded-xl border border-slate-800 p-2 text-slate-200"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "md:hidden",
          open ? "max-h-96 border-t border-slate-800/80" : "max-h-0 overflow-hidden"
        )}
      >
        <div className="flex flex-col gap-2 px-4 py-4">
          {onLanding &&
            links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          <Link
            href="/login"
            className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
            onClick={() => setOpen(false)}
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-xl px-3 py-2 text-sm text-cyan-200 hover:bg-slate-900"
            onClick={() => setOpen(false)}
          >
            Start triage demo
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
