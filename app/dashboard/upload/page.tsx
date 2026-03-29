"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ClinicalDisclaimer } from "@/components/clinical-disclaimer";
import { UploadDropzone } from "@/components/upload-dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const IMAGE_TYPES = [
  "Brain MRI",
  "Lung CT",
  "Abdominal CT",
  "Spine MRI",
  "Chest X-ray",
  "Whole-body PET-CT",
];

export default function UploadPage() {
  const router = useRouter();
  const [patientCode, setPatientCode] = useState("");
  const [imageType, setImageType] = useState(IMAGE_TYPES[0] ?? "Brain MRI");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError("Please attach an imaging file.");
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.set("patientCode", patientCode.trim());
      fd.set("imageType", imageType);
      fd.set("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Upload failed");
        setLoading(false);
        return;
      }
      router.push(`/dashboard/cases/${data.caseId}`);
      router.refresh();
    } catch {
      setError("Network error");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-50">Intake</h1>
        <p className="mt-2 text-slate-400">
          Route a study through storage + AI triage. PHI policies belong to your deployment boundary.
        </p>
      </div>
      <ClinicalDisclaimer compact />
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Scan submission</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={onSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="patientCode">Patient / study code</Label>
                <Input
                  id="patientCode"
                  placeholder="PT-0000-MOD"
                  required
                  minLength={3}
                  value={patientCode}
                  onChange={(e) => setPatientCode(e.target.value)}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Modality / exam type</Label>
                <Select value={imageType} onValueChange={setImageType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {IMAGE_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <UploadDropzone file={file} onFile={setFile} />
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}
            <Button type="submit" className="w-full md:w-auto" disabled={loading}>
              {loading ? "Submitting…" : "Submit for AI-assisted analysis"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
