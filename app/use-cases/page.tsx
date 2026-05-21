import Link from 'next/link';
import { ArrowRight, Bot, Server, KeyRound, DollarSign, ShieldCheck, Wrench, Search, FileText, Building2, ShoppingBag, Globe2, LifeBuoy, Headphones, BookOpen, Code2 } from 'lucide-react';

export const metadata = { title: 'Use cases · AgentGateway' };

const SEGMENTS = [
  {
    id: 'saas',
    icon: Server,
    audience: 'B2B SaaS vendors',
    headline: 'Let agents use your product safely.',
    pain: 'Your customers ask Claude to update their CRM, your support agent to file a ticket, your finance bot to pull a report. Your product was not designed for non-human callers.',
    win: 'Map your existing OpenAPI to a hosted MCP server in an afternoon. Scope each tool. Add approvals on destructive actions. Ship audit logs your customer\'s CISO can subscribe to.',
    metrics: ['Avg. integration time: 1 afternoon', 'Approval coverage: 100% of write tools', 'Audit retention: 90 days included'],
    quote: 'We did not need to rebuild our API. We pointed AgentGateway at our OpenAPI spec and shipped agent access the same week.',
    persona: 'Head of Platform, mid-market SaaS',
    primaryProduct: 'AgentGateway',
    cta: { href: '/gateway', label: 'See AgentGateway' }
  },
  {
    id: 'api',
    icon: Code2,
    audience: 'API & data companies',
    headline: 'Monetize agent calls instead of being scraped.',
    pain: 'AI agents already hit your endpoints. Some respect your rate limits. Most do not. Either way, you are paying compute and bandwidth to a customer that did not sign up.',
    win: 'Tag tools with x-paymcp-price. Charge per call in USD (Stripe MPP) or USDC (x402). Receipt every transaction. Spending caps prevent runaway bots. Fall back to human checkout when the agent cannot pay.',
    metrics: ['Per-call billing precision: ms-level', 'Settlement: USD or USDC', 'Platform fee: 5%–15% on agent-paid calls'],
    quote: 'Half our scraper traffic became revenue once we tagged the right endpoints. The other half got a polite 402.',
    persona: 'Founder, niche data API',
    primaryProduct: 'AgentPay',
    cta: { href: '/payments', label: 'See AgentPay' }
  },
  {
    id: 'publishers',
    icon: BookOpen,
    audience: 'Publishers & content',
    headline: 'Charge AI crawlers and agent APIs.',
    pain: 'Search crawlers sent referrals. AI crawlers consume your work and produce answers without sending anyone back. Your content trained someone else\'s model and you saw no revenue.',
    win: 'Pay-per-crawl for AI bots, pay-per-call for structured content APIs, Markdown content negotiation, and a Cloudflare-compatible robots / x402 policy. Fall back to human paywall on the page.',
    metrics: ['Markdown negotiation supported', 'Crawler classification: 40+ named bots', 'Pay-per-crawl + pay-per-call'],
    quote: 'We turned our archive into a paid agent API in two weeks. The first paying customer was a research bot.',
    persona: 'CTO, business news publisher',
    primaryProduct: 'AgentPay + AgentGateway',
    cta: { href: '/payments', label: 'See pay-per-crawl' }
  },
  {
    id: 'marketplaces',
    icon: ShoppingBag,
    audience: 'Marketplaces',
    headline: 'Expose inventory to shopping and procurement agents.',
    pain: 'Procurement bots and shopping agents already compare your prices. If they cannot read your inventory, schemas, or checkout, you lose the comparison without ever knowing.',
    win: 'AGENTS.md skill registry, OpenAPI catalog, MCP Server Card with verified inventory tools (search, quote, reserve, checkout). AgentRank Index puts you in the verified directory procurement agents prefer.',
    metrics: ['Verified MCP listing on AgentRank Index', 'Quote→checkout flow under 3 tool calls', 'Per-vendor scopes for B2B carts'],
    quote: 'Procurement teams started arriving via their own agents. We could finally attribute that traffic.',
    persona: 'VP Product, B2B marketplace',
    primaryProduct: 'AgentRank + AgentGateway',
    cta: { href: '/scan', label: 'Scan your marketplace' }
  },
  {
    id: 'support',
    icon: LifeBuoy,
    audience: 'Support teams',
    headline: 'Let agents create tickets — with scoped delegation.',
    pain: 'Your customers want their AI assistant to file tickets, look up orders, and request refunds. Your security team will not let an agent run your support tooling without scopes, approvals, and audit.',
    win: 'Tool-level scopes (read_order, write_ticket, request_refund). Refunds always require human approval via Slack. Every action is signed in the audit log. Customers see a clean handoff in their agent UI.',
    metrics: ['Refund approvals: 100% human-in-loop', 'Average approval latency: < 90s', 'Audit replay: 1-click'],
    quote: 'Our support volume from agents tripled. We onboarded zero net-new headcount.',
    persona: 'Director of Support Ops, fintech',
    primaryProduct: 'AgentAuth',
    cta: { href: '/security', label: 'See AgentAuth' }
  },
  {
    id: 'enterprise-it',
    icon: Building2,
    audience: 'Enterprise IT & platform',
    headline: 'Govern internal agents like you govern employees.',
    pain: 'Engineers and analysts are spinning up MCP servers and connecting agents to internal tools. You need non-human identity, scoped access, audit, and a kill-switch — across the whole company.',
    win: 'Centralized AgentAuth: every internal agent registers via DCR, gets scoped tokens, and writes to a single signed audit log. Policy engine enforces scope, region, and approval rules. SIEM export to your existing Splunk / Datadog.',
    metrics: ['Single non-human identity per agent', 'Centralized audit across departments', 'Policy engine: scope + region + approval'],
    quote: 'It became the OpenAI/Claude/Gemini control plane for our company. Security signed off in one quarter.',
    persona: 'CISO, Fortune 500',
    primaryProduct: 'AgentAuth + AgentCert',
    cta: { href: '/enterprise', label: 'View enterprise architecture' }
  },
  {
    id: 'procurement',
    icon: FileText,
    audience: 'Procurement & vendor risk',
    headline: 'Verify agent readiness of every vendor.',
    pain: 'Your business is buying SaaS, APIs, and content services that agents will hit on day one. You need a repeatable way to grade vendors on agent readiness — auth, audit, payments, data flow.',
    win: 'AgentCert: a procurement-ready evidence pack mapped to your VRM controls, with versioned scorecards, audit-log samples, and a security questionnaire pack. Renewal cadence baked in.',
    metrics: ['Standard: AGS-2026.05', 'Versioned, signed evidence pack', 'Automated annual renewal'],
    quote: 'We added an AgentRank threshold to our RFP minimums. Vendors started fixing their MCP setups before pitching us.',
    persona: 'Head of Procurement, multinational',
    primaryProduct: 'AgentCert',
    cta: { href: '/agentcert', label: 'See AgentCert' }
  }
];

const ANTI_PATTERNS = [
  'Personal blogs and 1-page brochure sites — they are not the customer agents need to act on.',
  'Companies that want to block all agent traffic — we are about safe access, not refusal.',
  'Greenfield products with no existing API — start with a real product first; we are an access layer.',
  'Use cases that require shipping a custom LLM — we are infrastructure, not a model vendor.'
];

export default function UseCasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Use cases</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Built for the teams agents will hit first.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">
          AgentGateway is most valuable to companies whose customers, partners, or internal users are
          already routing work through AI agents. Pick the segment that matches you to see the deploy
          shape, scopes, and revenue model.
        </p>
      </div>

      <div className="space-y-6">
        {SEGMENTS.map(s => {
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              id={s.id}
              className="rounded-2xl border border-white/10 bg-ink-900/40 p-6 md:p-8 grid lg:grid-cols-[260px,1fr,260px] gap-6"
            >
              {/* Identity column */}
              <div>
                <div className="w-10 h-10 rounded-lg bg-brand-400/10 border border-brand-400/30 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-brand-400" />
                </div>
                <div className="text-xs uppercase tracking-wider text-ink-500 mb-1">Audience</div>
                <div className="font-semibold">{s.audience}</div>
                <div className="mt-3 text-[11px] font-mono text-brand-400">{s.primaryProduct}</div>
              </div>

              {/* Story column */}
              <div>
                <h2 className="text-2xl font-bold mb-3">{s.headline}</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.04] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold mb-1">Pain today</div>
                    <p className="text-sm text-ink-300 leading-relaxed">{s.pain}</p>
                  </div>
                  <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/[0.04] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-emerald-300 font-semibold mb-1">With AgentGateway</div>
                    <p className="text-sm text-ink-200 leading-relaxed">{s.win}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {s.metrics.map(m => (
                    <div key={m} className="text-[11px] text-ink-400 rounded border border-white/5 bg-white/[0.02] px-2 py-1.5">
                      {m}
                    </div>
                  ))}
                </div>
                <blockquote className="mt-4 border-l-2 border-brand-400/40 pl-4 text-sm text-ink-300 italic">
                  "{s.quote}"
                  <div className="not-italic text-[11px] text-ink-500 mt-1">— {s.persona} (illustrative)</div>
                </blockquote>
              </div>

              {/* CTA column */}
              <div className="flex flex-col items-start lg:items-end justify-between">
                <Link href={s.cta.href} className="btn btn-primary text-sm w-full lg:w-auto justify-center">
                  {s.cta.label} <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <Link href="/contact" className="text-xs text-ink-400 hover:text-white mt-3">
                  Talk to a solutions engineer →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Anti-patterns */}
      <div className="mt-12 rounded-2xl border border-white/10 bg-ink-900/40 p-6">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-4 h-4 text-ink-400" />
          <h2 className="text-lg font-bold">When AgentGateway is not the right fit</h2>
        </div>
        <p className="text-sm text-ink-400 mb-3">We say no to these on purpose, so the platform stays focused.</p>
        <ul className="space-y-2 text-sm text-ink-300">
          {ANTI_PATTERNS.map((a, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-ink-500">·</span>
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center mt-12">
        <Link href="/scan" className="btn btn-primary">
          Scan your site free <ArrowRight className="w-4 h-4 ml-1.5" />
        </Link>
        <Link href="/compare" className="btn btn-ghost ml-2">
          Compare to alternatives
        </Link>
      </div>
    </div>
  );
}
