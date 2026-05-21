'use client';
import Link from 'next/link';
import {
  ArrowRight,
  Search,
  Wrench,
  Server,
  ShieldCheck,
  DollarSign,
  Award,
  KeyRound,
  Bot,
  Globe2,
  Code2,
  Lock,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Building2,
  GitPullRequest,
  Zap,
  Gauge,
  FileText,
  Eye,
  Layers,
  Cpu,
  Network
} from 'lucide-react';
import HeroConsole from '@/components/HeroConsole';
import HeroScanInput from '@/components/HeroScanInput';
import { BRAND, FAILURE_MODES, LAYERS, PRODUCTS, STEPS } from '@/lib/brand';
import { useI18n } from '@/lib/i18n/I18nProvider';

const ICONS: Record<string, any> = {
  Search, Wrench, Server, ShieldCheck, DollarSign, Award, KeyRound, Bot, Globe2, Code2, Lock, Activity
};

export default function HomePage() {
  const { t } = useI18n();

  return (
    <>
      {/* HERO ============================================================ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[700px] bg-brand-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 pt-14 pb-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left column: copy + CTA + scan */}
            <div className="i18n-fade">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-400" />
                </span>
                {t('hero.badge', { std: BRAND.standardVersion })}
              </div>

              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5 leading-[1.05]">
                <span className="text-white">{t('hero.title.a')} </span>
                <span className="gradient-text">{t('hero.title.b')}</span>
              </h1>

              <p className="text-base md:text-lg text-ink-300 mb-7 max-w-xl">
                {t('hero.sub')}
              </p>

              <div className="mb-5">
                <HeroScanInput />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <Link href="/gateway" className="btn btn-ghost text-sm">
                  {t('hero.ctaSecondary')} <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <Link href="/security" className="btn btn-ghost text-sm">
                  {t('hero.ctaTertiary')}
                </Link>
                <Link href="/enterprise" className="text-sm text-ink-400 hover:text-white">
                  View enterprise architecture →
                </Link>
              </div>

              {/* Standards strip */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="text-[10px] uppercase tracking-wider text-ink-500 mb-3">{t('trust.aligned')}</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    ['MCP', 'Anthropic + OpenAI'],
                    ['x402', 'Coinbase / Cloudflare'],
                    ['MPP', 'Stripe Machine Payments'],
                    ['AGENTS.md', 'Linux Foundation']
                  ].map(([k, v]) => (
                    <div key={k} className="px-3 py-1.5 rounded border border-white/5 bg-white/[0.02]">
                      <div className="font-mono text-xs text-brand-400">{k}</div>
                      <div className="text-[10px] text-ink-500">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column: live console preview */}
            <div className="lg:pl-4">
              <HeroConsole />
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM ========================================================= */}
      <section className="py-20 border-y border-white/5 bg-gradient-to-b from-ink-950 to-ink-900/40">
        <div className="max-w-6xl mx-auto px-6 i18n-fade">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-300 uppercase mb-3">
              <AlertTriangle className="w-3.5 h-3.5" /> {t('problem.kicker')}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl mx-auto leading-tight">
              {t('problem.title.a')}
              <br />
              <span className="gradient-text">{t('problem.title.b')}</span>
            </h2>
            <p className="text-ink-400 max-w-3xl mx-auto leading-relaxed">{t('problem.body')}</p>
          </div>

          {/* Failure cards mapped to products */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FAILURE_MODES.map(f => (
              <Link key={f.id} href={f.href} className="card group flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-md bg-amber-400/10 border border-amber-400/30 flex items-center justify-center">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <div className="text-sm font-semibold text-amber-300">
                    {t(`fail.${f.id}.t` as any) ?? f.title}
                  </div>
                </div>
                <p className="text-sm text-ink-300 leading-relaxed mb-3">
                  {t(`fail.${f.id}.p` as any) ?? f.pain}
                </p>
                <div className="mt-auto pt-3 border-t border-white/5">
                  <div className="flex items-start gap-1.5 text-xs text-ink-400 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{t(`fail.${f.id}.f` as any) ?? f.fix}</span>
                  </div>
                  <div className="mt-3 text-[11px] font-mono text-brand-400 group-hover:text-brand-300">
                    → {f.product}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Cards row: tactical statements */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3 mt-10">
            {[
              { i: Globe2, t: 'Browsers click. Agents call tools.' },
              { i: KeyRound, t: 'Humans log in once. Agents need delegated scopes.' },
              { i: Search, t: 'Search crawlers send referrals. Agents may consume without attribution.' },
              { i: Lock, t: 'APIs trust keys. Enterprises need user-level consent and audit.' },
              { i: DollarSign, t: 'Checkout assumes humans. Agents need programmable rails.' }
            ].map((c, i) => (
              <div key={i} className="card text-xs text-ink-300 leading-snug">
                <c.i className="w-4 h-4 text-brand-400 mb-2" />
                {c.t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE / SOLUTION ========================================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 i18n-fade">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">
              {t('arch.kicker')}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-4xl mx-auto leading-tight">
              {t('arch.title')}
            </h2>
            <p className="text-ink-400 max-w-2xl mx-auto">{t('arch.body')}</p>
          </div>

          {/* Architecture diagram */}
          <div className="rounded-2xl border border-white/10 bg-ink-900/40 backdrop-blur p-6 md:p-8">
            <div className="grid md:grid-cols-[1fr,2fr,1fr] gap-6 items-stretch">
              {/* Left: agents */}
              <div className="rounded-xl border border-white/10 bg-ink-950/60 p-5">
                <div className="text-[10px] uppercase tracking-wider text-ink-500 mb-2">{t('arch.left')}</div>
                <div className="text-lg font-semibold mb-3">Inbound agent traffic</div>
                <p className="text-xs text-ink-400 leading-relaxed">{t('arch.left.list')}</p>
                <div className="mt-4 space-y-1.5">
                  {['discovery', 'handshake', 'authn', 'tool call', 'pay'].map(s => (
                    <div key={s} className="flex items-center gap-2 text-[11px] font-mono text-ink-300">
                      <span className="w-1 h-1 rounded-full bg-brand-400" /> {s}
                    </div>
                  ))}
                </div>
              </div>

              {/* Center: 7 layers */}
              <div className="rounded-xl border border-brand-400/30 bg-gradient-to-b from-brand-500/[0.06] to-transparent p-5">
                <div className="text-[10px] uppercase tracking-wider text-brand-400 mb-2">
                  AgentGateway control plane
                </div>
                <div className="text-lg font-semibold mb-3">Seven layers, one platform</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {LAYERS.map((l, i) => (
                    <div
                      key={l.id}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-2"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
                        <span className="text-[9px] font-mono text-brand-400">0{i + 1}</span>
                        {l.name}
                      </div>
                      <div className="text-[10px] text-ink-400 leading-snug mt-0.5">{l.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: business */}
              <div className="rounded-xl border border-white/10 bg-ink-950/60 p-5">
                <div className="text-[10px] uppercase tracking-wider text-ink-500 mb-2">{t('arch.right')}</div>
                <div className="text-lg font-semibold mb-3">Your existing systems</div>
                <p className="text-xs text-ink-400 leading-relaxed">{t('arch.right.list')}</p>
                <div className="mt-4 space-y-1.5">
                  {['REST APIs', 'GraphQL', 'Databases', 'Stripe', 'Helpdesk'].map(s => (
                    <div key={s} className="flex items-center gap-2 text-[11px] font-mono text-ink-300">
                      <span className="w-1 h-1 rounded-full bg-cyan-400" /> {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 5-step flow */}
          <div className="grid md:grid-cols-5 gap-3 mt-8">
            {STEPS.map(s => {
              const Icon = ICONS[s.icon] ?? Search;
              return (
                <Link key={s.n} href={s.href} className="card group">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-md bg-brand-400/10 border border-brand-400/30 flex items-center justify-center text-[11px] font-mono font-bold text-brand-400">
                      0{s.n}
                    </div>
                    <Icon className="w-4 h-4 text-brand-400" />
                  </div>
                  <div className="font-semibold mb-1">{s.name}</div>
                  <div className="text-xs text-ink-400 leading-relaxed">{s.desc}</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTS ======================================================== */}
      <section className="py-20 border-y border-white/5 bg-ink-900/30">
        <div className="max-w-6xl mx-auto px-6 i18n-fade">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">
              {t('products.kicker')}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-3">{t('products.title')}</h2>
            <p className="text-ink-400 max-w-2xl mx-auto">
              Each product line is purchasable on its own. Together they form the closed loop:
              detect → fix → expose → secure → monetize.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {PRODUCTS.map(p => {
              const Icon = ICONS[p.icon] ?? Server;
              return (
                <Link key={p.id} href={p.href} className="card group">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-400/10 border border-brand-400/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-brand-400" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-ink-500">{p.role}</div>
                      <div className="text-xl font-bold">{p.name}</div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-white mb-2">{p.tagline}</div>
                  <p className="text-sm text-ink-400 leading-relaxed mb-4">{p.desc}</p>
                  <div className="grid grid-cols-2 gap-1.5 mb-4">
                    {p.features.slice(0, 6).map(f => (
                      <div key={f} className="flex items-start gap-1.5 text-[11px] text-ink-300">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-mono text-brand-400 group-hover:text-brand-300">
                    Explore {p.name} →
                  </div>
                </Link>
              );
            })}
          </div>

          {/* AgentCert callout */}
          <div className="mt-6 rounded-xl border border-white/10 bg-ink-950/60 p-5 flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-300" />
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-wider text-ink-500">Enterprise trust artifact</div>
              <div className="text-base font-bold mb-1">AgentCert — pass procurement and security review</div>
              <div className="text-sm text-ink-400 leading-relaxed">
                Versioned, signed evidence package: scorecard, control mapping, audit-log sample, security
                questionnaire pack, renewal cadence.
              </div>
            </div>
            <Link href="/agentcert" className="btn btn-ghost text-sm">
              View AgentCert <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ENTERPRISE ====================================================== */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 i18n-fade">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">
                {t('ent.kicker')}
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{t('ent.title')}</h2>
              <p className="text-ink-400 mb-6 leading-relaxed">
                When agents become non-human identities accessing real customer data, you need the same
                rigor your team expects from Okta, Auth0, Datadog, and Snyk — built for tool calls, not page
                loads.
              </p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {[
                  { i: KeyRound, t: 'OAuth 2.1 + PKCE + DCR' },
                  { i: Layers, t: 'Tool-level scopes' },
                  { i: ShieldCheck, t: 'Tenant-isolated MCP endpoints' },
                  { i: FileText, t: 'Signed audit logs' },
                  { i: Eye, t: 'SIEM export (Splunk, Datadog)' },
                  { i: GitPullRequest, t: 'Human-in-the-loop approvals' },
                  { i: Gauge, t: 'Rate limits + circuit breakers' },
                  { i: Lock, t: 'Data retention controls' },
                  { i: Building2, t: 'BYO cloud / on-prem options' },
                  { i: FileText, t: 'Security questionnaire support' }
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-ink-200">
                    <b.i className="w-4 h-4 text-brand-400 shrink-0" />
                    <span>{b.t}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Link href="/enterprise" className="btn btn-primary text-sm">
                  {t('ent.cta')} <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <Link href="/trust" className="btn btn-ghost text-sm">
                  Trust Center
                </Link>
              </div>
            </div>

            {/* Deployment matrix */}
            <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-6">
              <div className="text-xs uppercase tracking-wider text-ink-500 mb-4">Deployment options</div>
              <div className="space-y-3">
                {[
                  {
                    t: 'AgentGateway Cloud',
                    d: 'Multi-tenant SaaS. Fastest path to production. Default for Pro & Business.',
                    status: 'GA'
                  },
                  {
                    t: 'Single-tenant Cloud',
                    d: 'Dedicated tenant, dedicated subdomain, isolated data store. Enterprise plan.',
                    status: 'GA'
                  },
                  {
                    t: 'BYO cloud (AWS / GCP / Azure)',
                    d: 'AgentGateway runs in your VPC. We manage the control plane via private link.',
                    status: 'EAP'
                  },
                  {
                    t: 'On-prem / air-gapped',
                    d: 'Helm chart, signed images, offline license, customer-managed keys.',
                    status: 'Roadmap Q3 2026'
                  }
                ].map((d, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-white/5 bg-white/[0.02] p-3"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-semibold text-sm">{d.t}</div>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          d.status === 'GA'
                            ? 'bg-emerald-400/10 text-emerald-300 border border-emerald-400/30'
                            : d.status === 'EAP'
                            ? 'bg-amber-400/10 text-amber-300 border border-amber-400/30'
                            : 'bg-ink-700 text-ink-300 border border-white/10'
                        }`}
                      >
                        {d.status}
                      </span>
                    </div>
                    <div className="text-xs text-ink-400 leading-relaxed">{d.d}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-[11px] text-ink-500 leading-relaxed">
                SOC 2 Type II target Q1 2027. ISO 27001 in roadmap. Pen test cadence:
                external annually + after major releases. See{' '}
                <Link href="/trust" className="underline text-ink-300 hover:text-white">
                  Trust Center
                </Link>
                .
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPER ======================================================= */}
      <section className="py-20 border-y border-white/5 bg-gradient-to-b from-ink-900/30 to-ink-950">
        <div className="max-w-6xl mx-auto px-6 i18n-fade">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* CLI block */}
            <div className="rounded-xl border border-white/10 bg-black/60 p-5 font-mono text-xs leading-7 text-ink-200 overflow-auto scrollbar-thin">
              <div className="text-ink-500 mb-2"># 1. Install + scan</div>
              <div><span className="text-emerald-400">$</span> npx agentgateway init</div>
              <div><span className="text-emerald-400">$</span> npx agentgateway scan https://your-company.com</div>
              <div className="text-ink-500 mt-3 mb-2"># 2. Import OpenAPI → MCP tools</div>
              <div><span className="text-emerald-400">$</span> npx agentgateway import-openapi ./openapi.json</div>
              <div className="text-ink-500 mt-3 mb-2"># 3. Deploy hosted MCP</div>
              <div><span className="text-emerald-400">$</span> npx agentgateway deploy --env=prod</div>
              <div><span className="text-cyan-400">→ mcp.agentgateway.io/t/your-org</span></div>
              <div className="text-ink-500 mt-3 mb-2"># 4. Test with a real agent</div>
              <div><span className="text-emerald-400">$</span> npx agentgateway test --agent chatgpt</div>
              <div className="text-ink-500 mt-3 mb-2"># 5. Enable paid tool call</div>
              <div>
                <span className="text-emerald-400">$</span> npx agentgateway pay enable \
              </div>
              <div className="pl-4">--tool generate_report --price 0.05</div>
            </div>

            <div>
              <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">
                {t('dev.kicker')}
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{t('dev.title')}</h2>
              <p className="text-ink-400 mb-6">
                Write zero MCP server code. Point AgentGateway at your existing OpenAPI and deploy a hosted
                JSON-RPC MCP endpoint with SSE streaming, retries, idempotency, scopes, audit logs, and
                billing — multi-tenant from day one.
              </p>
              <div className="space-y-2 mb-6">
                {[
                  'Open-source CLI on GitHub (MIT)',
                  'Terraform provider + Helm chart',
                  'TypeScript / Python / Go SDKs',
                  'Webhooks for audit + billing events',
                  'Versioned manifests + sandbox tenants'
                ].map(b => (
                  <div key={b} className="flex items-center gap-2 text-sm text-ink-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {b}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Link href="/docs/quickstart" className="btn btn-primary text-sm">
                  {t('dev.cta')} <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <Link href="/playground" className="btn btn-ghost text-sm">
                  Open the playground
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING TEASER ================================================== */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 i18n-fade">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">
              {t('price.kicker')}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-3 max-w-3xl mx-auto leading-tight">
              {t('price.title')}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { name: 'Free Scan', price: '$0', desc: 'Public scan + score + badge', fits: 'Anyone' },
              { name: 'Developer / Pro', price: '$49 – $199 / host / mo', desc: 'Monitoring · auto-fix PR · hosted llms.txt · basic MCP', fits: 'SaaS, indie API teams' },
              { name: 'Business', price: '$299 – $999 / host / mo', desc: 'Production MCP · OAuth · audit · workspaces · SSO', fits: 'API & SaaS scaleups' },
              { name: 'Enterprise', price: 'From $50k / yr', desc: 'Portfolio · policy engine · BYO cloud · AgentCert', fits: 'Regulated, large orgs' }
            ].map(p => (
              <div key={p.name} className="card flex flex-col">
                <div className="text-xs uppercase tracking-wider text-ink-500 mb-1">{p.fits}</div>
                <div className="font-bold text-lg mb-1">{p.name}</div>
                <div className="text-brand-400 font-mono text-sm mb-2">{p.price}</div>
                <div className="text-xs text-ink-400 leading-relaxed mb-4">{p.desc}</div>
                <Link href="/pricing" className="text-xs font-mono text-brand-400 mt-auto hover:text-brand-300">
                  Pricing details →
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <p className="text-xs text-ink-500 max-w-2xl mx-auto">
              + usage-based add-ons: tool calls, hosted MCP requests, audit log retention, workflow
              simulations, payment volume. Platform fee on agent-paid calls: 5%–15%, lower for enterprise
              volume. SOC 2 Type II target Q1 2027 — current state in{' '}
              <Link href="/trust" className="underline text-ink-300 hover:text-white">
                Trust Center
              </Link>
              .
            </p>
            <Link href="/pricing" className="btn btn-ghost text-sm mt-4">
              {t('price.cta')} <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SOCIAL / SEGMENTS =============================================== */}
      <section className="py-20 border-y border-white/5 bg-ink-900/30">
        <div className="max-w-6xl mx-auto px-6 i18n-fade">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">
              Who needs this today
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Built for the teams agents will hit first.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { t: 'API companies', d: 'Stripe-style metering, but for tool calls. Charge once, settle in either USD or USDC.' },
              { t: 'B2B SaaS', d: 'Expose safe tools. Don\'t expose your admin panel. Let agents move tickets, not delete them.' },
              { t: 'Marketplaces', d: 'Inventory feeds for shopping & procurement agents. Verified MCP catalog. Conversion attribution.' },
              { t: 'Publishers', d: 'Pay-per-crawl + pay-per-call. Markdown content negotiation. Stop being scraped for free.' },
              { t: 'Enterprise IT', d: 'Govern internal agents like you govern employees. Non-human identity. SIEM. Approvals.' },
              { t: 'Procurement teams', d: 'AgentCert evidence packs. Verify vendors meet your AGS-2026 minimum.' },
              { t: 'Support orgs', d: 'Let support agents create tickets with scoped delegation. Refunds always need approval.' },
              { t: 'Developer tools', d: 'Agents are your fastest-growing user. Don\'t leave them to guess your CLI flags.' }
            ].map((s, i) => (
              <div key={i} className="card">
                <div className="font-semibold mb-1">{s.t}</div>
                <div className="text-xs text-ink-400 leading-relaxed">{s.d}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/use-cases" className="btn btn-ghost text-sm">
              See use cases by segment <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA ======================================================= */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center i18n-fade">
          <Cpu className="w-10 h-10 text-brand-400 mx-auto mb-5" />
          <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{t('final.title')}</h2>
          <p className="text-ink-400 max-w-2xl mx-auto mb-8 leading-relaxed">{t('final.body')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/scan" className="btn btn-primary">
              {t('final.ctaA')} <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              {t('final.ctaB')}
            </Link>
          </div>
          <div className="text-xs text-ink-500 mt-6 max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1.5">
              <Network className="w-3 h-3" /> Public beta. Standard {BRAND.standardVersion}. Aligned with MCP, AGENTS.md, x402, Stripe MPP.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
