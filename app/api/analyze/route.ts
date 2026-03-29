import { NextResponse } from "next/server";
import { z } from "zod";
import { CaseStatus } from "@prisma/client";
import { prisma } from "@/lib/db";

const bodySchema = z.object({
  caseId: z.string().min(1).max(64),
  riskScore: z.number().min(0).max(1),
  aiSummary: z.string().min(10).max(8000),
  heatmapUrl: z.string().max(2000).optional().nullable(),
});

function verifySecret(req: Request) {
  const expected = process.env.ANALYZE_CALLBACK_SECRET;
  if (!expected) return false;
  const header = req.headers.get("x-analyze-secret");
  return header === expected;
}

export async function POST(req: Request) {
  if (!verifySecret(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    const { caseId, riskScore, aiSummary, heatmapUrl } = parsed.data;

    const existing = await prisma.case.findUnique({ where: { id: caseId } });
    if (!existing) {
      return NextResponse.json({ error: "Case not found" }, { status: 404 });
    }

    if (existing.status === CaseStatus.COMPLETE) {
      return NextResponse.json({ ok: true, duplicate: true });
    }

    await prisma.$transaction([
      prisma.case.update({
        where: { id: caseId },
        data: {
          status: CaseStatus.COMPLETE,
          riskScore,
          aiSummary,
          heatmapUrl: heatmapUrl ?? existing.heatmapUrl,
          events: {
            create: { label: "Analysis complete", detail: "AI results merged into case" },
          },
        },
      }),
      prisma.report.create({
        data: {
          caseId,
          title: `${existing.imageType} — AI triage report`,
          summary: aiSummary.slice(0, 2000),
        },
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Callback failed" }, { status: 500 });
  }
}
