import Link from 'next/link';
import { ArrowRight, Search, Wrench, Server, ShieldCheck, DollarSign, Award } from 'lucide-react';
import { PRODUCTS, BRAND } from '@/lib/brand';

const ICONS: Record<string, any> = { Search, Wrench, Server, ShieldCheck, DollarSign, Award, KeyRound: ShieldCheck };

export default function PlatformPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Platform</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-3">Six modules. One platform. End-to-end.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">{BRAND.narrative}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PRODUCTS.map(p => {
          const Icon = ICONS[p.icon] || Server;
          return (
            <Link key={p.id} href={p.href} className="card group block">
              <Icon className="w-8 h-8 text-brand-400 mb-3 group-hover:scale-110 transition"/>
              <h2 className="text-xl font-bold mb-1">{p.name}</h2>
              <div className="text-xs text-brand-400 mb-3">{p.tagline}</div>
              <p className="text-sm text-ink-300 mb-4">{p.desc}</p>
              <div className="text-sm text-brand-400 group-hover:text-brand-300 flex items-center gap-1">Learn more <ArrowRight className="w-3 h-3"/></div>
            </Link>
          );
        })}
      </div>

      <div className="card mt-10">
        <h2 className="text-2xl font-bold mb-3">How the modules fit together</h2>
        <ol className="space-y-3 text-ink-300">
          <li><span className="text-brand-400 font-mono mr-2">1.</span>Use <b>AgentRank Score</b> to find out where you are.</li>
          <li><span className="text-brand-400 font-mono mr-2">2.</span>Run <b>AgentFix</b> to ship the easy 60% of fixes as a single PR.</li>
          <li><span className="text-brand-400 font-mono mr-2">3.</span>Connect <b>Agent Gateway</b> to expose your APIs as MCP tools, an OpenAPI catalog, and AGENTS.md skills.</li>
          <li><span className="text-brand-400 font-mono mr-2">4.</span>Plug in <b>AgentAuth</b> for OAuth, scoped delegation, and audit logs.</li>
          <li><span className="text-brand-400 font-mono mr-2">5.</span>Turn on <b>AgentPay</b> to monetize agent traffic per call.</li>
          <li><span className="text-brand-400 font-mono mr-2">6.</span>Hand <b>AgentCert</b> to procurement, security review, and partners.</li>
        </ol>
      </div>
    </div>
  );
}
