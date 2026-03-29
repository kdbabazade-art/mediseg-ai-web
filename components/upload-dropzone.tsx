"use client";

import { useCallback, useState } from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export function UploadDropzone({
  file,
  onFile,
  accept = ".dcm,.nii,.nii.gz,.zip,.png,.jpg,.jpeg",
}: {
  file: File | null;
  onFile: (f: File | null) => void;
  accept?: string;
}) {
  const [drag, setDrag] = useState(false);

  const onDrop = useCallback(
    (ev: React.DragEvent) => {
      ev.preventDefault();
      setDrag(false);
      const f = ev.dataTransfer.files?.[0];
      if (f) onFile(f);
    },
    [onFile]
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={onDrop}
      className={cn(
        "relative flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed p-10 text-center transition",
        drag ? "border-cyan-400/60 bg-cyan-500/5" : "border-slate-700 bg-slate-950/40"
      )}
    >
      <input
        type="file"
        accept={accept}
        className="absolute inset-0 cursor-pointer opacity-0"
        onChange={(e) => onFile(e.target.files?.[0] ?? null)}
      />
      <div className="mb-3 grid size-14 place-items-center rounded-2xl bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/25">
        <UploadCloud className="size-7" />
      </div>
      <p className="text-sm font-medium text-slate-100">Drop imaging study or browse files</p>
      <p className="mt-1 max-w-md text-xs text-slate-500">
        Mock-friendly formats for demos — production typically uses DICOM routing and PACS integration.
      </p>
      {file ? (
        <p className="mt-4 truncate text-xs font-medium text-emerald-200">{file.name}</p>
      ) : (
        <p className="mt-4 text-xs text-slate-600">No file selected</p>
      )}
    </div>
  );
}
