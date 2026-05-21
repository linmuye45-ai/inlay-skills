import Link from 'next/link';
import { Wrench, GitPullRequest, FileText, Sparkles, Code2, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function AgentFixPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">AgentFix</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Fix what the scanner found — as a single PR.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">AgentFix reads your repo, generates the missing standards files, and opens a clean pull request you can review, edit, and merge. No magic, no lock-in.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {[
          { i: FileText, t: 'Standards files', d: 'llms.txt, llms-full.txt, AGENTS.md, robots.txt, sitemap.xml — generated from your existing content.' },
          { i: Code2, t: 'Schema & metadata', d: 'JSON-LD blocks, OpenGraph tags, semantic HTML upgrades, OpenAPI 3.x export of your API routes.' },
          { i: Sparkles, t: 'Markdown negotiation', d: 'A small middleware that returns Markdown when an agent asks for it via Accept: text/markdown.' }
        ].map(c => (
          <div key={c.t} className="card">
            <c.i className="w-6 h-6 text-brand-400 mb-3"/>
            <h3 className="font-semibold mb-1">{c.t}</h3>
            <p className="text-sm text-ink-400">{c.d}</p>
          </div>
        ))}
      </div>

      <div className="card mb-10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><GitPullRequest className="w-5 h-5 text-brand-400"/> What a typical PR looks like</h2>
        <pre className="bg-black/40 rounded p-4 text-xs font-mono overflow-auto leading-relaxed"><code>{`agentgateway-bot wants to merge 1 commit into main from agentgateway/fix-2026-05-03

  ✓ Add /llms.txt (12 sections, 2.4 KB)
  ✓ Add /llms-full.txt (long-form ingest, 87 KB)
  ✓ Add /AGENTS.md (declares 4 agent skills)
  ✓ Add /openapi.json (auto-generated from /api routes)
  ✓ Add /.well-known/oauth-authorization-server
  ✓ Add /.well-known/mcp.json (manifest)
  ✓ Inject Organization JSON-LD into <head>
  ✓ Add Markdown content negotiation middleware
  ✓ Update robots.txt — explicitly Allow GPTBot, ClaudeBot,
                       PerplexityBot, Google-Extended

Estimated AGS score change: 64 → 89 (+25)
`}</code></pre>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-10">
        <div className="card">
          <h3 className="font-semibold mb-3">Supported frameworks</h3>
          <div className="grid grid-cols-2 gap-2 text-sm text-ink-300">
            {['Next.js (App + Pages)', 'Astro', 'SvelteKit', 'Nuxt', 'Remix', 'Hugo', 'Jekyll', 'Webflow', 'Shopify', 'WordPress', 'Django', 'Rails'].map(f => (
              <div key={f} className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400"/>{f}</div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">What we will <em>not</em> do</h3>
          <ul className="text-sm text-ink-300 space-y-2">
            <li>• Push directly to main. Always a PR you can review.</li>
            <li>• Edit business logic. Only metadata, headers, and standards files.</li>
            <li>• Lock you in. Every file is plain, portable, and well-known.</li>
            <li>• Inject tracking. AgentFix does not load any client scripts.</li>
          </ul>
        </div>
      </div>

      <div className="card text-center">
        <Wrench className="w-10 h-10 text-brand-400 mx-auto mb-3"/>
        <h2 className="text-2xl font-bold mb-2">Ready to ship the easy 60%?</h2>
        <p className="text-ink-400 mb-5">Connect a GitHub repo. Review the PR. Merge. Re-scan and watch the score move.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/scan" className="btn btn-primary">Start with a scan</Link>
          <Link href="/pricing" className="btn btn-ghost">AgentFix is included in Pro <ArrowRight className="w-4 h-4 ml-2"/></Link>
        </div>
      </div>
    </div>
  );
}
