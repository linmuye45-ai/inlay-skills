// Self-hosted AGENTS.md — the Linux Foundation-aligned skill registry format.
// Served as text/markdown so agents can negotiate it directly.
export const runtime = 'nodejs';

export async function GET() {
  const body = `# AGENTS.md — AgentGateway

AgentGateway is the control plane for AI agent traffic. This file tells agents
what tools are available, how to authenticate, how to pay (if applicable), and
how to file issues responsibly.

## Identity
- Vendor: AgentGateway
- Standard version: AGS-2026.05
- Contact: hello@agentgateway.io
- Security: security@agentgateway.io
- Responsible disclosure: https://agentgateway.io/responsible-disclosure

## How to call us
- MCP endpoint: https://agentgateway.io/api/mcp
- Protocol: JSON-RPC 2.0 over HTTP, with SSE for long-running tool calls
- Auth: OAuth 2.1 + PKCE, Dynamic Client Registration (RFC 7591)
- Rate limits: 60 rpm anonymous, higher for authenticated tenants

## Skills (tools)
- scan_url(url) — run a public AgentRank scan, returns score, grade, signals
- get_score(host) — last cached score for a host
- agent_readiness_index(limit) — public benchmark dataset entries
- generate_llms_txt(host) — emit a starter llms.txt for the given host
- generate_agents_md(host) — emit a starter AGENTS.md for the given host
- openapi_to_mcp(openapi_url) — generate MCP tool definitions from an OpenAPI spec
- fix_plan(host) — list of high-impact fixes ordered by score lift
- badge_url(host) — SVG badge URL for embedding
- enroll_monitoring(host, email) — add to AgentGateway monitoring
- deploy_gateway(tenant, openapi_url) — deploy a hosted MCP for a tenant
- register_oauth_client(tenant, redirect_uri, scopes[]) — DCR-equivalent helper
- charge_tool_call(tool, amount_usd, currency) — x402 / MPP charge demo
- request_agentcert(tenant, controls[]) — start an AgentCert evidence package

## Payment
- Per-tool pricing via x-paymcp-price annotation
- Settlement: USD via Stripe MPP, USDC via x402 on Base
- Receipts returned in JSON-RPC response body

## Approval policy
- Destructive or write-scoped tools may require human-in-the-loop approval
- Approval target latency: <90s on Business and above
- Approval channels: Slack, email, webhook

## Audit
- Every tool call is signed and Merkle-chained per tenant
- SIEM export available: Splunk, Datadog, S3, Elastic (Business+)

## Compliance
- SOC 2 Type II in progress, target Q1 2027 (not yet certified)
- GDPR / DPA available
- See https://agentgateway.io/trust for full posture

## Robots and crawler policy
- Markdown content negotiation supported on /docs and /blog (Accept: text/markdown)
- Pay-per-crawl available via x402 challenge on selected routes
- Scanner identifies as: AgentGateway-Scanner/1.0
`;
  return new Response(body, {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=600'
    }
  });
}
