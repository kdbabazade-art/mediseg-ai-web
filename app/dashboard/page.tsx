import type { Metadata } from "next";
import Link from "next/link";
import { Brain, FileText, Loader2, TrendingUp } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getCasesPerDayLast7Days } from "@/lib/chart-data";
import { ClinicalDisclaimer } from "@/components/clinical-disclaimer";
import { CaseCard } from "@/components/case-card";
import { DashboardChart } from "@/components/dashboard-chart";
import { StatsCard } from "@/components/stats-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) return null;

  const visibility =
    session.user.role === "ADMIN"
      ? {}
      : {
          userId: session.user.id,
        };

  const [caseCount, reportCount, highRisk, recent, chartData] = await Promise.all([
    prisma.case.count({ where: visibility }),
    prisma.report.count({
      where:
        session.user.role === "ADMIN"
          ? {}
          : { case: { userId: session.user.id } },
    }),
    prisma.case.count({
      where: {
        ...visibility,
        riskScore: { gte: 0.65 },
        status: "COMPLETE",
      },
    }),
    prisma.case.findMany({
      where: visibility,
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    getCasesPerDayLast7Days(),
  ]);

  const analyzing = await prisma.case.count({
    where: { ...visibility, status: "ANALYZING" },
  });

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-50">Operations</h1>
            <Badge variant="outline" className="border-slate-700 text-slate-300">
              {session.user.role}
            </Badge>
          </div>
          <p className="mt-2 text-slate-400">
            Live triage snapshot for your organization — AI highlights, clinicians decide.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/upload">New intake</Link>
        </Button>
      </div>

      <ClinicalDisclaimer />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total cases"
          value={String(caseCount)}
          hint="Includes all pipeline stages"
          icon={Brain}
          delay={0}
        />
        <StatsCard
          title="Reports"
          value={String(reportCount)}
          hint="Structured AI + clinician summaries"
          icon={FileText}
          delay={0.05}
        />
        <StatsCard
          title="High-attention complete"
          value={String(highRisk)}
          hint="Model risk score ≥ 65%"
          icon={TrendingUp}
          delay={0.1}
        />
        <StatsCard
          title="Analyzing now"
          value={String(analyzing)}
          hint="Awaiting AI callback"
          icon={Loader2}
          delay={0.15}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DashboardChart data={chartData} />
        </div>
        <div className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-950/40 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Priority cues
          </h2>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>Review elevated-risk cases before routine backlog.</li>
            <li>Correlate AI language with standard lexicon — avoid copy-forward into diagnosis.</li>
            <li>Ensure QA sampling includes medium-risk stratification.</li>
          </ul>
          <Button variant="secondary" className="w-full" asChild>
            <Link href="/dashboard/reports">Open reports</Link>
          </Button>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-50">Recent cases</h2>
          <Link href="/dashboard/upload" className="text-sm text-cyan-300 hover:underline">
            Upload scan
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-800 p-10 text-center text-slate-500">
            No cases yet. Start with a synthetic upload to see the full pipeline.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {recent.map((c) => (
              <CaseCard key={c.id} c={c} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
