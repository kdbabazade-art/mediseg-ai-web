"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function DoctorNoteForm({
  caseId,
  initial,
}: {
  caseId: string;
  initial: string | null;
}) {
  const [note, setNote] = useState(initial ?? "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/cases/${caseId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doctorNote: note || null }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMessage(typeof data.error === "string" ? data.error : "Save failed");
        setSaving(false);
        return;
      }
      setMessage("Saved");
      setSaving(false);
    } catch {
      setMessage("Network error");
      setSaving(false);
    }
  }

  return (
    <div className="space-y-3">
      <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Attending impressions, follow-up plan, consult triggers…" />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save clinical note"}
        </Button>
        {message ? <span className="text-xs text-emerald-300">{message}</span> : null}
      </div>
    </div>
  );
}
