import { Suspense } from 'react';
import ScanClient from './ScanClient';

export const dynamic = 'force-dynamic';

export default function ScanPage({ searchParams }: { searchParams: { url?: string } }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Suspense fallback={<div className="text-ink-400">Loading scanner…</div>}>
        <ScanClient initialUrl={searchParams.url || ''} />
      </Suspense>
    </div>
  );
}
