import Link from 'next/link';
import { ShieldCheck, FileText, Server, Lock, AlertTriangle, CheckCircle2, Clock, Globe2, Mail, Activity, KeyRound, GitBranch } from 'lucide-react';
import { BRAND } from '@/lib/brand';

export const metadata = { title: 'Trust Center · AgentGateway' };

const POSTURE = [
  { name: 'SOC 2 Type II', status: 'In progress', target: 'Target Q1 2027', tone: 'amber' },
  { name: 'ISO 27001', status: 'Roadmap', target: 'Target Q3 2027', tone: 'amber' },
  { name: 'GDPR / DPA', status: 'Available', target: 'Customer-signed DPA on request', tone: 'green' },
  { name: 'CCPA / CPRA', status: 'Available', target: 'Subprocessor list maintained', tone: 'green' },
  { name: 'HIPAA / BAA', status: 'Not offered', target: 'Out of scope today', tone: 'red' },
  { name: 'External pen test', status: 'Annual + post-release', target: 'Last test: synthetic Q1 2026', tone: 'green' }
];

const SUBPROCESSORS = [
  { name: 'AWS', purpose: 'Primary compute, storage', region: 'us-east-1, eu-west-1', dpa: true },
  { name: 'Cloudflare', purpose: 'Edge, WAF, DNS', region: 'Global', dpa: true },
  { name: 'Stripe', purpose: 'Card billing, MPP', region: 'US / EU', dpa: true },
  { name: 'Postmark', purpose: 'Transactional email', region: 'US', dpa: true },
  { name: 'PostgreSQL (RDS)', purpose: 'Tenant data', region: 'us-east-1', dpa: true },
  { name: 'Vercel', purpose: 'Marketing site only', region: 'Global', dpa: true }
];

const INCIDENTS = [
  { date: '2026-04-12', title: 'Elevated MCP latency in eu-west-1', resolution: 'Resolved 38m. Cause: upstream RDS failover. No data exposure.' },
  { date: '2026-02-03', title: 'Audit log export delay (Splunk)', resolution: 'Resolved 2h12m. Cause: queue back-pressure. No data loss; events replayed.' }
];

const SECURITY_LINKS = [
  { href: '/security', label: 'Security architecture' },
  { href: '/dpa', label: 'Data Processing Addendum (DPA)' },
  { href: '/subprocessors', label: 'Subprocessors list' },
  { href: '/responsible-disclosure', label: 'Responsible disclosure' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/status', label: 'Status page' }
];

function ToneBadge({ tone, children }: { tone: string; children: React.ReactNode }) {
  const cls = tone === 'green'
    ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
    : tone === 'amber'
    ? 'border-amber-400/30 bg-amber-400/10 text-amber-200'
    : 'border-red-400/30 bg-red-400/10 text-red-300';
  return <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${cls}`}>{children}</span>;
}

export default function TrustPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      {/* Header */}
      <div className="mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Trust Center</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Security, privacy, and compliance — current state, in writing.</h1>
        <p className="text-ink-400 max-w-3xl">
          AgentGateway is the access layer for AI agents on production systems. We hold ourselves to the
          rigor of an enterprise infrastructure vendor: published controls, signed evidence, an honest roadmap.
          Nothing on this page is aspirational unless explicitly labeled.
        </p>
      </div>

      {/* Compliance posture grid */}
      <section className="mb-12">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-brand-400"/> Compliance posture</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {POSTURE.map(p => (
            <div key={p.name} className="rounded-lg border border-white/10 bg-ink-900/40 p-4">
              <div className="flex items-center justify-between mb-1">
                <div className="font-semibold text-sm">{p.name}</div>
                <ToneBadge tone={p.tone}>{p.status}</ToneBadge>
              </div>
              <div className="text-xs text-ink-400">{p.target}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-ink-500 mt-3">
          We will not list a certification as "included" in any pricing tier until we hold the audit report.
          Customers who require certifications today should plan for SOC 2 Type II in Q1 2027.
        </p>
      </section>

      {/* Architecture summary */}
      <section className="grid md:grid-cols-3 gap-4 mb-12">
        {[
          { i: Server, t: 'Tenant isolation', d: 'Every workspace is keyed to a tenant ID across compute, storage, and audit. MCP endpoints are subdomain-isolated; per-tool scopes prevent cross-tenant calls.' },
          { i: Lock, t: 'Data flow', d: 'Inbound agent traffic terminates at our edge. JWT/PKCE OAuth at the gateway. Tool-call payloads are encrypted in transit (TLS 1.3) and at rest (AES-256).' },
          { i: KeyRound, t: 'Secrets handling', d: 'Customer secrets (upstream API keys, OAuth client secrets) live in a dedicated KMS-backed vault, scoped per tenant. Never logged. Never returned via API.' },
          { i: Activity, t: 'Audit log integrity', d: 'Append-only Merkle-chained audit log per tenant. Hourly Merkle root anchored to durable storage. Verifiable by export.' },
          { i: Globe2, t: 'Regions', d: 'Primary processing in us-east-1 and eu-west-1. EU customers can pin all data residency to eu-west-1 on Business+.' },
          { i: GitBranch, t: 'Change management', d: 'All production changes via signed PRs with review. Rolling deploys with automated rollback. Customer-impacting changes published in changelog within 24h.' }
        ].map((c, i) => (
          <div key={i} className="card">
            <c.i className="w-5 h-5 text-brand-400 mb-2" />
            <div className="font-semibold mb-1">{c.t}</div>
            <div className="text-xs text-ink-400 leading-relaxed">{c.d}</div>
          </div>
        ))}
      </section>

      {/* Subprocessors */}
      <section className="mb-12">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-brand-400"/> Subprocessors</h2>
        <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-1 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-[11px] uppercase tracking-wider text-ink-500">
              <tr>
                <th className="py-2 px-3 font-medium">Provider</th>
                <th className="py-2 px-3 font-medium">Purpose</th>
                <th className="py-2 px-3 font-medium">Region</th>
                <th className="py-2 px-3 font-medium">DPA</th>
              </tr>
            </thead>
            <tbody>
              {SUBPROCESSORS.map(s => (
                <tr key={s.name} className="border-t border-white/5">
                  <td className="py-2.5 px-3 font-semibold">{s.name}</td>
                  <td className="py-2.5 px-3 text-ink-300">{s.purpose}</td>
                  <td className="py-2.5 px-3 font-mono text-xs text-ink-400">{s.region}</td>
                  <td className="py-2.5 px-3">{s.dpa ? <CheckCircle2 className="w-4 h-4 text-emerald-400"/> : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-ink-500 mt-3">We notify customers 30 days before adding or replacing a subprocessor. Email <a href={`mailto:${BRAND.securityEmail}`} className="underline">{BRAND.securityEmail}</a> to subscribe.</p>
      </section>

      {/* Incident history */}
      <section className="mb-12">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-brand-400"/> Recent incidents</h2>
        <div className="space-y-2">
          {INCIDENTS.map(i => (
            <div key={i.date} className="rounded-lg border border-white/10 bg-ink-900/40 p-4">
              <div className="flex items-center justify-between mb-1">
                <div className="font-semibold text-sm">{i.title}</div>
                <div className="text-[11px] font-mono text-ink-500">{i.date}</div>
              </div>
              <div className="text-xs text-ink-400 leading-relaxed">{i.resolution}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-ink-500 mt-3">Live status at <Link href="/status" className="underline text-ink-300">/status</Link>.</p>
      </section>

      {/* Responsible disclosure */}
      <section className="rounded-2xl border border-amber-400/30 bg-amber-400/[0.04] p-6 mb-12 flex flex-col md:flex-row gap-5 items-start">
        <AlertTriangle className="w-6 h-6 text-amber-300 shrink-0"/>
        <div>
          <div className="font-bold mb-1">Responsible disclosure</div>
          <p className="text-sm text-ink-300 mb-3 leading-relaxed">
            Found a vulnerability? Email <a className="underline text-white" href={`mailto:${BRAND.securityEmail}`}>{BRAND.securityEmail}</a> with a reproducible report.
            We respond within 1 business day, work in good faith, and do not pursue legal action against
            researchers who follow our policy. Bounty program in private beta.
          </p>
          <Link href="/responsible-disclosure" className="text-xs font-mono text-amber-300 hover:text-amber-200">Read the policy →</Link>
        </div>
      </section>

      {/* Quick links */}
      <section className="grid md:grid-cols-2 gap-3">
        {SECURITY_LINKS.map(l => (
          <Link key={l.href} href={l.href} className="card flex items-center justify-between group">
            <div className="text-sm font-semibold">{l.label}</div>
            <span className="text-brand-400 group-hover:text-brand-300 text-xs font-mono">→</span>
          </Link>
        ))}
      </section>

      <div className="text-center mt-12">
        <Mail className="w-7 h-7 text-brand-400 mx-auto mb-2"/>
        <p className="text-sm text-ink-300">Security questions: <a href={`mailto:${BRAND.securityEmail}`} className="underline">{BRAND.securityEmail}</a></p>
      </div>
    </div>
  );
}
