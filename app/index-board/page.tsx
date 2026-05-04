import IndexClient from './IndexClient';
import { BRAND } from '@/lib/brand';

export const dynamic = 'force-dynamic';

export default function IndexBoardPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Public Agent Readiness Index</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-3">A public registry of agent-ready websites.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">Each entry shows the most recent scan, the standard version it was scored against, which signals passed, and whether the site owner has verified ownership.</p>
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-mono">
          standard <span className="text-brand-400">{BRAND.standardVersion}</span> · methodology public · re-scan anytime
        </div>
      </div>
      <IndexClient />
    </div>
  );
}
