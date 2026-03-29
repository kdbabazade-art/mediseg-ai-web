import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function ClinicalDisclaimer({
  className,
  compact,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-amber-50/90",
        compact ? "text-xs" : "text-sm",
        className
      )}
      role="note"
    >
      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-300" aria-hidden />
      <p>
        <span className="font-semibold text-amber-100">AI-assisted analysis only.</span>{" "}
        Final medical decisions, diagnoses, and treatment plans belong to licensed clinicians.
        MediSeg AI supports workflow; it does not replace professional judgment.
      </p>
    </div>
  );
}
