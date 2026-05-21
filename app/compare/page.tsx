import Link from 'next/link';
import { ArrowRight, CheckCircle2, MinusCircle, XCircle, Layers, Network, ShieldCheck, GitMerge } from 'lucide-react';

export const metadata = { title: 'Compare · AgentGateway' };

// Comparison rows are framed as "use them with us, not always instead of them".
// Tone: factual, generous to alternatives, clear about where AgentGateway is the
// right primitive vs. where it complements an adjacent tool.

type Cell = { state: 'yes' | 'partial' | 'no'; note?: string };
type Row = { capability: string; us: Cell; them: Cell };
type Comparison = {
  id: string;
  alt: string;
  positioning: string;
  relationship: 'replaces' | 'extends' | 'complements';
  recommendation: string;
  rows: Row[];
};

const COMPARISONS: Comparison[] = [
  {
    id: 'diy-mcp',
    alt: 'DIY MCP server (your own code)',
    positioning: 'You can write an MCP server in a weekend. Should you run one in production for years?',
    relationship: 'replaces',
    recommendation:
      'Use AgentGateway. The MCP spec is moving fast (auth, streaming, scopes, server cards). Owning that maintenance burden distracts from your product.',
    rows: [
      { capability: 'Hosted MCP endpoint', us: { state: 'yes' }, them: { state: 'no', note: 'You operate it' } },
      { capability: 'OpenAPI → MCP generation', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Multi-tenant isolation', us: { state: 'yes' }, them: { state: 'partial', note: 'You build it' } },
      { capability: 'OAuth 2.1 + DCR', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Signed audit logs', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'x402 / Stripe MPP', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Spec upgrades absorbed for you', us: { state: 'yes' }, them: { state: 'no' } }
    ]
  },
  {
    id: 'composio',
    alt: 'Composio / integration platforms',
    positioning: 'Pre-built tool integrations let an agent call Slack, GitHub, Jira on behalf of a user.',
    relationship: 'complements',
    recommendation:
      'Use them as the agent-side connector. Use AgentGateway when YOU are the SaaS or API and need to expose your own product to all agents safely.',
    rows: [
      { capability: 'Connectors to 3rd-party SaaS for agents', us: { state: 'partial', note: 'Roadmap, not core' }, them: { state: 'yes' } },
      { capability: 'Hosting MCP for your own product', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'OAuth 2.1 + DCR for inbound agent traffic', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Per-tool scopes + approval policy', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Per-call billing for your tools', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'AgentRank scoring & monitoring', us: { state: 'yes' }, them: { state: 'no' } }
    ]
  },
  {
    id: 'api-gateway',
    alt: 'API gateways (Kong, Apigee, AWS API Gateway)',
    positioning: 'Battle-tested for human and machine REST traffic. Not designed for agent semantics.',
    relationship: 'extends',
    recommendation:
      'Keep your API gateway. Put AgentGateway in front of, or alongside, it. We translate REST to MCP, add agent-aware scopes, signed audit, and x402.',
    rows: [
      { capability: 'Rate limit on REST', us: { state: 'yes' }, them: { state: 'yes' } },
      { capability: 'JSON-RPC / MCP semantics', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Tool-level scopes for agents', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'OAuth 2.1 + DCR for agents', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Approval workflows', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'AgentPay / x402 / MPP', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Public scan + AgentRank Index', us: { state: 'yes' }, them: { state: 'no' } }
    ]
  },
  {
    id: 'cloudflare',
    alt: 'Cloudflare AI crawl control & x402',
    positioning: 'Edge-level controls and x402 demos for AI traffic. Excellent edge primitives.',
    relationship: 'complements',
    recommendation:
      'Run Cloudflare at the edge. Run AgentGateway as the application-layer control plane: tool catalogs, scopes, approvals, audit, and Stripe MPP fallback alongside x402.',
    rows: [
      { capability: 'Edge bot management', us: { state: 'no' }, them: { state: 'yes' } },
      { capability: 'x402 challenge + USDC', us: { state: 'yes' }, them: { state: 'yes' } },
      { capability: 'Stripe MPP fallback', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'OpenAPI → MCP mapping', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'OAuth 2.1 + DCR for agents', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Signed audit + SIEM export', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'AgentRank scoring & benchmarks', us: { state: 'yes' }, them: { state: 'no' } }
    ]
  },
  {
    id: 'stripe',
    alt: 'Stripe (Agent SDK / MPP / direct integration)',
    positioning: 'The payments rail. Stripe will be how most agent payments settle in USD.',
    relationship: 'extends',
    recommendation:
      'Use Stripe for settlement. Use AgentGateway for metering, scoping, idempotency, receipts, refunds, and per-tool pricing on top of Stripe + x402.',
    rows: [
      { capability: 'USD settlement', us: { state: 'partial', note: 'via Stripe' }, them: { state: 'yes' } },
      { capability: 'USDC / x402 settlement', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Per-tool price tagging', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Subscription-gated tools', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Spending caps + policy guardrails', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Audit log integration', us: { state: 'yes' }, them: { state: 'partial' } }
    ]
  },
  {
    id: 'auth',
    alt: 'Auth0 / WorkOS / Clerk',
    positioning: 'Best-in-class human identity providers, increasingly extending to non-human / agent identity.',
    relationship: 'complements',
    recommendation:
      'Continue to use them for human SSO. AgentGateway adds an agent-aware layer: DCR, tool-level scopes, approval policies, signed audit, and integration into MCP semantics.',
    rows: [
      { capability: 'Human SSO (SAML / OIDC)', us: { state: 'partial', note: 'via federation' }, them: { state: 'yes' } },
      { capability: 'Dynamic Client Registration', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'MCP-native tool scopes', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Approval workflow engine', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Signed audit log for agents', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Agent allowlists / denylists', us: { state: 'yes' }, them: { state: 'no' } }
    ]
  },
  {
    id: 'workato',
    alt: 'Workato / Zapier / n8n',
    positioning: 'iPaaS platforms for human-triggered automations and integrations.',
    relationship: 'complements',
    recommendation:
      'Keep using them for cross-app automations. AgentGateway is for exposing your own product to agents — different problem, different shape.',
    rows: [
      { capability: 'Visual workflow builder', us: { state: 'no' }, them: { state: 'yes' } },
      { capability: 'Hosted MCP server for your product', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'OAuth 2.1 + DCR for inbound agents', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Per-tool scopes + approvals', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Per-call billing for agent traffic', us: { state: 'yes' }, them: { state: 'no' } }
    ]
  },
  {
    id: 'observability',
    alt: 'Datadog / Splunk / Elastic for agent observability',
    positioning: 'Mature observability stacks. Where your security team already lives.',
    relationship: 'extends',
    recommendation:
      'Send the AgentGateway audit + telemetry stream to your existing SIEM. We build the agent-specific signal; they build the consolidated view.',
    rows: [
      { capability: 'SIEM destination', us: { state: 'no' }, them: { state: 'yes' } },
      { capability: 'Native agent-call telemetry', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Signed audit log producer', us: { state: 'yes' }, them: { state: 'no' } },
      { capability: 'Anomaly detection on agents', us: { state: 'yes' }, them: { state: 'partial' } },
      { capability: 'Replay individual tool calls', us: { state: 'yes' }, them: { state: 'partial' } }
    ]
  }
];

function CellIcon({ c }: { c: Cell }) {
  if (c.state === 'yes')
    return (
      <span className="inline-flex items-center gap-1 text-emerald-300">
        <CheckCircle2 className="w-3.5 h-3.5" /> {c.note ?? 'Yes'}
      </span>
    );
  if (c.state === 'partial')
    return (
      <span className="inline-flex items-center gap-1 text-amber-300">
        <MinusCircle className="w-3.5 h-3.5" /> {c.note ?? 'Partial'}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-ink-500">
      <XCircle className="w-3.5 h-3.5" /> {c.note ?? 'Not core'}
    </span>
  );
}

function RelationshipBadge({ r }: { r: Comparison['relationship'] }) {
  const map: Record<Comparison['relationship'], { label: string; cls: string; icon: any }> = {
    replaces: { label: 'Replaces', cls: 'border-red-400/30 bg-red-400/[0.06] text-red-300', icon: XCircle },
    extends: { label: 'Extends', cls: 'border-brand-400/30 bg-brand-400/[0.06] text-brand-300', icon: GitMerge },
    complements: { label: 'Complements', cls: 'border-emerald-400/30 bg-emerald-400/[0.06] text-emerald-300', icon: Network }
  };
  const Icon = map[r].icon;
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-mono px-1.5 py-0.5 rounded border ${map[r].cls}`}>
      <Icon className="w-3 h-3" /> {map[r].label}
    </span>
  );
}

export default function ComparePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Compare</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Use them with us, not always instead of them.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">
          AgentGateway is a control plane for agent traffic. It plays alongside identity providers, API
          gateways, payment rails, and observability tools. Below: where we replace, where we extend, and
          where we complement.
        </p>
      </div>

      {/* Legend */}
      <div className="rounded-xl border border-white/10 bg-ink-900/40 p-4 mb-10 grid md:grid-cols-3 gap-4 text-xs text-ink-300">
        <div><span className="font-semibold text-red-300">Replaces</span> — pick AgentGateway instead of building/operating this yourself.</div>
        <div><span className="font-semibold text-brand-300">Extends</span> — keep this in your stack; AgentGateway adds the agent-specific layer.</div>
        <div><span className="font-semibold text-emerald-300">Complements</span> — different problem; integrate side-by-side.</div>
      </div>

      {/* Each comparison */}
      <div className="space-y-8">
        {COMPARISONS.map(c => (
          <div key={c.id} id={c.id} className="rounded-2xl border border-white/10 bg-ink-900/40 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold">AgentGateway vs {c.alt}</h2>
                  <RelationshipBadge r={c.relationship} />
                </div>
                <p className="text-sm text-ink-400">{c.positioning}</p>
              </div>
            </div>

            <div className="rounded-lg border border-brand-400/20 bg-brand-400/[0.04] px-4 py-3 mb-5">
              <div className="text-[10px] uppercase tracking-wider text-brand-400 font-semibold mb-1">Our recommendation</div>
              <p className="text-sm text-ink-200 leading-relaxed">{c.recommendation}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-[11px] uppercase tracking-wider text-ink-500 border-b border-white/5">
                  <tr>
                    <th className="py-2 pr-4 font-medium w-1/2">Capability</th>
                    <th className="py-2 pr-4 font-medium">AgentGateway</th>
                    <th className="py-2 font-medium">{c.alt.split(' ')[0]}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map(r => (
                    <tr key={r.capability} className="border-b border-white/5 last:border-b-0">
                      <td className="py-2.5 pr-4 text-ink-200">{r.capability}</td>
                      <td className="py-2.5 pr-4">
                        <CellIcon c={r.us} />
                      </td>
                      <td className="py-2.5">
                        <CellIcon c={r.them} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <Layers className="w-8 h-8 text-brand-400 mx-auto mb-3" />
        <h3 className="text-2xl font-bold mb-3">Have a stack we did not list?</h3>
        <p className="text-sm text-ink-400 max-w-xl mx-auto mb-5">
          Tell us your gateway, IdP, payments, and observability vendors. We will produce a written
          architecture diagram showing exactly where AgentGateway fits — usually in less than one call.
        </p>
        <div className="flex items-center justify-center gap-2">
          <Link href="/contact?topic=architecture" className="btn btn-primary text-sm">
            Request architecture review <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
          <Link href="/docs" className="btn btn-ghost text-sm">
            Read the docs
          </Link>
        </div>
      </div>
    </div>
  );
}
