import Link from 'next/link';
import { CheckCircle2, ArrowRight, AlertTriangle, DollarSign, Server, ShieldCheck, Search, Wrench, Building2 } from 'lucide-react';
import { BRAND } from '@/lib/brand';

const TIERS = [
  {
    name: 'Free Scan',
    price: '$0',
    cadence: 'forever',
    fits: 'Anyone with a website or API',
    cta: { href: '/scan', label: 'Run a free scan' },
    primary: false,
    features: [
      'Public, unauthenticated scan',
      'AgentRank score + grade',
      'Public badge for your site',
      'Top 5 fix recommendations',
      'Re-scan anytime',
      '1 host, no monitoring'
    ],
    excluded: ['Auto-fix PRs', 'Hosted MCP', 'OAuth & audit logs', 'Payments']
  },
  {
    name: 'Developer / Pro',
    price: '$49 – $199',
    cadence: 'per host / month',
    fits: 'SaaS teams, indie API providers',
    cta: { href: '/contact?plan=pro', label: 'Start a 14-day trial' },
    primary: false,
    features: [
      'Everything in Free',
      'Continuous monitoring + Slack regression alerts',
      'Auto-fix PRs to GitHub',
      'Hosted llms.txt & AGENTS.md',
      'Basic hosted MCP endpoint (5K calls/mo)',
      'Authenticated scan (1 user)',
      'Email support'
    ],
    excluded: ['SSO', 'SIEM export', 'Approval workflows', 'AgentCert evidence pack']
  },
  {
    name: 'Business',
    price: '$299 – $999',
    cadence: 'per host / month',
    fits: 'API & SaaS scaleups',
    cta: { href: '/contact?plan=business', label: 'Talk to sales' },
    primary: true,
    features: [
      'Everything in Pro',
      'Production hosted MCP (100K calls/mo included)',
      'OAuth 2.1 + DCR + scoped delegation',
      'Tool-level scopes & approval policies',
      'Signed audit logs (90-day retention)',
      'Team workspaces + Google/Microsoft SSO',
      'AgentPay (x402, Stripe MPP, subscriptions)',
      'AgentRank Index private benchmark'
    ],
    excluded: ['BYO cloud', 'On-prem', 'Custom SLA']
  },
  {
    name: 'Enterprise',
    price: 'From $50k',
    cadence: 'annual contract',
    fits: 'Regulated, large orgs, multi-brand',
    cta: { href: '/contact?plan=enterprise', label: 'Request architecture review' },
    primary: false,
    features: [
      'Everything in Business',
      'Portfolio scanning (unlimited hosts)',
      'Custom policy engine',
      'BYO cloud (AWS / GCP / Azure)',
      'Single-tenant deployment',
      'Custom audit retention (up to 7y)',
      'SIEM export: Splunk, Datadog, Elastic, S3',
      'AgentCert procurement evidence pack',
      'Named CSM + 24×7 support + custom SLA',
      'Security questionnaire support'
    ],
    excluded: []
  }
];

const USAGE = [
  { name: 'Hosted MCP requests', price: '$0.30 per 1K calls', notes: '100K included on Business' },
  { name: 'Authenticated scans', price: '$0.50 per scan', notes: '500 included on Business' },
  { name: 'Workflow simulations', price: '$2 per simulation', notes: 'ChatGPT, Claude, Perplexity' },
  { name: 'Audit log retention', price: '$0.10 per GB-month', notes: '> included period' },
  { name: 'AgentPay platform fee', price: '5% – 15%', notes: 'Lower for enterprise volume' },
  { name: 'AgentCert evidence pack', price: '$2,500 / cert', notes: 'Annual renewal $1,500' }
];

const FAQ = [
  {
    q: 'Do you have SOC 2 today?',
    a: 'No. SOC 2 Type II is in progress with a target completion of Q1 2027. The full security posture, controls, and roadmap is on our Trust Center.'
  },
  {
    q: 'What does "agent-paid call" mean for revenue share?',
    a: 'When AgentPay collects payment from an agent on your behalf (x402 / Stripe MPP), AgentGateway takes a platform fee. Your subscription, OAuth, and audit features are not metered.'
  },
  {
    q: 'Can I self-host?',
    a: 'BYO cloud (AWS / GCP / Azure) is available on Enterprise via Helm chart and a private control-plane link. Fully air-gapped on-prem is on the roadmap for Q3 2026.'
  },
  {
    q: 'Can I use AgentGateway with my existing API gateway / Auth0 / WorkOS / Cloudflare?',
    a: 'Yes. AgentGateway is a control plane for agent traffic. We integrate with API gateways (Kong, Apigee, AWS API Gateway), identity providers (Auth0, Okta, WorkOS), and edge platforms (Cloudflare, Vercel). See the /compare page.'
  },
  {
    q: 'Do you charge for the public scanner?',
    a: 'No. Free scans are unlimited. We pay for them because they fuel the AgentRank Index and surface customers who need the rest of the platform.'
  }
];

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Pricing</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Free scan. Production-priced gateway. Pay-per-use payments.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">
          Start free. Pay when you have monitoring, OAuth, audit, or paid agent traffic. Enterprise plans
          add policy, BYO cloud, and procurement-grade evidence.
        </p>
      </div>

      {/* Compliance honesty banner */}
      <div className="rounded-lg border border-amber-400/30 bg-amber-400/[0.04] px-4 py-3 mb-10 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
        <div className="text-xs text-ink-300 leading-relaxed">
          <span className="font-semibold text-amber-200">Compliance status (no overclaims):</span>{' '}
          SOC 2 Type II <strong>in progress, target Q1 2027</strong>. ISO 27001 on roadmap. External pen test
          performed annually + after major releases. Full posture, subprocessors, DPA, and incident history
          on the{' '}
          <Link href="/trust" className="underline text-ink-100 hover:text-white">
            Trust Center
          </Link>
          . We do not include compliance reports in tiers we have not yet earned.
        </div>
      </div>

      {/* Tier grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {TIERS.map(t => (
          <div
            key={t.name}
            className={`rounded-2xl p-6 flex flex-col border ${
              t.primary
                ? 'border-brand-400/50 bg-gradient-to-b from-brand-500/10 to-transparent shadow-2xl'
                : 'border-white/10 bg-ink-900/40'
            }`}
          >
            {t.primary && (
              <div className="text-[10px] uppercase tracking-wider text-brand-400 font-semibold mb-2">
                Most popular
              </div>
            )}
            <div className="text-xs uppercase tracking-wider text-ink-500 mb-1">{t.fits}</div>
            <div className="text-xl font-bold mb-1">{t.name}</div>
            <div className="text-2xl font-mono text-white">{t.price}</div>
            <div className="text-xs text-ink-400 mb-5">{t.cadence}</div>

            <ul className="space-y-1.5 text-xs text-ink-200 mb-4">
              {t.features.map(f => (
                <li key={f} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
              {t.excluded.map(f => (
                <li key={f} className="flex items-start gap-1.5 text-ink-500 line-through">
                  <span className="w-3.5 h-3.5 shrink-0 mt-0.5">·</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href={t.cta.href}
              className={`mt-auto btn text-sm ${t.primary ? 'btn-primary' : 'btn-ghost'}`}
            >
              {t.cta.label} <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        ))}
      </div>

      {/* Usage table */}
      <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-6 mb-16">
        <div className="flex items-center gap-2 mb-1">
          <DollarSign className="w-4 h-4 text-brand-400" />
          <h2 className="text-xl font-bold">Usage-based add-ons</h2>
        </div>
        <p className="text-sm text-ink-400 mb-5">
          Predictable pricing on the things that scale with agent traffic. Volume discounts apply
          automatically; Enterprise plans pre-purchase blocks.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wider text-ink-500 border-b border-white/5">
              <tr>
                <th className="py-2 pr-4 font-medium">Resource</th>
                <th className="py-2 pr-4 font-medium">Price</th>
                <th className="py-2 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {USAGE.map(u => (
                <tr key={u.name} className="border-b border-white/5 last:border-b-0">
                  <td className="py-3 pr-4 text-ink-200">{u.name}</td>
                  <td className="py-3 pr-4 font-mono text-brand-400">{u.price}</td>
                  <td className="py-3 text-ink-400 text-xs">{u.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Why this pricing */}
      <div className="grid md:grid-cols-3 gap-4 mb-16">
        {[
          {
            i: Search,
            t: 'Free scan is the lead engine',
            d: 'Every scan teaches the AgentRank Index. We pay for them because the data moat is more valuable than gated access.'
          },
          {
            i: Server,
            t: 'Gateway is priced per host',
            d: 'A host is one tenant-isolated MCP endpoint. You scale by host, not by seat — agents do not need seats.'
          },
          {
            i: ShieldCheck,
            t: 'Auth & audit ride together',
            d: 'OAuth, scoped delegation, and audit logs are a single system. We do not split them across SKUs.'
          }
        ].map((c, i) => (
          <div key={i} className="card">
            <c.i className="w-5 h-5 text-brand-400 mb-2" />
            <div className="font-semibold mb-1">{c.t}</div>
            <div className="text-xs text-ink-400 leading-relaxed">{c.d}</div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-5">Pricing FAQ</h2>
        <div className="space-y-3">
          {FAQ.map((f, i) => (
            <details key={i} className="group rounded-lg border border-white/10 bg-white/[0.02] p-4">
              <summary className="cursor-pointer text-sm font-semibold text-white flex items-center justify-between">
                {f.q}
                <span className="text-ink-500 group-open:rotate-45 transition">+</span>
              </summary>
              <p className="text-sm text-ink-400 mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="text-center mt-16 max-w-xl mx-auto">
        <Building2 className="w-8 h-8 text-brand-400 mx-auto mb-3" />
        <h3 className="text-2xl font-bold mb-3">Need procurement-grade evidence?</h3>
        <p className="text-sm text-ink-400 mb-4">
          AgentCert delivers a versioned, signed evidence pack: scorecard, control mapping, audit-log
          sample, and a security questionnaire ready to drop into your VRM tool.
        </p>
        <div className="flex items-center justify-center gap-2">
          <Link href="/agentcert" className="btn btn-primary text-sm">
            See AgentCert <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
          <Link href="/trust" className="btn btn-ghost text-sm">
            Trust Center
          </Link>
        </div>
      </div>
    </div>
  );
}
