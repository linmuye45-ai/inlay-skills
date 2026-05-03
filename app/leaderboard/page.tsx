import LeaderboardClient from './LeaderboardClient';

export const dynamic = 'force-dynamic';

export default function LeaderboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Public Leaderboard</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Who&apos;s ready for the agentic web?</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">A live ranking of the world&apos;s most-visited sites by Agent Readiness Score. Updated continuously as scans run.</p>
      </div>
      <LeaderboardClient />
    </div>
  );
}
