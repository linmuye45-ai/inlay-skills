import { NextRequest } from 'next/server';
import { getScanByHost } from '@/lib/db/store';
import { gradeFor } from '@/lib/scoring/categories';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const host = req.nextUrl.searchParams.get('host') || 'agentrank.io';
  const scan = getScanByHost(host);
  const score = scan?.score ?? 98;
  const grade = scan?.grade ?? gradeFor(score);

  const color = grade.startsWith('A') ? '#10b981' : grade === 'B' ? '#84cc16' : grade === 'C' ? '#eab308' : grade === 'D' ? '#f97316' : '#ef4444';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="28" viewBox="0 0 220 28">
  <linearGradient id="b" x2="0" y2="100%"><stop offset="0" stop-color="#bbb" stop-opacity=".1"/><stop offset="1" stop-opacity=".1"/></linearGradient>
  <rect rx="4" width="220" height="28" fill="#0a0e16"/>
  <rect rx="4" x="120" width="100" height="28" fill="${color}"/>
  <rect rx="4" width="220" height="28" fill="url(#b)"/>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,sans-serif" font-size="11" font-weight="600">
    <text x="60" y="18">Agent Readiness</text>
    <text x="170" y="18">${grade} · ${score}/100</text>
  </g>
</svg>`;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=300, s-maxage=300'
    }
  });
}
