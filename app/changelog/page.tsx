import Link from 'next/link';
import { GitCommit, Plus, Wrench, ShieldCheck, Sparkles } from 'lucide-react';

export const metadata = { title: 'Changelog · AgentGateway' };

type Tag = 'new' | 'improved' | 'fixed' | 'security';

const TAG_STYLES: Record<Tag, { label: string; cls: string; icon: any }> = {
  new: { label: 'NEW', cls: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300', icon: Plus },
  improved: { label: 'IMPROVED', cls: 'border-brand-400/30 bg-brand-400/10 text-brand-300', icon: Sparkles },
  fixed: { label: 'FIXED', cls: 'border-amber-400/30 bg-amber-400/10 text-amber-300', icon: Wrench },
  security: { label: 'SECURITY', cls: 'border-red-400/30 bg-red-400/10 text-red-300', icon: ShieldCheck }
};

const ENTRIES: Array<{ date: string; version: string; items: Array<{ tag: Tag; text: string }> }> = [
  {
    date: '2026-05-06',
    version: 'v0.7.0',
    items: [
      { tag: 'new', text: 'AgentGateway control plane v2: 7-layer architecture (discover, authn, authz, observe, meter, monetize, certify).' },
      { tag: 'new', text: '8-language localized site (English, Chinese, Japanese, Korean, Spanish, German, French, Portuguese).' },
      { tag: 'new', text: 'Use Cases page by segment: SaaS, API, publishers, marketplaces, support, enterprise IT, procurement.' },
      { tag: 'new', text: 'Compare page: replaces / extends / complements stance vs DIY MCP, Composio, API gateways, Cloudflare, Stripe, Auth0, Workato, Datadog.' },
      { tag: 'improved', text: 'Scan result page: business diagnosis cards with explicit unlock actions, per-category fix CTAs.' },
      { tag: 'improved', text: 'Trust Center: posture grid, subprocessors, incidents, responsible disclosure.' }
    ]
  },
  {
    date: '2026-05-03',
    version: 'v0.6.1',
    items: [
      { tag: 'improved', text: 'Hero rewritten: "Control the agents calling your business." Live ops console preview with synthetic data.' },
      { tag: 'improved', text: 'Pricing tiers clarified: Free / Pro / Business / Enterprise + usage add-ons.' },
      { tag: 'fixed', text: 'Removed unverified third-party stats; all numbers now sourced or labeled prediction.' },
      { tag: 'security', text: 'Pricing language no longer claims SOC 2 inclusion; status now "in progress, target Q1 2027".' }
    ]
  },
  {
    date: '2026-04-28',
    version: 'v0.6.0',
    items: [
      { tag: 'new', text: 'Hosted MCP server with OpenAPI → MCP tool generation, multi-tenant isolation, custom domains.' },
      { tag: 'new', text: 'AgentPay: x402 (Coinbase / Cloudflare) and Stripe MPP support; per-tool pricing tags; spending caps.' },
      { tag: 'new', text: 'AgentRank Index public benchmark dataset.' },
      { tag: 'improved', text: 'OAuth 2.1 + PKCE flow with Dynamic Client Registration (RFC 7591).' }
    ]
  },
  {
    date: '2026-04-12',
    version: 'v0.5.4',
    items: [
      { tag: 'fixed', text: 'Resolved 38-minute MCP latency event in eu-west-1 (upstream RDS failover).' },
      { tag: 'security', text: 'Audit log Merkle anchoring frequency increased to hourly.' }
    ]
  },
  {
    date: '2026-03-24',
    version: 'v0.5.0',
    items: [
      { tag: 'new', text: 'AgentRank Scanner v1.2: 50-signal evaluation across 9 categories (AGS-2026.05).' },
      { tag: 'new', text: 'Public llms.txt and AGENTS.md generation in AgentFix.' },
      { tag: 'improved', text: 'Workflow simulation: ChatGPT, Claude, Perplexity user-agents.' }
    ]
  },
  {
    date: '2026-02-19',
    version: 'v0.4.2',
    items: [
      { tag: 'new', text: 'SIEM export: Splunk HEC, Datadog Logs, S3, Elastic.' },
      { tag: 'new', text: 'Approval workflow engine for human-in-the-loop tools.' },
      { tag: 'improved', text: 'Per-tool rate limits and idempotency keys.' }
    ]
  },
  {
    date: '2026-01-15',
    version: 'v0.4.0',
    items: [
      { tag: 'new', text: 'Public beta launch.' },
      { tag: 'new', text: 'AgentRank Score, AgentFix, AgentGateway, AgentAuth, AgentPay, AgentCert (preview).' }
    ]
  }
];

export default function ChangelogPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <div className="mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Changelog</div>
        <h1 className="text-4xl font-bold mb-3">What shipped, and when.</h1>
        <p className="text-ink-400">
          Every customer-impacting change is published here within 24 hours. Subscribe via{' '}
          <Link href="/contact?topic=changelog" className="underline text-ink-200">email digest</Link> or
          the <Link href="/api/mcp" className="underline text-ink-200">MCP changelog tool</Link>.
        </p>
      </div>

      <div className="space-y-8">
        {ENTRIES.map(e => (
          <div key={e.version} className="border-l-2 border-white/10 pl-5 relative">
            <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-brand-400 border-2 border-ink-950" />
            <div className="flex items-baseline gap-3 mb-3">
              <div className="font-mono text-sm text-brand-400">{e.version}</div>
              <div className="text-xs text-ink-500 font-mono">{e.date}</div>
            </div>
            <ul className="space-y-2">
              {e.items.map((it, i) => {
                const T = TAG_STYLES[it.tag];
                return (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border shrink-0 inline-flex items-center gap-1 ${T.cls}`}>
                      <T.icon className="w-3 h-3" /> {T.label}
                    </span>
                    <span className="text-ink-200 leading-relaxed">{it.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="text-center text-xs text-ink-500 mt-12">
        <GitCommit className="w-4 h-4 inline mr-1 align-middle" />
        Source of truth: <a className="underline" href="https://github.com/linmuye45-ai/inlay-skills">github.com/linmuye45-ai/inlay-skills</a>
      </div>
    </div>
  );
}
