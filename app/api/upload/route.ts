import { NextResponse } from "next/server";
import { z } from "zod";
import { CaseStatus } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getStorage, absoluteUrl } from "@/lib/storage";

const fieldsSchema = z.object({
  patientCode: z.string().min(3).max(64),
  imageType: z.string().min(2).max(120),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const form = await req.formData();
    const patientCode = form.get("patientCode");
    const imageType = form.get("imageType");
    const file = form.get("file");

    const parsedFields = fieldsSchema.safeParse({
      patientCode: typeof patientCode === "string" ? patientCode : "",
      imageType: typeof imageType === "string" ? imageType : "",
    });
    if (!parsedFields.success) {
      return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
    }

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "File required" }, { status: 400 });
    }

    const maxBytes = 50 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json({ error: "File too large" }, { status: 413 });
    }

    const created = await prisma.case.create({
      data: {
        patientCode: parsedFields.data.patientCode.trim(),
        imageType: parsedFields.data.imageType.trim(),
        imageUrl: "",
        status: CaseStatus.PENDING,
        userId: session.user.id,
        events: {
          create: { label: "Case created", detail: "Upload received and preparing storage" },
        },
      },
    });

    const bytes = new Uint8Array(await file.arrayBuffer());
    const storage = getStorage();
    const { publicUrl } = await storage.saveOriginalImage({
      caseId: created.id,
      filename: file.name,
      bytes,
    });

    await prisma.case.update({
      where: { id: created.id },
      data: {
        imageUrl: publicUrl,
        status: CaseStatus.ANALYZING,
        events: {
          create: { label: "Analysis started", detail: "Forwarded to AI analysis service" },
        },
      },
    });

    const aiUrl = process.env.AI_SERVICE_URL?.replace(/\/$/, "");
    if (aiUrl) {
      const callbackUrl = absoluteUrl("/api/analyze");
      const secret = process.env.ANALYZE_CALLBACK_SECRET ?? "";
      void fetch(`${aiUrl}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: created.id,
          imageUrl: absoluteUrl(publicUrl),
          imageType: parsedFields.data.imageType.trim(),
          callbackUrl,
          callbackSecret: secret,
        }),
      }).catch(() => {
        prisma.caseEvent
          .create({
            data: {
              caseId: created.id,
              label: "AI dispatch warning",
              detail: "Could not reach AI service — case left in ANALYZING",
            },
          })
          .catch(() => {});
      });
    } else {
      await prisma.caseEvent.create({
        data: {
          caseId: created.id,
          label: "AI not configured",
          detail: "Set AI_SERVICE_URL to enable async mock inference",
        },
      });
    }

    return NextResponse.json({ ok: true, caseId: created.id });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
