import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

type RouteContext = { params: Promise<{ id: string }> };

async function canAccessCase(userId: string, role: string, caseUserId: string) {
  if (role === "ADMIN") return true;
  return userId === caseUserId;
}

export async function GET(_req: Request, ctx: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;

  try {
    const row = await prisma.case.findUnique({
      where: { id },
      include: {
        reports: { orderBy: { createdAt: "desc" } },
        events: { orderBy: { createdAt: "asc" } },
      },
    });

    if (!row) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    if (!(await canAccessCase(session.user.id, session.user.role, row.userId))) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({ case: row });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

const patchSchema = z.object({
  doctorNote: z.string().max(8000).nullable().optional(),
});

export async function PATCH(req: Request, ctx: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;

  try {
    const row = await prisma.case.findUnique({ where: { id } });
    if (!row) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    if (!(await canAccessCase(session.user.id, session.user.role, row.userId))) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const json = await req.json();
    const parsed = patchSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    const doctorNote =
      parsed.data.doctorNote === undefined ? undefined : parsed.data.doctorNote;

    const updated = await prisma.case.update({
      where: { id },
      data: {
        ...(doctorNote !== undefined ? { doctorNote } : {}),
        ...(doctorNote !== undefined
          ? {
              events: {
                create: {
                  label: "Clinical note updated",
                  detail: "Attending or authorized user revised the physician note",
                },
              },
            }
          : {}),
      },
    });

    return NextResponse.json({ case: updated });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
