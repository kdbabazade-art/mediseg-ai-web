"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  LineChart,
  Lock,
  Shield,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { LandingFooter } from "@/components/landing-footer";
import { ClinicalDisclaimer } from "@/components/clinical-disclaimer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fade = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.45 },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main>
        <section className="relative overflow-hidden border-b border-slate-800/80">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.18),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(52,211,153,0.14),transparent_40%)]" />
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1.1fr,0.9fr] md:px-6 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="relative z-10"
            >
              <Badge variant="outline" className="mb-6 border-cyan-500/40 bg-cyan-500/5 text-cyan-100">
                <Sparkles className="mr-1 size-3" />
                AI-assisted triage for MRI & CT workflows
              </Badge>
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl lg:text-6xl">
                The radiology command center for{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  safer, faster reads
                </span>
                .
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-400 md:text-lg">
                MediSeg AI highlights suspicious regions, summarizes AI findings, and centralizes
                cases so attending physicians stay in control — with structured review, reporting,
                and audit-friendly timelines.
              </p>
              <ClinicalDisclaimer className="mt-8 max-w-xl" compact />
              <div className="mt-10 flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link href="/signup">Launch clinical sandbox</Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/login">Provider sign-in</Link>
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Shield className="size-4 text-emerald-300" />
                  Role-based access
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="size-4 text-cyan-300" />
                  Ready for private cloud / on-prem
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="size-4 text-slate-300" />
                  Physician-in-the-loop by design
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative z-10"
            >
              <div className="rounded-[28px] border border-slate-800/80 bg-slate-900/50 p-4 shadow-2xl shadow-cyan-500/10 ring-1 ring-white/5 backdrop-blur-xl">
                <div className="rounded-2xl border border-slate-800/80 bg-gradient-to-b from-slate-900 to-slate-950 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Live triage board
                      </p>
                      <p className="text-lg font-semibold text-slate-50">Academic Medical Center</p>
                    </div>
                    <Badge variant="warn">3 urgent</Badge>
                  </div>
                  <div className="mt-5 grid gap-3">
                    {[
                      { t: "Brain MRI", c: "PT-8821", s: "High signal · temporal lobe" },
                      { t: "Lung CT", c: "PT-4410", s: "Nodular opacity · LUL" },
                      { t: "Brain MRI", c: "PT-1190", s: "Low suspicion · routine QA" },
                    ].map((row) => (
                      <div
                        key={row.c}
                        className="flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-950/60 px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-slate-100">{row.t}</p>
                          <p className="text-xs text-slate-500">{row.c}</p>
                        </div>
                        <p className="max-w-[160px] text-right text-xs text-slate-400">{row.s}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-slate-900/90 p-3">
                      <p className="text-[11px] text-slate-500">Active cases</p>
                      <p className="text-xl font-semibold text-cyan-200">248</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/90 p-3">
                      <p className="text-[11px] text-slate-500">Reports today</p>
                      <p className="text-xl font-semibold text-emerald-200">112</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/90 p-3">
                      <p className="text-[11px] text-slate-500">Avg. latency</p>
                      <p className="text-xl font-semibold text-slate-100">42s</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="product" className="border-b border-slate-800/80 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.div {...fade} className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
                Built for high-stakes imaging operations
              </h2>
              <p className="mt-4 text-slate-400">
                Every module reinforces the same principle: AI suggests — clinicians decide.
              </p>
            </motion.div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Layers,
                  title: "Structured intake",
                  body: "Capture patient codes, modality, and source files with clear lineage for QA.",
                },
                {
                  icon: Activity,
                  title: "Explainable triage",
                  body: "Heatmaps and natural-language summaries frame uncertainty — not certainty.",
                },
                {
                  icon: LineChart,
                  title: "Operational telemetry",
                  body: "Dashboards unify throughput, risk mix, and team activity for shift huddles.",
                },
                {
                  icon: Shield,
                  title: "Governed access",
                  body: "Admin, doctor, and staff roles with an auditable case timeline.",
                },
                {
                  icon: Cpu,
                  title: "Interop-ready core",
                  body: "Storage abstraction swaps from local disk to object storage without rewrites.",
                },
                {
                  icon: Sparkles,
                  title: "Model runway",
                  body: "Mock inference ships today; swap in ONNX/TorchServe without touching the UI.",
                },
              ].map((item, i) => (
                <motion.div key={item.title} {...fade} transition={{ ...fade.transition, delay: i * 0.05 }}>
                  <Card className="h-full">
                    <CardContent className="space-y-4 p-6">
                      <div className="grid size-11 place-items-center rounded-2xl bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/20">
                        <item.icon className="size-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-50">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-400">{item.body}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className="border-b border-slate-800/80 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.div {...fade}>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
                Workflow that mirrors real radiology practice
              </h2>
              <p className="mt-4 max-w-2xl text-slate-400">
                From upload to attending note, MediSeg AI keeps the chain of custody visible.
              </p>
            </motion.div>
            <ol className="mt-12 grid gap-6 md:grid-cols-4">
              {[
                "Upload & classify modality",
                "AI analysis & heatmap overlay",
                "Physician review + structured note",
                "Report lock + archive & QA",
              ].map((step, idx) => (
                <motion.li
                  key={step}
                  {...fade}
                  transition={{ ...fade.transition, delay: idx * 0.06 }}
                  className="relative rounded-3xl border border-slate-800/80 bg-slate-900/40 p-5"
                >
                  <span className="text-xs font-semibold text-cyan-300">Step {idx + 1}</span>
                  <p className="mt-2 text-sm font-medium text-slate-100">{step}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-slate-800/80 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.div {...fade} className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
                  Dashboard preview
                </h2>
                <p className="mt-4 text-slate-400">
                  Metrics cards, case velocity charts, and priority lanes help shift leads allocate
                  attention without micromanaging physicians.
                </p>
                <ul className="mt-8 space-y-3 text-sm text-slate-300">
                  {[
                    "Risk overview segmented by modality",
                    "Integrated case detail with AI + human notes",
                    "Exports structured for MDT conferences",
                  ].map((t) => (
                    <li key={t} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 text-emerald-400" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Card className="overflow-hidden">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">Today</p>
                      <p className="text-2xl font-semibold text-slate-50">Priority mix</p>
                    </div>
                    <Badge variant="success">Stable</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { l: "High", v: "18%", c: "text-rose-200" },
                      { l: "Medium", v: "34%", c: "text-amber-200" },
                      { l: "Low", v: "48%", c: "text-emerald-200" },
                    ].map((b) => (
                      <div key={b.l} className="rounded-2xl bg-slate-950/60 p-3">
                        <p className="text-[11px] text-slate-500">{b.l}</p>
                        <p className={`text-xl font-semibold ${b.c}`}>{b.v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-slate-800/80 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-emerald-500/10 p-4 text-xs text-slate-400">
                    Synthetic illustration — connect your BI warehouse for enterprise rollouts.
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        <section id="solutions" className="border-b border-slate-800/80 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.div {...fade}>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
                Solutions by care setting
              </h2>
              <p className="mt-4 max-w-2xl text-slate-400">
                Whether you operate a quaternary hospital or a high-volume imaging center, the same
                architecture scales.
              </p>
            </motion.div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Building2,
                  title: "Hospitals & health systems",
                  body: "Centralized visibility with service-line reporting and residency teaching mode.",
                },
                {
                  icon: Users,
                  title: "Diagnostic imaging centers",
                  body: "Throughput dashboards and SLA tracking for outpatient populations.",
                },
                {
                  icon: Stethoscope,
                  title: "Radiology groups",
                  body: "Distributed teams collaborate on cases with consistent AI guardrails.",
                },
              ].map((s) => (
                <motion.div key={s.title} {...fade}>
                  <Card className="h-full">
                    <CardContent className="space-y-4 p-6">
                      <div className="grid size-11 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/20">
                        <s.icon className="size-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-50">{s.title}</h3>
                      <p className="text-sm text-slate-400">{s.body}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="border-b border-slate-800/80 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.div {...fade} className="text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
                Transparent pilot pricing
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-slate-400">
                Start with a departmental pilot. Enterprise agreements include VPC deployment,
                SSO, and dedicated clinical success.
              </p>
            </motion.div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  name: "Pilot",
                  price: "$6k",
                  period: "/ month · single site",
                  items: ["Up to 5 concurrent readers", "Mock + 1 model endpoint", "Email support"],
                },
                {
                  name: "Clinical",
                  price: "$18k",
                  period: "/ month · multi-site",
                  items: ["Unlimited roles", "GPU inference cluster", "Dedicated CSM"],
                  highlight: true,
                },
                {
                  name: "Enterprise",
                  price: "Custom",
                  period: "BAA · on-prem / hybrid",
                  items: ["Active-active HA", "IdP integration", "Custom audit exports"],
                },
              ].map((tier) => (
                <motion.div key={tier.name} {...fade}>
                  <Card
                    className={
                      tier.highlight
                        ? "border-cyan-500/40 bg-gradient-to-b from-cyan-500/10 to-slate-950/40"
                        : ""
                    }
                  >
                    <CardContent className="space-y-6 p-6">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-50">{tier.name}</h3>
                        <p className="mt-2 text-3xl font-semibold text-slate-50">{tier.price}</p>
                        <p className="text-xs text-slate-500">{tier.period}</p>
                      </div>
                      <ul className="space-y-2 text-sm text-slate-300">
                        {tier.items.map((i) => (
                          <li key={i} className="flex gap-2">
                            <CheckCircle2 className="mt-0.5 size-4 text-cyan-300" />
                            <span>{i}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full" variant={tier.highlight ? "default" : "secondary"} asChild>
                        <Link href="#contact">Talk to clinical sales</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="border-b border-slate-800/80 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.div {...fade}>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">FAQ</h2>
            </motion.div>
            <div className="mt-10 space-y-4">
              {[
                {
                  q: "Does MediSeg AI diagnose patients?",
                  a: "No. It highlights candidate regions and summarizes model outputs for clinician review. Diagnosis remains with licensed professionals.",
                },
                {
                  q: "How do you handle PHI?",
                  a: "This repository demonstrates architecture only. Production deployments require encryption, access logging, BAAs, and your institutional security review.",
                },
                {
                  q: "Can we bring our own models?",
                  a: "Yes. The FastAPI worker isolates inference — swap mock logic for ONNX, Torch, or vendor APIs without rewriting the Next.js client.",
                },
              ].map((f) => (
                <motion.div key={f.q} {...fade}>
                  <Card>
                    <CardContent className="p-5">
                      <p className="font-medium text-slate-50">{f.q}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.a}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.div
              {...fade}
              className="rounded-[32px] border border-slate-800/80 bg-gradient-to-br from-slate-900/80 via-slate-950 to-slate-900/80 p-10 shadow-2xl shadow-emerald-500/10"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr,0.8fr] lg:items-center">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
                    Book a workflow review
                  </h2>
                  <p className="mt-4 text-slate-400">
                    Share your current triage bottlenecks — we will map a responsible AI rollout that
                    fits your compliance posture.
                  </p>
                  <ClinicalDisclaimer className="mt-6" compact />
                </div>
                <div className="flex flex-col gap-3">
                  <Button size="lg" asChild>
                    <Link href="mailto:clinical@mediseg.ai">clinical@mediseg.ai</Link>
                  </Button>
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/signup">Create sandbox account</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-t border-slate-800/80 pb-16 pt-8">
          <div className="mx-auto max-w-6xl px-4 text-center md:px-6">
            <h2 className="text-2xl font-semibold text-slate-50">Ready when your physicians are.</h2>
            <p className="mt-3 text-slate-400">Instrument the read — never bypass the reader.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" asChild>
                <Link href="/signup">Start with MediSeg AI</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Existing customer login</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
