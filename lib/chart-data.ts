import { prisma } from "@/lib/db";

function formatDay(d: Date) {
  return d.toLocaleDateString(undefined, { weekday: "short" });
}

export async function getCasesPerDayLast7Days() {
  const start = new Date();
  start.setDate(start.getDate() - 6);
  start.setHours(0, 0, 0, 0);

  const cases = await prisma.case.findMany({
    where: { createdAt: { gte: start } },
    select: { createdAt: true },
  });

  const buckets = new Map<string, number>();
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = d.toDateString();
    buckets.set(key, 0);
  }

  for (const c of cases) {
    const key = new Date(c.createdAt).toDateString();
    if (buckets.has(key)) {
      buckets.set(key, (buckets.get(key) ?? 0) + 1);
    }
  }

  return Array.from(buckets.entries()).map(([key, count]) => ({
    label: formatDay(new Date(key)),
    cases: count,
  }));
}
