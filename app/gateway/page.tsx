import Link from 'next/link';
import { Server, Zap, Network, FileJson, BookOpen, Code2, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function GatewayPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Agent Gateway</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-4">A hosted MCP server for your APIs.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">Map your existing REST API to MCP tools, an OpenAPI catalog, and an AGENTS.md skill registry. Multi-tenant from day one. OAuth, audit, and rate limits included.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="card">
          <Server className="w-7 h-7 text-brand-400 mb-3"/>
          <h2 className="text-xl font-bold mb-3">What you get</h2>
          <ul className="text-sm text-ink-300 space-y-2">
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>JSON-RPC 2.0 MCP endpoint at <code className="font-mono text-brand-400">mcp.agentgateway.io/t/&lt;your-org&gt;</code></span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>Public MCP Server Card with capability metadata</span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>Auto-generated OpenAPI 3.x catalog</span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>AGENTS.md skill registry (Linux Foundation aligned)</span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>Streaming over SSE for long-running tool calls</span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>Per-tool rate limits, retries, and idempotency</span></li>
          </ul>
        </div>
        <div className="card">
          <Network className="w-7 h-7 text-brand-400 mb-3"/>
          <h2 className="text-xl font-bold mb-3">How mapping works</h2>
          <p className="text-sm text-ink-400 mb-3">Point Agent Gateway at your existing REST API and OpenAPI spec. We generate the MCP tool definitions automatically, with input schemas, descriptions, and example calls.</p>
          <div className="text-xs font-mono bg-black/40 rounded p-3 text-ink-300 leading-relaxed">
            POST /v1/orders &nbsp;&nbsp;→ &nbsp;tool: create_order<br/>
            GET&nbsp;&nbsp;/v1/orders &nbsp;&nbsp;→ &nbsp;tool: list_orders<br/>
            GET&nbsp;&nbsp;/v1/products → &nbsp;tool: search_products<br/>
            GET&nbsp;&nbsp;/v1/users/me → &nbsp;tool: whoami
          </div>
          <p className="text-xs text-ink-500 mt-3">Override any tool by editing <code className="font-mono">agentgateway.config.ts</code>.</p>
        </div>
      </div>

      <div className="card mb-10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Code2 className="w-5 h-5 text-brand-400"/> Live MCP example</h2>
        <p className="text-sm text-ink-400 mb-3">Curl our own production endpoint to see what your tenant will look like:</p>
        <pre className="bg-black/40 rounded p-4 text-xs font-mono overflow-auto leading-relaxed"><code>{`curl https://agentgateway.io/api/mcp

# JSON-RPC tool call
curl -X POST https://agentgateway.io/api/mcp \\
  -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`}</code></pre>
        <div className="mt-4">
          <Link href="/playground" className="btn btn-primary text-sm">Open the live playground <ArrowRight className="w-4 h-4 ml-2"/></Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {[
          { i: FileJson, t: 'Standards-aligned', d: 'MCP 2024-11-05, OpenAPI 3.1, OAuth 2.1, AGENTS.md.' },
          { i: BookOpen, t: 'Self-documenting', d: 'Every tool publishes a description, input schema, and example.' },
          { i: Zap, t: 'Fast deploys', d: 'Push a config change, your manifest updates within seconds.' }
        ].map(c => (
          <div key={c.t} className="card">
            <c.i className="w-5 h-5 text-brand-400 mb-2"/>
            <h3 className="font-semibold mb-1">{c.t}</h3>
            <p className="text-sm text-ink-400">{c.d}</p>
          </div>
        ))}
      </div>

      <div className="card text-center">
        <h2 className="text-2xl font-bold mb-2">Multi-tenant, isolated, audited.</h2>
        <p className="text-ink-400 mb-5">Each tenant gets isolated keys, scoped tokens, and a dedicated subdomain. Built on the multi-tenant patterns proven by mcp_plexus and similar open-source frameworks.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/security" className="btn btn-ghost">Security architecture</Link>
          <Link href="/pricing" className="btn btn-primary">See pricing <ArrowRight className="w-4 h-4 ml-2"/></Link>
        </div>
      </div>
    </div>
  );
}
