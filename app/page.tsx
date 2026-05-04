import Link from 'next/link';
import { ArrowRight, Search, Wrench, Server, ShieldCheck, DollarSign, Award, KeyRound, Database, Bot, Globe2, Code2, FileCheck, Lock, Activity, Layers, BookOpen, AlertTriangle } from 'lucide-react';
import HeroScan from '@/components/HeroScan';
import { BRAND, PRODUCTS, STEPS } from '@/lib/brand';

const ICONS: Record<string, any> = { Search, Wrench, Server, ShieldCheck, DollarSign, Award, KeyRound };

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-400" />
            </span>
            Public beta · standard <span className="font-mono text-brand-400">{BRAND.standardVersion}</span> · aligned with MCP, AGENTS.md, x402
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5 max-w-4xl mx-auto">
            <span className="text-white">Make your website </span>
            <span className="gradient-text">usable by AI agents.</span>
          </h1>
          <p className="text-base md:text-lg text-ink-300 max-w-2xl mx-auto mb-8">
            {BRAND.heroSub}
          </p>

          <HeroScan />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
            <Link href="/scan" className="btn btn-primary">Scan my site <ArrowRight className="w-4 h-4 ml-2"/></Link>
            <Link href="/gateway" className="btn btn-ghost">Deploy Agent Gateway</Link>
            <Link href="/enterprise" className="btn btn-ghost">View enterprise demo</Link>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto text-xs text-ink-400">
            {[
              ['MCP', 'Anthropic + OpenAI'],
              ['x402', 'Coinbase + Cloudflare'],
              ['MPP', 'Stripe Machine Payments'],
              ['AGENTS.md', 'Linux Foundation']
            ].map(([k, v]) => (
              <div key={k} className="glass rounded-lg px-3 py-2 text-center">
                <div className="font-mono text-brand-400">{k}</div>
                <div className="text-ink-500 text-[10px] mt-0.5">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN */}
      <section className="py-20 border-y border-white/5 bg-gradient-to-b from-ink-950 to-ink-900/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase mb-3">
              <AlertTriangle className="w-4 h-4" /> The actionable web doesn&apos;t exist yet
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl mx-auto">AI can read your website.<br/><span className="gradient-text">But can it log in, call tools, complete workflows, and pay?</span></h2>
            <p className="text-ink-400 max-w-2xl mx-auto">
              Cloudflare scanned the top 200,000 sites. Ora ran 8,500 sites through frontier agents. The conclusions agree: standards adoption is real, but it is far below 5%.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { v: '78%', l: 'have robots.txt', src: 'Cloudflare 2026' },
              { v: '4%', l: 'declare AI content preferences', src: 'Cloudflare 2026' },
              { v: '3.9%', l: 'support Markdown content negotiation', src: 'Cloudflare 2026' },
              { v: '<15', l: 'sites with MCP Server Cards or API Catalog', src: 'Cloudflare 2026' }
            ].map(s => (
              <div key={s.l} className="card text-center">
                <div className="text-3xl md:text-4xl font-bold font-mono text-brand-400 mb-1">{s.v}</div>
                <div className="text-xs text-ink-300 leading-snug">{s.l}</div>
                <div className="text-[10px] text-ink-500 mt-2 font-mono">{s.src}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-3">
            <div className="card">
              <Bot className="w-5 h-5 text-brand-400 mb-2"/>
              <div className="text-sm text-ink-300"><span className="font-semibold text-white">88%</span> of organizations use AI in at least one business function. <span className="font-semibold text-white">23%</span> are scaling agentic systems.</div>
              <div className="text-[10px] text-ink-500 mt-2 font-mono">McKinsey Global Survey, 2025</div>
            </div>
            <div className="card">
              <Lock className="w-5 h-5 text-brand-400 mb-2"/>
              <div className="text-sm text-ink-300">Agents can autonomously access data and workflows — enterprises now need non-human identity, real-time monitoring, and full audit trails.</div>
              <div className="text-[10px] text-ink-500 mt-2 font-mono">McKinsey, on agentic security</div>
            </div>
            <div className="card">
              <Layers className="w-5 h-5 text-brand-400 mb-2"/>
              <div className="text-sm text-ink-300">Linux Foundation launched the Agentic AI Foundation in Dec 2025. AWS, Google, Microsoft, OpenAI, and Cloudflare are members. The standards are landing.</div>
              <div className="text-[10px] text-ink-500 mt-2 font-mono">Linux Foundation, 2025</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 STEPS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">The platform · 5 steps</div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Scan → Fix → Expose → Secure → Monetize</h2>
            <p className="text-ink-400 max-w-2xl mx-auto">One platform that closes the loop from detection to revenue. Every step ships as a standalone product, with clean handoffs between them.</p>
          </div>

          <div className="grid md:grid-cols-5 gap-3">
            {STEPS.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <div key={s.n} className="card relative">
                  <div className="absolute top-3 right-3 text-xs font-mono text-ink-600">0{s.n}</div>
                  <Icon className="w-6 h-6 text-brand-400 mb-3"/>
                  <h3 className="text-lg font-semibold mb-1">{s.name}</h3>
                  <p className="text-xs text-ink-400">{s.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mt-8">
            {PRODUCTS.map(p => {
              const Icon = ICONS[p.icon] || Server;
              return (
                <Link key={p.id} href={p.href} className="card group block">
                  <Icon className="w-6 h-6 text-brand-400 mb-3 group-hover:scale-110 transition"/>
                  <h3 className="text-lg font-bold mb-1">{p.name}</h3>
                  <div className="text-xs text-brand-400 mb-2">{p.tagline}</div>
                  <p className="text-sm text-ink-300 mb-3">{p.desc}</p>
                  <div className="text-xs text-brand-400 group-hover:text-brand-300 flex items-center gap-1">Learn more <ArrowRight className="w-3 h-3"/></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCORING DIMENSIONS */}
      <section className="py-20 bg-gradient-to-b from-ink-950 to-ink-900/30 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Scoring · {BRAND.standardVersion}</div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Six dimensions of agent readiness</h2>
            <p className="text-ink-400 max-w-2xl mx-auto">The AGS standard combines Cloudflare&apos;s discoverability checks, Anthropic&apos;s MCP capability surface, Stripe&apos;s payment hooks, and OpenID-style auth metadata into a single auditable score.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {[
              { id: 'discoverability', label: 'Discoverability', w: 15, desc: 'llms.txt, robots, sitemap, MCP discovery, rel=alternate.', icon: Globe2 },
              { id: 'content', label: 'Content Readability', w: 15, desc: 'Markdown negotiation, JSON-LD, OpenGraph, semantic HTML.', icon: BookOpen },
              { id: 'capabilities', label: 'Agent Capabilities', w: 20, desc: 'MCP manifest, tool list, OpenAPI catalog, AGENTS.md, streaming.', icon: Code2 },
              { id: 'auth', label: 'Authentication & Delegation', w: 20, desc: 'OAuth 2.1 metadata, PKCE, dynamic client registration, scopes.', icon: KeyRound },
              { id: 'safety', label: 'Safety & Auditability', w: 15, desc: 'TLS, HSTS, CSP, rate limits, CORS, AI-bot policy.', icon: ShieldCheck },
              { id: 'payments', label: 'Payments & Monetization', w: 15, desc: 'x402, Stripe MPP, idempotency, usage billing.', icon: DollarSign }
            ].map(d => (
              <div key={d.id} className="card flex gap-4">
                <d.icon className="w-6 h-6 text-brand-400 shrink-0"/>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold">{d.label}</h3>
                    <span className="text-xs font-mono text-ink-400">{d.w}%</span>
                  </div>
                  <p className="text-sm text-ink-400">{d.desc}</p>
                  <div className="mt-3 h-1 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-brand-400" style={{ width: `${d.w * 5}%` }}/>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/docs/methodology" className="text-sm text-brand-400 hover:text-brand-300">Read full methodology →</Link>
          </div>
        </div>
      </section>

      {/* ENTERPRISE USE-CASES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">For your business</div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What enterprise buyers are using us for</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { i: Database, t: 'Let agents search your catalog', d: 'Expose your product or content catalog as an MCP tool, with stable IDs and structured fields.' },
              { i: FileCheck, t: 'Let agents create support tickets', d: 'Scoped delegation: an agent opens a ticket on a user\'s behalf, audited and revocable.' },
              { i: Lock, t: 'Let agents query private data with OAuth', d: 'OAuth 2.1 + PKCE + DCR, with tool-level permissions and human-in-the-loop approval.' },
              { i: DollarSign, t: 'Let agents pay per API call', d: 'x402 or Stripe MPP, with idempotency, refunds, and usage billing baked in.' },
              { i: Award, t: 'Let procurement agents verify readiness', d: 'A signed AgentCert PDF that maps to the AGS standard, ready for vendor security reviews.' },
              { i: Activity, t: 'Monitor agent traffic in production', d: 'Audit logs, anomaly alerts, rate limits, and per-tenant isolation across every endpoint.' }
            ].map(c => (
              <div key={c.t} className="card">
                <c.i className="w-5 h-5 text-brand-400 mb-3"/>
                <h3 className="font-semibold mb-1">{c.t}</h3>
                <p className="text-sm text-ink-400">{c.d}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/enterprise" className="btn btn-ghost">Talk to enterprise <ArrowRight className="w-4 h-4 ml-2"/></Link>
          </div>
        </div>
      </section>

      {/* DEVELOPER */}
      <section className="py-20 bg-gradient-to-b from-ink-900/30 to-ink-950 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">For developers</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">A CLI, an SDK, and a real MCP endpoint.</h2>
              <p className="text-ink-300 mb-5">Wire AgentGateway into your repo in three commands. The CLI scaffolds llms.txt, an OpenAPI catalog, an MCP server, and an OAuth metadata document — wired straight to your existing routes.</p>
              <div className="flex gap-2">
                <Link href="/docs/quickstart" className="btn btn-primary text-sm">Quickstart</Link>
                <Link href="/playground" className="btn btn-ghost text-sm">Try the live MCP playground</Link>
              </div>
            </div>
            <div>
              <div className="card p-0 overflow-hidden">
                <div className="px-4 py-2 border-b border-white/5 text-xs font-mono text-ink-400 flex items-center justify-between">
                  <span>terminal · zsh</span>
                  <span className="flex gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500/60"/><span className="w-2 h-2 rounded-full bg-yellow-500/60"/><span className="w-2 h-2 rounded-full bg-emerald-500/60"/></span>
                </div>
                <pre className="p-4 text-xs font-mono text-ink-200 overflow-auto leading-relaxed"><code>{`$ npx agentgateway init
✓ Detected Next.js 14 (app router)
✓ Wrote /llms.txt, /llms-full.txt, /robots.txt
✓ Wrote /.well-known/mcp.json
✓ Wrote /.well-known/oauth-authorization-server
✓ Wrote /openapi.json (from your /api routes)

$ npx agentgateway scan
🔎 Scanning https://your-site.com against AGS-2026.05
Discoverability   ████████████████░░░░  82
Content           ███████████████░░░░░  76
Capabilities      ██████████░░░░░░░░░░  52
Auth              ████████████████████  100
Safety            ██████████████░░░░░░  72
Payments          ░░░░░░░░░░░░░░░░░░░░  0
─────────────────────────────────────
Score 64 · Grade C  →  +18 points available

$ npx agentgateway deploy-mcp
✓ Hosted MCP at mcp.agentgateway.io/t/your-org
✓ 6 tools registered, OAuth 2.1 + DCR enabled
✓ x402 payment surface armed (USD + USDC)
`}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Trust</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Built like infrastructure should be.</h2>
            <p className="text-ink-400 max-w-2xl mx-auto">Multi-tenant from day one, signed reports, public methodology, and a changelog that does not sweep breaking changes under the rug.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { t: 'OAuth 2.1 + PKCE', d: 'Public-client flow with DCR' },
              { t: 'Tenant isolation', d: 'Per-workspace keys & subdomains' },
              { t: 'Audit logs', d: 'Every tool call, signed and exportable' },
              { t: 'SOC 2 roadmap', d: 'Type II target Q1 2027' },
              { t: 'Public methodology', d: `Standard ${BRAND.standardVersion}` },
              { t: 'Versioned scans', d: 'Reproducible across releases' },
              { t: 'Rate-limit headers', d: 'Stable signaling for agent retries' },
              { t: 'Public changelog', d: 'No silent breaking changes' }
            ].map(x => (
              <div key={x.t} className="card text-center">
                <div className="font-semibold text-sm mb-1">{x.t}</div>
                <div className="text-xs text-ink-400">{x.d}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/security" className="btn btn-ghost text-sm">Security overview <ArrowRight className="w-4 h-4 ml-2"/></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{BRAND.narrative}</h2>
          <p className="text-ink-300 mb-8 max-w-2xl mx-auto">Start with a free scan. Upgrade when you are ready to fix, expose, secure, or monetize.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/scan" className="btn btn-primary">Scan my site <ArrowRight className="w-4 h-4 ml-2"/></Link>
            <Link href="/pricing" className="btn btn-ghost">View pricing</Link>
            <Link href="/enterprise" className="btn btn-ghost">Enterprise demo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
