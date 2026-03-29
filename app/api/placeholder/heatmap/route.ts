import { NextResponse } from "next/server";

/** Lightweight SVG stand-in for model saliency overlays */
export async function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
  <defs>
    <radialGradient id="h" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="rgba(34,211,238,0.45)"/>
      <stop offset="100%" stop-color="rgba(34,211,238,0)"/>
    </radialGradient>
  </defs>
  <rect width="640" height="480" fill="#0f172a"/>
  <rect x="120" y="80" width="400" height="320" rx="24" fill="#1e293b" stroke="#334155"/>
  <ellipse cx="380" cy="220" rx="90" ry="70" fill="url(#h)"/>
  <text x="320" y="440" text-anchor="middle" fill="#94a3b8" font-size="14" font-family="system-ui">Heatmap placeholder — not clinical imaging</text>
</svg>`;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
