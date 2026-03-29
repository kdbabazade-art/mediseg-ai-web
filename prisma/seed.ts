import { PrismaClient, Role, CaseStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function hash(password: string) {
  return bcrypt.hash(password, 12);
}

async function main() {
  await prisma.caseEvent.deleteMany();
  await prisma.report.deleteMany();
  await prisma.case.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      email: "admin@mediseg.ai",
      name: "Admin User",
      role: Role.ADMIN,
      passwordHash: await hash("admin12345"),
    },
  });

  const doctor = await prisma.user.create({
    data: {
      email: "doctor@mediseg.ai",
      name: "Dr. Sarah Chen",
      role: Role.DOCTOR,
      passwordHash: await hash("doctor12345"),
    },
  });

  await prisma.user.create({
    data: {
      email: "staff@mediseg.ai",
      name: "Jordan Lee",
      role: Role.STAFF,
      passwordHash: await hash("staff12345"),
    },
  });

  const highRisk = await prisma.case.create({
    data: {
      patientCode: "PT-8821-MRI",
      imageType: "Brain MRI",
      imageUrl: "/api/placeholder/scan/brain-mri",
      heatmapUrl: "/api/placeholder/heatmap",
      riskScore: 0.87,
      aiSummary:
        "AI-assisted review suggests asymmetric signal in the right temporal lobe with mild mass effect. Correlate clinically and consider neuroradiology consultation. This is not a diagnosis.",
      doctorNote:
        "Discussed with neuroradiology; planning follow-up imaging. Findings pending attending overread.",
      status: CaseStatus.COMPLETE,
      userId: doctor.id,
      events: {
        create: [
          { label: "Case created", detail: "Upload received and queued" },
          { label: "Analysis started", detail: "AI service accepted the job" },
          { label: "Analysis complete", detail: "Report generated" },
        ],
      },
    },
  });

  await prisma.report.create({
    data: {
      caseId: highRisk.id,
      title: "Brain MRI — AI triage summary",
      summary:
        "High-priority pattern: focal abnormality with elevated model risk score. Recommend physician review and standard diagnostic workup.",
    },
  });

  const mediumRisk = await prisma.case.create({
    data: {
      patientCode: "PT-4410-CT",
      imageType: "Lung CT",
      imageUrl: "/api/placeholder/scan/lung-ct",
      heatmapUrl: "/api/placeholder/heatmap",
      riskScore: 0.52,
      aiSummary:
        "AI-assisted review highlights a nodular opacity in the left upper lobe without definitive aggression markers on this slice. Clinical correlation and comparison priors recommended.",
      doctorNote: null,
      status: CaseStatus.COMPLETE,
      userId: doctor.id,
      events: {
        create: [
          { label: "Case created", detail: "Lung CT uploaded" },
          { label: "Analysis complete", detail: "Medium risk classification" },
        ],
      },
    },
  });

  await prisma.report.create({
    data: {
      caseId: mediumRisk.id,
      title: "Lung CT — AI-assisted findings",
      summary:
        "Medium risk: focal density warranting structured follow-up per institutional protocol.",
    },
  });

  const lowRisk = await prisma.case.create({
    data: {
      patientCode: "PT-1190-MRI",
      imageType: "Brain MRI",
      imageUrl: "/api/placeholder/scan/brain-mri-low",
      heatmapUrl: "/api/placeholder/heatmap",
      riskScore: 0.18,
      aiSummary:
        "AI-assisted review shows no high-confidence suspicious focus on provided sequences. Routine workflow may apply; clinical judgment prevails.",
      doctorNote: "Routine screening — no acute concern documented.",
      status: CaseStatus.COMPLETE,
      userId: doctor.id,
      events: {
        create: [
          { label: "Case created", detail: "Screening MRI" },
          { label: "Analysis complete", detail: "Low risk classification" },
        ],
      },
    },
  });

  await prisma.report.create({
    data: {
      caseId: lowRisk.id,
      title: "Brain MRI — routine triage",
      summary: "Low model risk score; maintain standard QA and attending review.",
    },
  });

  await prisma.case.create({
    data: {
      patientCode: "PT-2004-CT",
      imageType: "Abdominal CT",
      imageUrl: "/api/placeholder/scan/pending",
      status: CaseStatus.ANALYZING,
      userId: admin.id,
      events: {
        create: [{ label: "Case created", detail: "Queued for analysis" }],
      },
    },
  });

  console.log("Seed complete. Accounts:");
  console.log("  admin@mediseg.ai / admin12345");
  console.log("  doctor@mediseg.ai / doctor12345");
  console.log("  staff@mediseg.ai / staff12345");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
