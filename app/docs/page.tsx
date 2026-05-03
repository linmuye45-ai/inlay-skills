import Link from 'next/link';
import { BookOpen, Wrench, Bot, Zap, Shield, DollarSign, Server } from 'lucide-react';

const SECTIONS = [
  {
    icon: BookOpen,
    title: 'Getting Started',
    pages: [
      { href: '/docs/quickstart', label: 'Quickstart — scan in 60 seconds' },
      { href: '/docs/methodology', label: 'Methodology & scoring weights' },
      { href: '/docs/grade-scale', label: 'Grade scale (A+ → F)' }
    ]
  },
  {
    icon: Wrench,
    title: 'Fix guides',
    pages: [
      { href: '/docs/llms-txt', label: 'Authoring llms.txt' },
      { href: '/docs/mcp', label: 'Building an MCP server' },
      { href: '/docs/structured-data', label: 'JSON-LD that agents love' },
      { href: '/docs/robots', label: 'Allowing AI crawlers safely' },
      { href: '/docs/auth', label: 'OAuth 2.1 + PKCE for agents' }
    ]
  },
  {
    icon: DollarSign,
    title: 'PayMCP',
    pages: [
      { href: '/docs/paymcp', label: 'Pay-per-call overview' },
      { href: '/docs/x402', label: 'x402 / USDC settlement' },
      { href: '/docs/stripe-agent', label: 'Stripe Agent SDK integration' }
    ]
  },
  {
    icon: Server,
    title: 'API',
    pages: [
      { href: '/docs/api/scan', label: 'GET /api/scan' },
      { href: '/docs/api/mcp', label: 'POST /api/mcp (JSON-RPC)' },
      { href: '/docs/api/badge', label: 'GET /api/badge' },
      { href: '/docs/api/leaderboard', label: 'GET /api/leaderboard' }
    ]
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    pages: [
      { href: '/docs/security', label: 'Security overview' },
      { href: '/docs/soc2', label: 'SOC 2 Type II report' },
      { href: '/docs/dpa', label: 'Data Processing Addendum' }
    ]
  },
  {
    icon: Bot,
    title: 'For agent builders',
    pages: [
      { href: '/docs/agent-api', label: 'Agent API reference' },
      { href: '/docs/oauth', label: 'OAuth dynamic client registration' },
      { href: '/docs/streaming', label: 'SSE + streaming patterns' }
    ]
  }
];

export default function DocsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Docs</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Build for the agentic web.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">Everything you need to score, fix, and monetize Agent Readiness — including a complete reference for our MCP server.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SECTIONS.map(s => (
          <div key={s.title} className="card">
            <s.icon className="w-6 h-6 text-brand-400 mb-3"/>
            <h3 className="text-lg font-bold mb-3">{s.title}</h3>
            <ul className="space-y-1.5">
              {s.pages.map(p => (
                <li key={p.href}>
                  <Link href={p.href} className="text-sm text-ink-300 hover:text-brand-400 transition">→ {p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 card">
        <h2 className="text-2xl font-bold mb-3 flex items-center gap-2"><Zap className="w-5 h-5 text-brand-400"/> Live MCP manifest</h2>
        <p className="text-sm text-ink-400 mb-3">Curl our own production endpoint to verify everything works end-to-end:</p>
        <pre className="bg-black/40 rounded p-3 text-xs font-mono overflow-auto"><code>{`# Discover capabilities
curl https://agentrank.io/api/mcp

# Call a tool over JSON-RPC
curl -X POST https://agentrank.io/api/mcp \\
  -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"scan_url","arguments":{"url":"https://stripe.com"}}}'`}</code></pre>
      </div>
    </div>
  );
}
