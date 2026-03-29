import Link from "next/link";
import { ClinicalDisclaimer } from "@/components/clinical-disclaimer";

export function LandingFooter() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <ClinicalDisclaimer className="mb-10" />
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-500 text-sm font-bold text-slate-950">
                M
              </span>
              <div>
                <div className="font-semibold text-slate-50">MediSeg AI</div>
                <div className="text-xs text-slate-500">Radiology workflow acceleration</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-slate-400">
              Enterprise-grade UX for orchestrating AI-assisted reads — structured for audits, QA,
              and multidisciplinary review.
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Product
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#product" className="hover:text-cyan-300">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-cyan-300">
                  Pricing
                </a>
              </li>
              <li>
                <Link href="/login" className="hover:text-cyan-300">
                  Sign in
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Legal
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <span className="text-slate-500">HIPAA readiness disclaimer — configure BAA</span>
              </li>
              <li>
                <span className="text-slate-500">Clinical evaluation required pre-deployment</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800/80 pt-8 text-xs text-slate-600 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} MediSeg AI. All rights reserved.</span>
          <span>Built for responsible clinical augmentation.</span>
        </div>
      </div>
    </footer>
  );
}
