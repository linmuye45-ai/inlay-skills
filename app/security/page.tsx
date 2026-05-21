import Link from 'next/link';
import { ShieldCheck, KeyRound, Eye, Layers, Lock, FileText, AlertTriangle, GitBranch, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SecurityPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">AgentAuth · Security</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Control how AI agents access your business, data, and tools.</h1>
        <p className="text-ink-400 max-w-3xl mx-auto">Agents are non-human identities. They can autonomously access data and execute workflows. Enterprises need scoped delegation, real-time monitoring, and a full audit trail. AgentAuth provides all three.</p>
      </div>

      {/* The big picture */}
      <div className="card mb-8 bg-brand-500/5 border-brand-400/20">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <AlertTriangle className="w-8 h-8 text-amber-400 shrink-0"/>
          <div>
            <h2 className="text-xl font-bold mb-2">Why this matters</h2>
            <p className="text-ink-300 text-sm leading-relaxed">OpenAI&apos;s own MCP guidance warns that MCP servers can request sensitive data — so approvals, logs, and data review are required. McKinsey&apos;s 2025 research argues agentic AI changes the enterprise control surface and demands non-human identity, real-time monitoring, and auditability. AgentAuth is the layer that makes those controls real.</p>
          </div>
        </div>
      </div>

      {/* Pillars */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {[
          { i: KeyRound, t: 'OAuth 2.1 + DCR', d: 'PKCE for public clients. Dynamic Client Registration so agents self-provision in 200ms — no support email required.' },
          { i: Layers, t: 'Tool-level permissions', d: 'Each MCP tool can require its own scope. read_orders, write_cart, send_email — never one giant token.' },
          { i: Users, t: 'Scoped delegation', d: 'Users grant specific actions to specific agents. Revocable in one click. Logged forever.' },
          { i: Eye, t: 'Approval workflows', d: 'Mark any tool as human-in-the-loop. Slack, email, or webhook approval before the agent can execute.' },
          { i: FileText, t: 'Audit logs', d: 'Every tool call: who, when, what, on whose behalf, with what scope, with what result. Signed and exportable.' },
          { i: Lock, t: 'Tenant isolation', d: 'Per-workspace keys, per-tenant subdomains, per-tenant rate limits. No noisy-neighbor.' },
          { i: ShieldCheck, t: 'Rate limits & throttles', d: 'Agents misbehave. Stable X-RateLimit-* and Retry-After headers let well-behaved agents back off correctly.' },
          { i: GitBranch, t: 'Data retention controls', d: 'Per-tenant retention policy from 1 day to 13 months. Right-to-delete on request.' },
          { i: AlertTriangle, t: 'Anomaly detection', d: 'Detect tool-call spikes, scope escalation attempts, and unusual data egress. Alert on Slack, email, or PagerDuty.' }
        ].map(p => (
          <div key={p.t} className="card">
            <p.i className="w-5 h-5 text-brand-400 mb-2"/>
            <h3 className="font-semibold mb-1">{p.t}</h3>
            <p className="text-sm text-ink-400">{p.d}</p>
          </div>
        ))}
      </div>

      {/* Sample audit log */}
      <div className="card mb-10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-brand-400"/> Sample audit log entry</h2>
        <pre className="bg-black/40 rounded p-4 text-xs font-mono overflow-auto leading-relaxed text-ink-200"><code>{`{
  "ts": "2026-05-03T18:42:11.204Z",
  "tenant": "acme-inc",
  "agent_id": "claude-code/1.4.2",
  "user_id": "u_5f3a...e1",
  "tool": "create_invoice",
  "scope": "write_billing",
  "input_hash": "sha256:9f2b...",
  "result": "ok",
  "approval": { "required": true, "approved_by": "u_5f3a...e1", "via": "slack" },
  "duration_ms": 412,
  "ip_country": "US",
  "rate_limit_remaining": 198,
  "signature": "ed25519:5b4f...c2"
}`}</code></pre>
      </div>

      {/* Compliance */}
      <div className="grid md:grid-cols-2 gap-4 mb-10">
        <div className="card">
          <h3 className="font-semibold mb-3">Compliance roadmap</h3>
          <ul className="text-sm text-ink-300 space-y-2">
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>SOC 2 Type II — target Q1 2027</span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>ISO 27001 — in progress</span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>GDPR Data Processing Addendum on request</span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>HIPAA BAA available on Business+</span></li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/><span>FedRAMP Moderate — planned 2027</span></li>
          </ul>
          <p className="text-xs text-ink-500 mt-3">We publish progress in the public <Link href="/changelog" className="text-brand-400">changelog</Link>.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Responsible scanning</h3>
          <ul className="text-sm text-ink-300 space-y-2">
            <li>• Public scans only fetch unauthenticated, robots-allowed paths.</li>
            <li>• Identify as <code className="font-mono text-brand-400">AgentGateway-Scanner/1.0</code>.</li>
            <li>• Honor <code className="font-mono">Crawl-Delay</code> and <code className="font-mono">Retry-After</code>.</li>
            <li>• Authenticated scans run inside your tenant — tokens never logged.</li>
            <li>• Owner verification via DNS TXT or <code className="font-mono">/.well-known/agentgateway-verify</code>.</li>
          </ul>
        </div>
      </div>

      <div className="card text-center">
        <ShieldCheck className="w-10 h-10 text-brand-400 mx-auto mb-3"/>
        <h2 className="text-2xl font-bold mb-2">Bring AgentAuth to your security review.</h2>
        <p className="text-ink-400 mb-5">We respond to vendor security questionnaires, support DPAs, and ship audit-log exports in CSV / Splunk / Datadog formats.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/enterprise" className="btn btn-primary">Talk to security <ArrowRight className="w-4 h-4 ml-2"/></Link>
          <Link href="/docs/security" className="btn btn-ghost">Security overview</Link>
        </div>
      </div>
    </div>
  );
}
