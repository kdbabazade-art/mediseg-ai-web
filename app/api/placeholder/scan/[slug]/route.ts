import { NextResponse } from "next/server";

type RouteContext = { params: Promise<{ slug: string }> };

const PALETTES: Record<string, { a: string; b: string; accent: string }> = {
  "brain-mri": { a: "#0c4a6e", b: "#155e75", accent: "#22d3ee" },
  "lung-ct": { a: "#064e3b", b: "#065f46", accent: "#34d399" },
  "brain-mri-low": { a: "#1e3a5f", b: "#1e293b", accent: "#38bdf8" },
  pending: { a: "#312e81", b: "#1e1b4b", accent: "#a78bfa" },
  default: { a: "#0f172a", b: "#1e293b", accent: "#94a3b8" },
};

export async function GET(_req: Request, ctx: RouteContext) {
  const { slug } = await ctx.params;
  const key = PALETTES[slug] ? slug : "default";
  const p = PALETTES[key];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="540" viewBox="0 0 720 540">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.a}"/>
      <stop offset="100%" stop-color="${p.b}"/>
    </linearGradient>
  </defs>
  <rect width="720" height="540" fill="url(#g)"/>
  <rect x="56" y="48" width="608" height="444" rx="32" fill="rgba(15,23,42,0.35)" stroke="${p.accent}" stroke-opacity="0.35"/>
  <circle cx="360" cy="250" r="120" fill="none" stroke="${p.accent}" stroke-width="3" stroke-dasharray="14 10" opacity="0.6"/>
  <text x="360" y="500" text-anchor="middle" fill="#e2e8f0" font-size="16" font-family="ui-sans-serif, system-ui">Synthetic preview — ${slug}</text>
</svg>`;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
