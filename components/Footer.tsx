import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <div className="flex items-center gap-2 font-bold text-lg mb-3">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-cyan-500" />
            AgentRank
          </div>
          <p className="text-sm text-ink-400 max-w-sm">
            The PageRank for the AI agent era. We measure, monitor, and monetize Agent Readiness for the next $500B internet shift.
          </p>
          <div className="flex gap-3 mt-4">
            <a href="https://github.com" className="p-2 rounded-lg hover:bg-white/5"><Github className="w-4 h-4" /></a>
            <a href="https://twitter.com" className="p-2 rounded-lg hover:bg-white/5"><Twitter className="w-4 h-4" /></a>
            <a href="https://linkedin.com" className="p-2 rounded-lg hover:bg-white/5"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-ink-400">
            <li><Link href="/scan" className="hover:text-white">Free Scan</Link></li>
            <li><Link href="/leaderboard" className="hover:text-white">Leaderboard</Link></li>
            <li><Link href="/playground" className="hover:text-white">MCP Playground</Link></li>
            <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">For Agents</h4>
          <ul className="space-y-2 text-sm text-ink-400">
            <li><Link href="/api/mcp" className="hover:text-white">MCP Endpoint</Link></li>
            <li><Link href="/llms.txt" className="hover:text-white">llms.txt</Link></li>
            <li><Link href="/docs/agent-api" className="hover:text-white">Agent API</Link></li>
            <li><Link href="/docs/paymcp" className="hover:text-white">Pay‑per‑Call</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-ink-400">
            <li><Link href="/blog" className="hover:text-white">Insights</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-ink-500">
          <div>© 2026 AgentRank Inc. — Built for the agentic web.</div>
          <div className="flex gap-4">
            <span>Agent Readiness Score: <span className="text-brand-400 font-mono">A+ · 98/100</span></span>
            <span className="text-ink-600">·</span>
            <span>MCP: <span className="text-emerald-400">Live</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
