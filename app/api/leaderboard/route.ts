import { NextRequest, NextResponse } from 'next/server';
import { leaderboard, getRecentScans, bottomboard } from '@/lib/db/store';
import { SEED_SCANS } from '@/data/seed';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const limit = Math.min(200, parseInt(req.nextUrl.searchParams.get('limit') || '100', 10));
  const view = req.nextUrl.searchParams.get('view') || 'top';

  // Merge real scans + seed data so the leaderboard is rich on first load
  const real = leaderboard(500);
  const realHosts = new Set(real.map(r => r.host));
  const merged = [...real, ...SEED_SCANS.filter(s => !realHosts.has(s.host))];

  let items = merged;
  if (view === 'top') items = [...merged].sort((a, b) => b.score - a.score);
  else if (view === 'bottom') items = [...merged].sort((a, b) => a.score - b.score);
  else if (view === 'recent') items = [...merged].sort((a, b) => +new Date(b.scannedAt) - +new Date(a.scannedAt));

  return NextResponse.json({
    count: items.length,
    items: items.slice(0, limit).map(s => ({
      host: s.host,
      score: s.score,
      grade: s.grade,
      scannedAt: s.scannedAt,
      categoryScores: (s.categories || []).reduce((acc: any, c: any) => { acc[c.id] = c.score; return acc; }, {})
    }))
  });
}
