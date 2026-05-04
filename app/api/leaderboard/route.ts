import { NextRequest, NextResponse } from 'next/server';
import { leaderboard } from '@/lib/db/store';
import { SEED_SCANS, SEED_INDEX } from '@/data/seed';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const limit = Math.min(200, parseInt(req.nextUrl.searchParams.get('limit') || '100', 10));
  const view = req.nextUrl.searchParams.get('view') || 'top';
  const industry = req.nextUrl.searchParams.get('industry') || '';

  const real = leaderboard(500);
  const realHosts = new Set(real.map(r => r.host));
  const merged = [...real, ...SEED_SCANS.filter(s => !realHosts.has(s.host))];

  let items = merged;
  if (industry) items = items.filter(i => SEED_INDEX[i.host] === industry);
  if (view === 'top') items = [...items].sort((a, b) => b.score - a.score);
  else if (view === 'bottom') items = [...items].sort((a, b) => a.score - b.score);
  else if (view === 'recent') items = [...items].sort((a, b) => +new Date(b.scannedAt) - +new Date(a.scannedAt));

  return NextResponse.json({
    count: items.length,
    items: items.slice(0, limit).map(s => ({
      host: s.host,
      score: s.score,
      grade: s.grade,
      scannedAt: s.scannedAt,
      standardVersion: s.standardVersion,
      verified: s.verified,
      industry: SEED_INDEX[s.host] || 'Other',
      categoryScores: (s.categories || []).reduce((acc: any, c: any) => { acc[c.id] = c.score; return acc; }, {})
    }))
  });
}
