// Self-hosted llms.txt — eat our own dog food.
export const runtime = 'nodejs';

export async function GET() {
  const body = `# AgentRank

> The PageRank for the AI Agent Era. Measure, monitor, and monetize Agent Readiness for any website.

AgentRank scores any URL on 50 signals across 9 categories (discovery, MCP, auth, payments, structured data, semantic HTML, robots, performance, security) and returns a 0-100 Agent Readiness Score with a letter grade A+/A/B/C/D/F.

## Key URLs
- [Home](https://agentrank.io/)
- [Run a free scan](https://agentrank.io/scan)
- [Public leaderboard](https://agentrank.io/leaderboard)
- [Pricing](https://agentrank.io/pricing)
- [Docs](https://agentrank.io/docs)
- [MCP playground](https://agentrank.io/playground)

## For Agents
- MCP server: https://agentrank.io/api/mcp
- Tools: scan_url, get_score, leaderboard, recent_scans, generate_llms_txt, compare_hosts, fix_plan, badge_url, enroll_monitoring
- Auth: OAuth 2.1 + PKCE, Bearer tokens
- Payments: x402 / PayMCP (USDC on Base, or USD via Stripe Agent SDK)
- Streaming: SSE supported on /api/mcp

## API
- GET /api/scan?url=<URL> — run a scan, returns JSON
- POST /api/scan { url } — same, JSON body
- GET /api/badge?host=<HOST> — SVG badge
- GET /api/leaderboard?limit=N — top sites
- POST /api/mcp — JSON-RPC 2.0 MCP endpoint
- POST /api/payments/charge — pay-per-call

## Methodology
Built on the Inlay Skills audit framework, MCP Plexus multi-tenant architecture, PayMCP pay-per-call layer, and the Ora State of Agent Readiness scoring model.

## Compliance
- robots.txt explicitly allows GPTBot, ClaudeBot, PerplexityBot, GeminiBot.
- All endpoints serve HTTPS with HSTS, CSP, and stable rate-limit headers.
- Scans honor target site robots.txt.

## Contact
- support@agentrank.io
- security@agentrank.io
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' }
  });
}
