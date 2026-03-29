"use client";

import { useEffect, useState } from "react";
import { ClinicalDisclaimer } from "@/components/clinical-disclaimer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type UserRow = {
  id: string;
  email: string;
  name: string | null;
  role: string;
  createdAt: string;
  _count: { cases: number };
};

export default function AdminUsersPage() {
  const [rows, setRows] = useState<UserRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetch("/api/admin/users");
      const data = await res.json().catch(() => ({}));
      if (cancelled) return;
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Failed");
        setRows([]);
        return;
      }
      setRows(data.users as UserRow[]);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-50">Users</h1>
        <p className="mt-2 text-slate-400">
          Read-only directory for this MVP. Promote the Prisma `User.role` field with an audited
          workflow in production.
        </p>
      </div>
      <ClinicalDisclaimer compact />
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      {rows === null ? (
        <p className="text-slate-500">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="text-slate-500">No users found.</p>
      ) : (
        <div className="grid gap-4">
          {rows.map((u) => (
            <Card key={u.id}>
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 space-y-0 pb-2">
                <div>
                  <CardTitle className="text-base text-slate-50">{u.name || u.email}</CardTitle>
                  <p className="text-xs text-slate-500">{u.email}</p>
                </div>
                <Badge variant="outline" className="capitalize border-slate-700">
                  {u.role.toLowerCase()}
                </Badge>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-4 text-xs text-slate-500">
                <span>Joined {new Date(u.createdAt).toLocaleDateString()}</span>
                <span>Cases owned: {u._count.cases}</span>
                <span className="text-slate-600">Actions: coming soon</span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
