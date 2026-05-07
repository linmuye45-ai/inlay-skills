import { CheckCircle2, AlertCircle, Activity } from 'lucide-react';
import Link from 'next/link';

export const metadata = { title: 'Status · AgentGateway' };

const SERVICES = [
  { name: 'AgentRank Scanner API', uptime: 99.98, status: 'operational' },
  { name: 'Hosted MCP (us-east-1)', uptime: 99.97, status: 'operational' },
  { name: 'Hosted MCP (eu-west-1)', uptime: 99.95, status: 'operational' },
  { name: 'AgentAuth (OAuth, DCR)', uptime: 99.99, status: 'operational' },
  { name: 'AgentPay (x402, MPP)', uptime: 99.96, status: 'operational' },
  { name: 'Audit log export (SIEM)', uptime: 99.93, status: 'operational' },
  { name: 'Marketing site', uptime: 99.99, status: 'operational' },
  { name: 'Docs', uptime: 100.0, status: 'operational' }
];

const RECENT = [
  { date: '2026-04-12', title: 'Elevated MCP latency in eu-west-1', resolution: '38m · upstream RDS failover · no data exposure' },
  { date: '2026-02-03', title: 'Audit log export delay (Splunk)', resolution: '2h12m · queue back-pressure · no data loss' },
  { date: '2025-12-09', title: 'Scanner false-positive on llms.txt detection', resolution: '4h · fixed in scanner v1.2.1' }
];

export default function StatusPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Status</div>
        <h1 className="text-4xl font-bold mb-2">All systems operational.</h1>
        <p className="text-ink-400 text-sm">Synthetic data on this page. Production status will be hosted on a third-party page (e.g. statuspage.io) at GA.</p>
      </div>

      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.04] p-5 mb-8 flex items-center gap-3">
        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
        <div>
          <div className="font-semibold text-emerald-200">All services healthy</div>
          <div className="text-xs text-ink-400">Last incident: 2026-04-12 · 90-day uptime average 99.96%</div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink-900/40 mb-10">
        {SERVICES.map((s, i) => (
          <div
            key={s.name}
            className={`flex items-center justify-between px-5 py-4 ${i !== 0 ? 'border-t border-white/5' : ''}`}
          >
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
              <span className="font-medium">{s.name}</span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="font-mono text-ink-400">{s.uptime.toFixed(2)}% / 90d</span>
              <span className="text-emerald-300 text-xs uppercase tracking-wider">{s.status}</span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Activity className="w-5 h-5 text-brand-400" /> Recent incidents
      </h2>
      <div className="space-y-2 mb-10">
        {RECENT.map(i => (
          <div key={i.date} className="rounded-lg border border-white/10 bg-ink-900/40 p-4">
            <div className="flex items-center justify-between mb-1">
              <div className="font-semibold text-sm">{i.title}</div>
              <div className="text-[11px] font-mono text-ink-500">{i.date}</div>
            </div>
            <div className="text-xs text-ink-400">{i.resolution}</div>
          </div>
        ))}
      </div>

      <div className="text-center text-sm text-ink-400">
        Subscribe to incident notifications: <Link href="/contact?topic=status" className="underline">contact us</Link>.
      </div>
    </div>
  );
}
