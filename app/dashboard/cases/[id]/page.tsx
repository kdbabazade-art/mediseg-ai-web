import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { ClinicalDisclaimer } from "@/components/clinical-disclaimer";
import { DoctorNoteForm } from "@/components/doctor-note-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { roleLabel } from "@/lib/roles";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { id } = await props.params;
  const c = await prisma.case.findUnique({ where: { id }, select: { patientCode: true } });
  return { title: c ? `Case ${c.patientCode}` : "Case" };
}

function statusBadge(status: string) {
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

export default async function CaseDetailPage(props: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const { id } = await props.params;

  const row = await prisma.case.findUnique({
    where: { id },
    include: {
      reports: { orderBy: { createdAt: "desc" } },
      events: { orderBy: { createdAt: "asc" } },
      user: { select: { name: true, email: true, role: true } },
    },
  });

  if (!row) notFound();

  const canView =
    session.user.role === "ADMIN" || row.userId === session.user.id;

  if (!canView) {
    redirect("/dashboard");
  }

  const heatmap = row.heatmapUrl || "/api/placeholder/heatmap";
  const scanSrc = row.imageUrl || "/api/placeholder/scan/default";

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-50">
              {row.patientCode}
            </h1>
            <Badge variant={statusBadge(row.status)} className="capitalize">
              {row.status.toLowerCase()}
            </Badge>
          </div>
          <p className="mt-2 text-slate-400">
            {row.imageType} · Received {new Date(row.createdAt).toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Owner: {row.user.name || row.user.email} ({roleLabel(row.user.role)})
          </p>
        </div>
        <Button variant="secondary" asChild>
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>

      <ClinicalDisclaimer />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Original study (preview)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <Image src={scanSrc} alt="Study preview placeholder" fill className="object-cover" unoptimized />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Replace DICOM web viewer integration in production; this MVP uses secure placeholder
              rendering.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Saliency / heatmap overlay</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <Image src={heatmap} alt="Heatmap overlay placeholder" fill className="object-cover" unoptimized />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Model risk score</CardTitle>
          </CardHeader>
          <CardContent>
            {row.riskScore != null ? (
              <div className="flex items-end gap-3">
                <span className="text-4xl font-semibold text-cyan-200">
                  {Math.round(row.riskScore * 100)}%
                </span>
                <span className="pb-1 text-sm text-slate-500">exploratory signal</span>
              </div>
            ) : (
              <p className="text-sm text-slate-500">Awaiting AI analysis output.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI-assisted summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-slate-300">
              {row.aiSummary ||
                "No summary yet — if analysis is queued, ensure the Python worker can reach the callback endpoint with a shared secret."}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Physician note</CardTitle>
        </CardHeader>
        <CardContent>
          <DoctorNoteForm caseId={row.id} initial={row.doctorNote} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Reports</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {row.reports.length === 0 ? (
            <p className="text-sm text-slate-500">No formal report objects linked yet.</p>
          ) : (
            row.reports.map((r) => (
              <div key={r.id} className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-4">
                <p className="font-medium text-slate-100">{r.title}</p>
                <p className="mt-2 text-sm text-slate-400">{r.summary}</p>
                <p className="mt-2 text-xs text-slate-600">
                  {new Date(r.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-0">
          {row.events.map((ev, idx) => (
            <div key={ev.id}>
              {idx > 0 ? <Separator className="my-4" /> : null}
              <div>
                <p className="text-sm font-medium text-slate-100">{ev.label}</p>
                {ev.detail ? <p className="text-xs text-slate-500">{ev.detail}</p> : null}
                <p className="mt-1 text-[11px] text-slate-600">
                  {new Date(ev.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
