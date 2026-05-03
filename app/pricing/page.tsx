import Link from 'next/link';
import { Check, X, Sparkles, Building2, Rocket, Zap } from 'lucide-react';

const TIERS = [
  {
    name: 'Free',
    icon: Zap,
    price: '$0',
    cadence: 'forever',
    desc: 'Run unlimited public scans. Perfect for one-off audits.',
    cta: 'Run a scan',
    href: '/scan',
    features: [
      ['Unlimited public scans', true],
      ['Per-category breakdown', true],
      ['Public badge', true],
      ['Continuous monitoring', false],
      ['Team workspace', false],
      ['Private MCP host', false],
      ['Auto-fix PRs', false],
      ['Procurement-grade report', false]
    ]
  },
  {
    name: 'Pro',
    icon: Sparkles,
    price: '$49',
    cadence: '/ host / month',
    desc: 'For sites that want to climb the leaderboard fast.',
    cta: 'Start 14-day trial',
    href: '/dashboard',
    highlight: true,
    features: [
      ['Everything in Free', true],
      ['Hourly monitoring', true],
      ['Regression alerts (Slack/email)', true],
      ['Hosted llms.txt + MCP', true],
      ['Auto-fix PRs to your repo', true],
      ['PayMCP revenue analytics', true],
      ['SOC 2 Type II report', false],
      ['Custom SLA', false]
    ]
  },
  {
    name: 'Business',
    icon: Building2,
    price: '$299',
    cadence: '/ host / month',
    desc: 'For agent-native vendors and 100+ host portfolios.',
    cta: 'Talk to sales',
    href: '/contact',
    features: [
      ['Everything in Pro', true],
      ['Multi-tenant teams (mcp_plexus)', true],
      ['SSO + SAML', true],
      ['SOC 2 Type II + ISO 27001', true],
      ['Procurement-grade audit PDFs', true],
      ['White-label badges', true],
      ['Bring-your-own model', true],
      ['Volume PayMCP rebates', true]
    ]
  },
  {
    name: 'Enterprise',
    icon: Rocket,
    price: 'Custom',
    cadence: 'volume + portfolio',
    desc: 'For Fortune 500 brands shipping 1,000+ properties.',
    cta: 'Talk to sales',
    href: '/contact',
    features: [
      ['Dedicated infrastructure', true],
      ['Private cloud / on-prem', true],
      ['Custom scoring weights', true],
      ['Embedded analyst hours', true],
      ['Direct Anthropic / OpenAI liaison', true],
      ['99.99% uptime SLA', true],
      ['DPAs, BAAs, FedRAMP path', true],
      ['Quarterly board readout', true]
    ]
  }
];

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Pricing</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Free to scan. Priced like the SEO tools you already pay for.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">Ahrefs, SEMrush, Moz built $10B businesses on PageRank. AgentRank is the same playbook for the next platform shift.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {TIERS.map(t => (
          <div key={t.name} className={`card relative flex flex-col ${t.highlight ? 'border-brand-400/40 ring-2 ring-brand-400/20 bg-brand-500/5' : ''}`}>
            {t.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-500 text-ink-950 text-xs font-bold">Most popular</div>}
            <t.icon className="w-7 h-7 text-brand-400 mb-3"/>
            <h3 className="text-2xl font-bold">{t.name}</h3>
            <div className="mt-3 mb-2">
              <span className="text-4xl font-bold">{t.price}</span>
              <span className="text-sm text-ink-400 ml-1">{t.cadence}</span>
            </div>
            <p className="text-sm text-ink-400 mb-5">{t.desc}</p>
            <ul className="space-y-2 mb-6 flex-1">
              {t.features.map(([label, ok], i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  {ok ? <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0"/> : <X className="w-4 h-4 text-ink-600 mt-0.5 shrink-0"/>}
                  <span className={ok ? 'text-ink-200' : 'text-ink-500'}>{label}</span>
                </li>
              ))}
            </ul>
            <Link href={t.href} className={`btn ${t.highlight ? 'btn-primary' : 'btn-ghost'} w-full`}>{t.cta}</Link>
          </div>
        ))}
      </div>

      <div className="mt-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-6">Plus — earn revenue every time an agent calls your tools</h2>
        <div className="card">
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold gradient-text">$0.001 – $50</div>
              <div className="text-xs text-ink-400 mt-1">price band per tool call</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">90%</div>
              <div className="text-xs text-ink-400 mt-1">revenue share to publisher</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">USD · USDC</div>
              <div className="text-xs text-ink-400 mt-1">stripe + x402 settlement</div>
            </div>
          </div>
          <p className="text-sm text-ink-300 text-center mt-6">PayMCP turns your MCP server from a cost center into a revenue stream. Set per-tool pricing, accept agent payments, and get paid out weekly.</p>
        </div>
      </div>

      <FAQ />
    </div>
  );
}

function FAQ() {
  const faqs = [
    ['Why should I care about Agent Readiness?', 'Per Ora\'s April 2026 report, 99% of the web fails frontier-agent workflows. By Q4 2026, B2B procurement will use Agent Readiness as a hard gate. If your score is < 50, you literally can\'t bid.'],
    ['How is this different from SEO?', 'PageRank rewarded sites humans linked to. AgentRank rewards sites agents can use — read, authenticate, transact, stream. The two will coexist for years, but agent traffic is growing 24× faster than human search.'],
    ['Do you support self-hosting?', 'Yes — Business and Enterprise tiers include on-prem and BYO-cloud deployment. The scoring engine, MCP host, and PayMCP layer are all containerized.'],
    ['What about privacy?', 'Public scans use only public endpoints (homepage, /llms.txt, /robots.txt, /api/mcp). Authenticated scans run inside your tenant — we never store your auth tokens.'],
    ['Refunds?', 'Yes — 30-day money-back on Pro and Business. Enterprise refunds per contract.']
  ];
  return (
    <div className="mt-16 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6">FAQ</h2>
      <div className="space-y-3">
        {faqs.map(([q, a], i) => (
          <details key={i} className="card group">
            <summary className="cursor-pointer font-semibold flex items-center justify-between">
              {q}
              <span className="text-ink-500 group-open:rotate-180 transition">▾</span>
            </summary>
            <p className="text-ink-400 text-sm mt-3">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
