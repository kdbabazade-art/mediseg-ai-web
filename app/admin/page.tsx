import type { Metadata } from "next";
import Link from "next/link";
import { Brain, FileText, Shield, Users } from "lucide-react";
import { prisma } from "@/lib/db";
import { ClinicalDisclaimer } from "@/components/clinical-disclaimer";
import { StatsCard } from "@/components/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminHomePage() {
  const [userCount, caseCount, reportCount] = await Promise.all([
    prisma.user.count(),
    prisma.case.count(),
    prisma.report.count(),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Shield className="size-8 text-cyan-300" />
          <h1 className="text-3xl font-semibold tracking-tight text-slate-50">Administration</h1>
        </div>
        <p className="mt-2 text-slate-400">
          Tenant-level metrics and user directory. Role editing controls ship in a future governance
          release — structure is isolated here.
        </p>
      </div>

      <ClinicalDisclaimer compact />

      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard title="Users" value={String(userCount)} icon={Users} delay={0} />
        <StatsCard title="Cases" value={String(caseCount)} icon={Brain} delay={0.05} />
        <StatsCard title="Reports" value={String(reportCount)} icon={FileText} delay={0.1} />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Directory</CardTitle>
          <Button variant="secondary" asChild>
            <Link href="/admin/users">Manage users</Link>
          </Button>
        </CardHeader>
        <CardContent className="text-sm text-slate-400">
          Use the user management screen to review account issuance. Deactivation and granular ACLs
          hook into the same Prisma models.
        </CardContent>
      </Card>
    </div>
  );
}
