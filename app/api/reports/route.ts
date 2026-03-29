import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() ?? "";

  try {
    const where: Prisma.ReportWhereInput = {};

    if (session.user.role !== "ADMIN") {
      where.case = { userId: session.user.id };
    }

    if (q) {
      where.OR = [
        { summary: { contains: q, mode: "insensitive" } },
        { case: { patientCode: { contains: q, mode: "insensitive" } } },
        { title: { contains: q, mode: "insensitive" } },
      ];
    }

    const reports = await prisma.report.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
      include: {
        case: {
          select: { id: true, patientCode: true, imageType: true },
        },
      },
    });

    return NextResponse.json({ reports });
  } catch {
    return NextResponse.json({ error: "Failed to load reports" }, { status: 500 });
  }
}
