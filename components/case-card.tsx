import Link from "next/link";
import { ArrowRight, Brain } from "lucide-react";
import type { Case, CaseStatus } from "@prisma/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function statusVariant(status: CaseStatus) {
  switch (status) {
    case "COMPLETE":
      return "success" as const;
    case "ANALYZING":
    case "PENDING":
      return "warn" as const;
    case "FAILED":
      return "danger" as const;
    default:
      return "secondary" as const;
  }
}

export function CaseCard({ c }: { c: Case }) {
  const risk =
    c.riskScore != null ? `${Math.round(c.riskScore * 100)}% model attention` : "Pending scoring";

  return (
    <Card className="group transition hover:border-cyan-500/30 hover:shadow-cyan-500/5">
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-2">
        <div>
          <CardTitle className="text-base font-semibold">{c.patientCode}</CardTitle>
          <p className="mt-1 text-xs text-slate-500">{c.imageType}</p>
        </div>
        <Badge variant={statusVariant(c.status)} className="capitalize">
          {c.status.toLowerCase()}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-3">
          <div
            className={cn(
              "grid size-10 place-items-center rounded-xl bg-gradient-to-br text-slate-950",
              c.riskScore != null && c.riskScore >= 0.65
                ? "from-rose-400 to-amber-400"
                : "from-cyan-400 to-emerald-400"
            )}
          >
            <Brain className="size-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500">Triage signal</p>
            <p className="truncate text-sm text-slate-200">{risk}</p>
          </div>
        </div>
        <Button variant="secondary" className="w-full justify-between" asChild>
          <Link href={`/dashboard/cases/${c.id}`}>
            Open case
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
