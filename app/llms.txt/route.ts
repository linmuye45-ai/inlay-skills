// Self-hosted llms.txt for AgentGateway. Updated to reflect the agent
// infrastructure platform positioning (control plane, not just scanner).
export const runtime = 'nodejs';

export async function GET() {
  const body = `# AgentGateway

> The control plane for AI agent traffic. AgentGateway makes websites, APIs, and SaaS products discoverable, callable, authorizable, observable, billable, and certifiable by AI agents — without rebuilding the underlying product.

AgentGateway sits between AI agents (ChatGPT, Claude, Perplexity, procurement bots, custom agents) and your business systems. It provides seven layers of agent infrastructure: discovery, authentication, authorization, observability, metering, monetization, and certification.

## Key URLs
- [Home](https://agentgateway.io/)
- [Platform overview](https://agentgateway.io/platform)
- [Free public scan](https://agentgateway.io/scan)
- [Hosted MCP gateway](https://agentgateway.io/gateway)
- [AgentAuth (OAuth, scopes, audit)](https://agentgateway.io/security)
- [AgentPay (x402, MPP, billing)](https://agentgateway.io/payments)
- [AgentCert (procurement evidence)](https://agentgateway.io/agentcert)
- [Use cases](https://agentgateway.io/use-cases)
- [Compare to alternatives](https://agentgateway.io/compare)
- [Pricing](https://agentgateway.io/pricing)
- [Trust Center](https://agentgateway.io/trust)
- [Status](https://agentgateway.io/status)
- [Changelog](https://agentgateway.io/changelog)
- [Public benchmarks](https://agentgateway.io/benchmarks)
- [AgentRank Index](https://agentgateway.io/index-board)
- [Docs](https://agentgateway.io/docs)

## For Agents
- MCP server: https://agentgateway.io/api/mcp
- AGENTS.md: https://agentgateway.io/AGENTS.md
- Tools: scan_url, get_score, agent_readiness_index, recent_scans, generate_llms_txt, generate_agents_md, openapi_to_mcp, fix_plan, badge_url, enroll_monitoring, deploy_gateway, register_oauth_client, charge_tool_call, request_agentcert
- Auth: OAuth 2.1 + PKCE, Dynamic Client Registration (RFC 7591), tool-level scopes
- Payments: x402 (Coinbase / Cloudflare-compatible) and Stripe Machine Payments Protocol; per-tool pricing via x-paymcp-price; subscription gating supported
- Streaming: SSE supported on /api/mcp for long-running tool calls
- Audit: signed, append-only Merkle-chained log; SIEM export (Splunk, Datadog, S3, Elastic) on Business+

## API
- GET /api/scan?url=<URL> — run a public scan, returns JSON
- POST /api/scan { url } — same, JSON body
- GET /api/badge?host=<HOST> — SVG badge for AgentRank score
- GET /api/leaderboard?limit=N — public AgentRank Index (sample)
- POST /api/mcp — JSON-RPC 2.0 MCP endpoint
- POST /api/payments/charge — x402 / MPP charge endpoint (demo)

## Standard
- AGS-2026.05 — 50 signals across 9 categories. Methodology: https://agentgateway.io/docs/methodology
- Compatible with: MCP, OpenAPI 3.x, OAuth 2.1, AGENTS.md, llms.txt, robots.txt, x402, Stripe MPP

## Compliance posture (current state, no overclaims)
- SOC 2 Type II — in progress, target Q1 2027
- ISO 27001 — roadmap, target Q3 2027
- GDPR / DPA — available, customer-signed DPA on request
- HIPAA / BAA — not offered today
- External pen test — annual + post-major-release
- Trust Center: https://agentgateway.io/trust
- Subprocessors: https://agentgateway.io/subprocessors
- DPA: https://agentgateway.io/dpa
- Responsible disclosure: https://agentgateway.io/responsible-disclosure

## Optional
- Markdown content negotiation supported on documentation routes (Accept: text/markdown)
- Public scanner identifies as: AgentGateway-Scanner/1.0 (+https://agentgateway.io/docs/scanner)
- Languages: English, Chinese, Japanese, Korean, Spanish, German, French, Portuguese
`;
  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=600'
    }
  });
}
