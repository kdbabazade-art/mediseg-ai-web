"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { ClinicalDisclaimer } from "@/components/clinical-disclaimer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ReportRow = {
  id: string;
  title: string;
  summary: string;
  createdAt: string;
  case: { id: string; patientCode: string; imageType: string };
};

export default function ReportsPage() {
  const [q, setQ] = useState("");
  const [debounced, setDebounced] = useState("");
  const [rows, setRows] = useState<ReportRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(q.trim()), 300);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setError(null);
      const url = debounced ? `/api/reports?q=${encodeURIComponent(debounced)}` : "/api/reports";
      const res = await fetch(url);
      const data = await res.json().catch(() => ({}));
      if (cancelled) return;
      if (!res.ok) {
        setRows([]);
        setError(typeof data.error === "string" ? data.error : "Failed to load");
        return;
      }
      setRows(data.reports as ReportRow[]);
    })();
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-50">Reports</h1>
        <p className="mt-2 text-slate-400">
          Search across AI-assisted summaries and linked patient codes — physician attestation still
          required downstream.
        </p>
      </div>
      <ClinicalDisclaimer compact />
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search summary, patient code, title…"
          className="pl-10"
        />
      </div>
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      {rows === null ? (
        <p className="text-slate-500">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-800 p-12 text-center text-slate-500">
          No reports found. Complete an analysis run to populate this queue.
        </div>
      ) : (
        <div className="grid gap-4">
          {rows.map((r) => (
            <Card key={r.id} className="transition hover:border-cyan-500/25">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 space-y-0">
                <div>
                  <CardTitle className="text-base text-slate-50">{r.title}</CardTitle>
                  <p className="mt-1 text-xs text-slate-500">
                    {new Date(r.createdAt).toLocaleString()} ·{" "}
                    <Link href={`/dashboard/cases/${r.case.id}`} className="text-cyan-300 hover:underline">
                      {r.case.patientCode}
                    </Link>
                  </p>
                </div>
                <Badge variant="secondary">{r.case.imageType}</Badge>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">{r.summary}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
