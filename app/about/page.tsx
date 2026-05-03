import Link from 'next/link';
import { Target, Users, Map, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">About</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">We are building the trust layer for the agentic web.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">A small team obsessed with one question: when 99% of the internet is broken for AI agents, who fixes it?</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-12">
        <div className="card">
          <Target className="w-6 h-6 text-brand-400 mb-3"/>
          <h3 className="text-xl font-bold mb-2">Mission</h3>
          <p className="text-sm text-ink-300">Make every URL on the internet score above 80 on Agent Readiness by 2030. Measured, monitored, and monetised — without lock-in.</p>
        </div>
        <div className="card">
          <Map className="w-6 h-6 text-brand-400 mb-3"/>
          <h3 className="text-xl font-bold mb-2">Roadmap</h3>
          <ul className="text-sm text-ink-300 space-y-1.5">
            <li>Q2 2026 — public scan + leaderboard (live)</li>
            <li>Q3 2026 — hosted MCP, auto-fix PRs, SOC 2</li>
            <li>Q4 2026 — agent commerce SDK, x402 settlement</li>
            <li>2027 — federated AgentRank index across registrars</li>
          </ul>
        </div>
        <div className="card">
          <Users className="w-6 h-6 text-brand-400 mb-3"/>
          <h3 className="text-xl font-bold mb-2">Team</h3>
          <p className="text-sm text-ink-300">12 engineers and researchers across SF, Toronto, and Tallinn. Backgrounds: Cloudflare Workers, Stripe Connect, Hugging Face Hub, GitHub Code Search, Anthropic Claude Code.</p>
        </div>
        <div className="card">
          <Award className="w-6 h-6 text-brand-400 mb-3"/>
          <h3 className="text-xl font-bold mb-2">Backers</h3>
          <p className="text-sm text-ink-300">Seed by tier-1 generalist + a strategic group of agent-native founders (Attio, Linear, Replit, AgentMail). Series A targeted Q1 2027.</p>
        </div>
      </div>

      <div className="card text-center">
        <h2 className="text-2xl font-bold mb-3">Want to build the agentic web with us?</h2>
        <p className="text-ink-400 mb-5">We hire founding-level engineers in protocol design, distributed systems, and applied ML.</p>
        <Link href="/careers" className="btn btn-primary">Open roles →</Link>
      </div>
    </div>
  );
}
