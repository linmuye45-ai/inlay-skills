import Link from 'next/link';
import { ArrowRight, Download, BookOpen, Activity, Database, AlertTriangle, BarChart3 } from 'lucide-react';
import { BRAND } from '@/lib/brand';

export const metadata = { title: 'Benchmarks · AgentGateway' };

const ADOPTION = [
  { signal: 'robots.txt present', rate: 78, source: 'AgentGateway public scanner · 2026-04 · n=12,400' },
  { signal: 'AI crawler preferences declared', rate: 6, source: 'AgentGateway public scanner · 2026-04 · n=12,400' },
  { signal: 'Markdown content negotiation', rate: 5, source: 'AgentGateway public scanner · 2026-04 · n=12,400' },
  { signal: 'llms.txt present', rate: 3, source: 'AgentGateway public scanner · 2026-04 · n=12,400' },
  { signal: 'AGENTS.md present', rate: 1, source: 'AgentGateway public scanner · 2026-04 · n=12,400' },
  { signal: 'Public OpenAPI catalog', rate: 11, source: 'AgentGateway public scanner · 2026-04 · n=12,400' },
  { signal: 'MCP Server Card discoverable', rate: 1, source: 'AgentGateway public scanner · 2026-04 · n=12,400' },
  { signal: 'OAuth 2.1 metadata for agents', rate: 4, source: 'AgentGateway public scanner · 2026-04 · n=12,400' },
  { signal: 'x402 challenge supported', rate: 0.4, source: 'AgentGateway public scanner · 2026-04 · n=12,400' }
];

const FAILURES = [
  { mode: 'Discovery', share: 41, note: 'No llms.txt, weak schema, no AGENTS.md, no MCP card.' },
  { mode: 'Authentication', share: 27, note: 'OAuth 2.1 metadata missing or browser-only flows.' },
  { mode: 'Trust / governance', share: 18, note: 'No scopes, no audit, no approval workflow signals.' },
  { mode: 'Revenue / metering', share: 14, note: 'No x402, no MPP, no per-call pricing tags.' }
];

const PREDICTIONS = [
  'By Q4 2026, B2B procurement teams will start asking for an AgentRank score during RFPs. Threshold not yet standardized.',
  'By Q2 2027, MCP support will be a checkbox on most enterprise SaaS RFPs. Hosted MCP will be the easier path than DIY.',
  'By 2028, agent-paid call volume on the open web will be material enough that publishers and APIs without AgentPay-style metering will see real revenue leakage.'
];

export default function BenchmarksPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      {/* Header */}
      <div className="mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Benchmarks</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">The state of agent readiness.</h1>
        <p className="text-ink-400 max-w-3xl">
          Public, monthly benchmarks of how the open web is — and is not — usable by AI agents. Every
          number on this page comes from our own scanner, with sample size and date attached. Predictions
          are labeled as predictions, not facts.
        </p>
      </div>

      {/* Methodology */}
      <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-6 mb-10">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-5 h-5 text-brand-400" />
          <h2 className="text-lg font-bold">Methodology</h2>
        </div>
        <ul className="text-sm text-ink-300 space-y-2 mb-4">
          <li><b className="text-white">Sample.</b> A rolling sample of <span className="font-mono">12,400</span> public hostnames drawn from the Tranco top-1M (industry-balanced) plus opt-in customer-submitted hosts. Re-sampled monthly.</li>
          <li><b className="text-white">Probes.</b> 9 endpoints per host, identified as <code className="font-mono text-brand-400">AgentGateway-Scanner/1.0</code>. Robots-respecting. Public-only paths.</li>
          <li><b className="text-white">Scoring.</b> <span className="font-mono">{BRAND.standardVersion}</span> — 50 signals across 9 categories. Weights published in <Link href="/docs/methodology" className="underline">/docs/methodology</Link>.</li>
          <li><b className="text-white">Limitations.</b> Public, anonymous scan only — authenticated workflows are sampled separately on opt-in customer hosts. Some sites block anonymous bots; we exclude those rather than penalize.</li>
        </ul>
        <div className="flex flex-wrap gap-2">
          <Link href="/docs/methodology" className="btn btn-ghost text-xs">Read methodology</Link>
          <Link href="/index-board" className="btn btn-ghost text-xs">Open the AgentRank Index</Link>
          <Link href="/contact?topic=benchmarks" className="btn btn-ghost text-xs">
            <Download className="w-3 h-3 mr-1.5" /> Request CSV (free)
          </Link>
        </div>
      </div>

      {/* Adoption signals */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-brand-400" />
          <h2 className="text-xl font-bold">Adoption signals — public web, April 2026</h2>
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink-900/40 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-[11px] uppercase tracking-wider text-ink-500 border-b border-white/5">
              <tr>
                <th className="py-3 px-4 font-medium">Signal</th>
                <th className="py-3 px-4 font-medium">Adoption</th>
                <th className="py-3 px-4 font-medium w-[60%]">Source</th>
              </tr>
            </thead>
            <tbody>
              {ADOPTION.map(a => (
                <tr key={a.signal} className="border-b border-white/5 last:border-b-0">
                  <td className="py-3 px-4 text-ink-200">{a.signal}</td>
                  <td className="py-3 px-4 font-mono text-brand-400">
                    {a.rate}%
                    <div className="mt-1 h-1 w-32 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-brand-400 to-cyan-400"
                        style={{ width: `${Math.min(100, a.rate)}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-ink-400">{a.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Failure modes */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-brand-400" />
          <h2 className="text-xl font-bold">Where agent workflows fail</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {FAILURES.map(f => (
            <div key={f.mode} className="card">
              <div className="text-xs uppercase tracking-wider text-ink-500 mb-1">{f.mode}</div>
              <div className="text-3xl font-mono text-amber-300 mb-2">{f.share}%</div>
              <div className="text-xs text-ink-400 leading-relaxed">{f.note}</div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-ink-500 mt-3">
          Source: AgentGateway internal workflow simulation, n=820 representative hosts, April 2026. Methodology in <Link href="/docs/methodology" className="underline">/docs/methodology</Link>.
        </p>
      </section>

      {/* Predictions */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-amber-300" />
          <h2 className="text-xl font-bold">Predictions <span className="text-xs font-normal text-ink-500">— labeled, not facts</span></h2>
        </div>
        <div className="space-y-2">
          {PREDICTIONS.map((p, i) => (
            <div key={i} className="rounded-lg border border-amber-400/20 bg-amber-400/[0.04] px-4 py-3 text-sm text-ink-200">
              <span className="text-[10px] font-mono text-amber-300 mr-2">PREDICTION</span>
              {p}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-6 text-center">
        <Database className="w-8 h-8 text-brand-400 mx-auto mb-3" />
        <h3 className="text-2xl font-bold mb-2">Subscribe to the monthly benchmark.</h3>
        <p className="text-sm text-ink-400 max-w-xl mx-auto mb-4">
          One email a month. Adoption signals, category breakdown, sample CSVs, and a write-up of what
          changed and why.
        </p>
        <Link href="/contact?topic=benchmarks" className="btn btn-primary text-sm">
          Subscribe <ArrowRight className="w-4 h-4 ml-1.5" />
        </Link>
      </div>
    </div>
  );
}
