import DashboardClient from './DashboardClient';
export const dynamic = 'force-dynamic';

export default function DashboardPage({ searchParams }: { searchParams: { host?: string } }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <DashboardClient initialHost={searchParams.host || 'agentrank.io'} />
    </div>
  );
}
