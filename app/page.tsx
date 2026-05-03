import Link from 'next/link';
import { ArrowRight, Bot, ShieldCheck, Zap, TrendingUp, AlertTriangle, CheckCircle2, XCircle, Sparkles, Globe2, LineChart, Lock, DollarSign, Search, Cpu } from 'lucide-react';
import HeroScan from '@/components/HeroScan';
import LiveTicker from '@/components/LiveTicker';
import StatsCounter from '@/components/StatsCounter';
import ComparisonTable from '@/components/ComparisonTable';

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-400" />
            </span>
            Based on Ora's State of Agent Readiness · April 2026 · 8,500 sites scanned
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="gradient-text">99% of the internet</span>
            <br/>
            <span className="text-white">is broken for AI agents.</span>
          </h1>
          <p className="text-lg md:text-xl text-ink-300 max-w-2xl mx-auto mb-8">
            We measure, monitor, and monetize <span className="text-brand-400 font-semibold">Agent Readiness</span> — the new PageRank that decides whether ChatGPT, Claude, and the next 100 million AI agents can actually <em>use</em> your site.
          </p>

          <HeroScan />

          <div className="flex items-center justify-center gap-4 mt-6 text-sm text-ink-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-400"/> Free</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-400"/> 12-second scan</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-brand-400"/> No signup</span>
          </div>

          <LiveTicker />
        </div>
      </section>

      {/* THE CRISIS */}
      <section className="py-20 border-y border-white/5 bg-gradient-to-b from-ink-950 to-ink-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-red-400 uppercase mb-3">
              <AlertTriangle className="w-4 h-4" /> The Agent Readiness Crisis
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The numbers nobody wants you to see</h2>
            <p className="text-ink-400 max-w-2xl mx-auto">Ora ran 8,500 of the world's most-visited websites through three frontier agents. Here's what they found.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatsCounter value={99} suffix="%" label="of sites unusable by agents" color="text-red-400" />
            <StatsCounter value={36} suffix="/100" label="median Agent Readiness score" color="text-orange-400" />
            <StatsCounter value={73} suffix="%" label="scored D or F" color="text-yellow-400" />
            <StatsCounter value={3} suffix="%" label="have real MCP support" color="text-brand-400" />
          </div>

          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="card">
              <Lock className="w-6 h-6 text-red-400 mb-3" />
              <div className="text-3xl font-bold mb-1">30%</div>
              <div className="text-sm text-ink-400">authentication pass rate. Agents can't log in.</div>
            </div>
            <div className="card">
              <Cpu className="w-6 h-6 text-orange-400 mb-3" />
              <div className="text-3xl font-bold mb-1">27%</div>
              <div className="text-sm text-ink-400">MCP integration rate. The "API for agents" is missing.</div>
            </div>
            <div className="card">
              <Bot className="w-6 h-6 text-yellow-400 mb-3" />
              <div className="text-3xl font-bold mb-1">22%</div>
              <div className="text-sm text-ink-400">user-experience score. Agents fail at checkout.</div>
            </div>
          </div>

          <div className="mt-10 p-6 rounded-2xl border border-red-500/20 bg-red-500/5 max-w-4xl mx-auto">
            <p className="text-lg text-ink-200">
              <span className="text-red-400 font-semibold">The brutal truth:</span> agents can <em>read</em> almost any site, but they can't <em>do</em> anything.
              They can't sign in, can't pay, can't call your tools. So they fall back to browser-emulation —
              <span className="text-brand-400 font-mono"> 100× more expensive, 10× slower, breaks on every redesign.</span>
            </p>
          </div>
        </div>
      </section>

      {/* WHY NOW */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Why now</div>
              <h2 className="text-4xl font-bold mb-6">10 years ago, PageRank decided who got found.<br/><span className="gradient-text">Agent Readiness decides who gets used.</span></h2>
              <p className="text-ink-300 mb-4">By the end of 2026, Gartner forecasts that <span className="text-brand-400 font-semibold">B2B procurement will require an Agent Readiness Score ≥ 50</span> just to qualify for shortlisting.</p>
              <p className="text-ink-400 mb-6">34% of vendors claim "MCP support." Only 3% pass independent agent testing. AgentRank is the trust layer that separates the signal from the noise.</p>
              <div className="space-y-3">
                {[
                  { label: 'Agent traffic up', value: '+2,400% YoY' },
                  { label: 'Sites with llms.txt', value: '< 1%' },
                  { label: 'TAM by 2028', value: '$500B' },
                  { label: 'Procurement gating', value: 'Q4 2026' }
                ].map(s => (
                  <div key={s.label} className="flex items-center justify-between py-3 border-b border-white/5">
                    <span className="text-ink-300">{s.label}</span>
                    <span className="font-mono text-brand-400 font-semibold">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="card glow">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-ink-400">LIVE · agentrank.io</span>
                  <span className="text-xs text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/> A+ · 98/100
                  </span>
                </div>
                <div className="space-y-2 font-mono text-xs">
                  {[
                    ['llms.txt', 'OK', 'emerald'],
                    ['MCP /api/mcp', 'OK · 12 tools', 'emerald'],
                    ['Schema.org JSON-LD', 'OK · Organization, Product', 'emerald'],
                    ['Auth (OAuth + Bearer)', 'OK · Agent flow', 'emerald'],
                    ['robots.txt — AI bots', 'Allow · GPTBot, ClaudeBot, PerplexityBot', 'emerald'],
                    ['Streaming (SSE)', 'OK', 'emerald'],
                    ['PayMCP /v1/pay', 'OK · USD,USDC', 'emerald'],
                    ['Semantic HTML', 'OK · 96/100', 'emerald'],
                  ].map(([k, v, c], i) => (
                    <div key={i} className="flex justify-between gap-4 py-1.5 border-b border-white/5">
                      <span className="text-ink-300">{k}</span>
                      <span className={`text-${c}-400`}>✓ {v}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-ink-400">We eat our own dog food</span>
                  <Link href="/scan?url=https://agentrank.io" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">Verify <ArrowRight className="w-3 h-3"/></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-gradient-to-b from-ink-950 to-ink-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">The platform</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">One platform. Three superpowers.</h2>
            <p className="text-ink-400 max-w-2xl mx-auto">Built on a fusion of the best open-source agent infrastructure: Inlay Skills, MCP Plexus, PayMCP, and the Agent Readiness audit framework.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Search className="w-6 h-6"/>}
              title="Measure"
              tag="powered by Inlay Skills"
              desc="Run a 50-signal audit covering llms.txt, MCP, schema, auth, payments, streaming, semantic HTML, robots, and more. Get a 0-100 score, letter grade, and a prioritized fix list."
              link="/scan"
              cta="Run a free scan"
            />
            <FeatureCard
              icon={<LineChart className="w-6 h-6"/>}
              title="Monitor"
              tag="powered by MCP Plexus"
              desc="Continuous monitoring with multi-tenant team dashboards, regression alerts, public/private leaderboards, and a verifiable badge for your homepage and procurement docs."
              link="/dashboard"
              cta="See dashboard"
            />
            <FeatureCard
              icon={<DollarSign className="w-6 h-6"/>}
              title="Monetize"
              tag="powered by PayMCP"
              desc="Turn your MCP server into a revenue engine. Charge per tool call, per token, per outcome — in USD or USDC. Agents authenticate, pay, and get the answer in one round-trip."
              link="/playground"
              cta="Try the playground"
            />
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Why AgentRank wins</div>
            <h2 className="text-4xl font-bold mb-3">The only platform that closes the loop</h2>
            <p className="text-ink-400">Detect → Fix → Charge. Everyone else stops at "you have a problem."</p>
          </div>
          <ComparisonTable />
        </div>
      </section>

      {/* PROOF */}
      <section className="py-20 bg-gradient-to-b from-ink-900/30 to-ink-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Trusted by the agent-native era</div>
            <h2 className="text-3xl md:text-4xl font-bold">Companies that took Agent Readiness seriously won the last 12 months</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { n: 'Stripe', s: 96, d: 'Default MCP + OAuth' },
              { n: 'Cloudflare', s: 94, d: 'Streaming + Workers' },
              { n: 'Vercel', s: 93, d: 'AI SDK + llms.txt' },
              { n: 'Attio', s: 91, d: 'Agent-native CRM' },
              { n: 'AgentMail', s: 90, d: 'Built for agents' },
              { n: 'Linear', s: 88, d: 'MCP + GraphQL' },
              { n: 'Notion', s: 85, d: 'Public MCP server' },
              { n: 'Anthropic', s: 99, d: 'Defines the standard' }
            ].map(c => (
              <div key={c.n} className="card text-center">
                <div className="text-2xl font-bold mb-1">{c.n}</div>
                <div className={`text-3xl font-mono mb-1 ${c.s>=90?'score-A':'score-B'}`}>{c.s}</div>
                <div className="text-xs text-ink-400">{c.d}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/leaderboard" className="btn btn-ghost">See the full leaderboard <ArrowRight className="w-4 h-4 ml-2"/></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Sparkles className="w-12 h-12 mx-auto text-brand-400 mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">In 18 months, every site without an Agent Readiness Score will be invisible.</h2>
          <p className="text-ink-300 mb-8 max-w-2xl mx-auto">Don't wait until your buyers' procurement bot can't find you. Scan now, fix this week, monitor forever.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/scan" className="btn btn-primary">Run a free scan <ArrowRight className="w-4 h-4 ml-2"/></Link>
            <Link href="/pricing" className="btn btn-ghost">View pricing</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureCard({ icon, title, tag, desc, link, cta }: any) {
  return (
    <div className="card group">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/20 to-cyan-500/20 border border-brand-400/20 flex items-center justify-center text-brand-400 mb-4 group-hover:scale-110 transition">{icon}</div>
      <div className="text-xs font-mono text-ink-400 mb-1">{tag}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-ink-300 mb-5 text-sm leading-relaxed">{desc}</p>
      <Link href={link} className="text-brand-400 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">{cta} <ArrowRight className="w-4 h-4"/></Link>
    </div>
  );
}
