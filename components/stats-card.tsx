"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatsCard({
  title,
  value,
  hint,
  icon: Icon,
  className,
  delay = 0,
}: {
  title: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card className={cn("overflow-hidden", className)}>
        <CardContent className="flex items-start justify-between gap-4 p-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{title}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">{value}</p>
            {hint ? <p className="mt-2 text-xs text-slate-500">{hint}</p> : null}
          </div>
          <div className="grid size-11 place-items-center rounded-2xl bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/20">
            <Icon className="size-5" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
