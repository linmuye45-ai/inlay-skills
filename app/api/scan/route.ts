import { NextRequest, NextResponse } from 'next/server';
import { scan } from '@/lib/scanner/scanner';
import { recordScan } from '@/lib/db/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get('url');
  if (!url) return NextResponse.json({ error: 'url query param required' }, { status: 400 });
  try {
    const result = await scan(url);
    recordScan(result);
    return NextResponse.json(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
        'X-Agent-Friendly': 'true'
      }
    });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'scan failed' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const url = body.url;
  if (!url) return NextResponse.json({ error: 'url required' }, { status: 400 });
  const result = await scan(url);
  recordScan(result);
  return NextResponse.json(result);
}
