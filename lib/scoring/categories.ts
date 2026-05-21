// AgentGateway Scoring Engine — 6-dimension model aligned with the
// Cloudflare/Ora/Anthropic-MCP standards landscape (2026).
//
// Dimensions and weights follow the strategy doc:
//   Discoverability               15%
//   Content Readability           15%
//   Agent Capabilities            20%
//   Authentication & Delegation   20%
//   Safety & Auditability         15%
//   Payments & Monetization       15%

export type Grade = 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';

export interface Signal {
  id: string;
  label: string;
  weight: number; // points within category (0-100)
  description: string;
  fix?: string;
}

export interface Category {
  id: string;
  label: string;
  weight: number; // % of total
  description: string;
  signals: Signal[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'discoverability',
    label: 'Discoverability',
    weight: 15,
    description: 'Can an AI agent find the machine-readable surface of your site?',
    signals: [
      { id: 'llms_txt_present', label: 'llms.txt at root', weight: 30, description: 'Top-level agent index file', fix: 'Generate /llms.txt with AgentFix' },
      { id: 'sitemap_xml', label: 'sitemap.xml present', weight: 20, description: 'Classic crawl map' },
      { id: 'robots_present', label: 'robots.txt present', weight: 15, description: 'Standard crawler policy' },
      { id: 'mcp_endpoint', label: 'MCP discovery endpoint', weight: 25, description: '/.well-known/mcp.json or /api/mcp' },
      { id: 'meta_alternate', label: 'rel=alternate links for agents', weight: 10, description: '<link rel="alternate" type="application/mcp"> et al.' }
    ]
  },
  {
    id: 'content',
    label: 'Content Readability',
    weight: 15,
    description: 'Can an agent parse your content cleanly without rendering JavaScript?',
    signals: [
      { id: 'markdown_negotiation', label: 'Markdown content negotiation', weight: 25, description: 'Accept: text/markdown returns Markdown', fix: 'Configure server to negotiate Markdown' },
      { id: 'jsonld_org', label: 'JSON-LD Organization schema', weight: 20, description: 'schema.org Organization block' },
      { id: 'jsonld_product', label: 'JSON-LD item schema', weight: 20, description: 'Product / Article / SoftwareApplication / WebSite' },
      { id: 'meta_description', label: 'Quality meta description', weight: 10, description: '70-200 chars, descriptive' },
      { id: 'opengraph', label: 'OpenGraph + Twitter cards', weight: 10, description: 'Universal preview metadata' },
      { id: 'semantic_html', label: 'Semantic HTML landmarks', weight: 15, description: '<main>, <nav>, <article>, <h1>' }
    ]
  },
  {
    id: 'capabilities',
    label: 'Agent Capabilities',
    weight: 20,
    description: 'Are there callable tools an agent can actually invoke to do work?',
    signals: [
      { id: 'mcp_manifest', label: 'Valid MCP manifest', weight: 25, description: 'JSON-RPC manifest with capabilities block', fix: 'Deploy hosted MCP via Agent Gateway' },
      { id: 'mcp_tools', label: '≥ 3 tools defined', weight: 25, description: 'search, get_*, create_*, etc.' },
      { id: 'api_catalog', label: 'API Catalog / OpenAPI', weight: 20, description: 'Public OpenAPI 3.x or API catalog' },
      { id: 'agent_skills', label: 'Agent Skills declared', weight: 15, description: 'AGENTS.md or skills registry' },
      { id: 'streaming', label: 'Streaming (SSE) support', weight: 15, description: 'For long-running agent sessions' }
    ]
  },
  {
    id: 'auth',
    label: 'Authentication & Delegation',
    weight: 20,
    description: 'Can an agent log in on a user\'s behalf with scoped, revocable credentials?',
    signals: [
      { id: 'oauth_metadata', label: 'OAuth 2.1 discovery metadata', weight: 25, description: '/.well-known/oauth-authorization-server', fix: 'Publish OAuth metadata via AgentAuth' },
      { id: 'oauth_pkce', label: 'PKCE supported', weight: 20, description: 'Modern public-client flow' },
      { id: 'dcr', label: 'Dynamic Client Registration', weight: 15, description: 'Agents can self-provision client_id' },
      { id: 'agent_scopes', label: 'Granular agent scopes', weight: 15, description: 'read_orders, write_cart, etc.' },
      { id: 'bearer_api', label: 'Bearer-token API path', weight: 15, description: 'Distinct from session cookies' },
      { id: 'no_captcha_walls', label: 'No CAPTCHA on first interaction', weight: 10, description: 'Agents cannot solve Turnstile' }
    ]
  },
  {
    id: 'safety',
    label: 'Safety & Auditability',
    weight: 15,
    description: 'Are there guardrails, audit trails, and stable signaling for non-human callers?',
    signals: [
      { id: 'https', label: 'HTTPS-only with TLS 1.2+', weight: 15, description: 'Encrypted transport' },
      { id: 'hsts', label: 'HSTS header', weight: 10, description: 'Strict-Transport-Security' },
      { id: 'csp', label: 'Content-Security-Policy', weight: 10, description: 'Defense in depth' },
      { id: 'rate_limit', label: 'Rate-limit headers exposed', weight: 20, description: 'X-RateLimit-* / Retry-After', fix: 'Expose stable rate-limit headers via Agent Gateway' },
      { id: 'cors', label: 'Sane CORS for /api', weight: 10, description: 'Allows agent cross-origin calls' },
      { id: 'allow_gptbot', label: 'GPTBot allowed', weight: 10, description: 'OpenAI agents' },
      { id: 'allow_claudebot', label: 'ClaudeBot / anthropic-ai allowed', weight: 10, description: 'Anthropic agents' },
      { id: 'allow_perplexity', label: 'PerplexityBot allowed', weight: 10, description: 'Perplexity agents' },
      { id: 'no_blanket_block', label: 'No blanket User-agent: * Disallow: /', weight: 5, description: 'Avoid inadvertent global block' }
    ]
  },
  {
    id: 'payments',
    label: 'Payments & Monetization',
    weight: 15,
    description: 'Can an agent transact with a stable, machine-friendly payment surface?',
    signals: [
      { id: 'x402', label: 'HTTP 402 / x402 support', weight: 35, description: 'Coinbase x402 / Cloudflare Agents Pay', fix: 'Enable AgentPay (x402)' },
      { id: 'mpp', label: 'Stripe Machine Payments Protocol', weight: 25, description: 'Stripe MPP / Agent SDK' },
      { id: 'idempotency', label: 'Idempotency keys honored', weight: 15, description: 'Critical for agent retries' },
      { id: 'usage_billing', label: 'Per-call / usage billing', weight: 15, description: 'Pay-per-tool-call surfaces' },
      { id: 'guest_checkout', label: 'Guest / scoped checkout API', weight: 10, description: 'No mandatory account creation' }
    ]
  }
];

export function totalSignals(): number {
  return CATEGORIES.reduce((s, c) => s + c.signals.length, 0);
}

export function gradeFor(score: number): Grade {
  if (score >= 95) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  if (score >= 40) return 'D';
  return 'F';
}

export function gradeColor(g: Grade): string {
  switch (g) {
    case 'A+':
    case 'A': return 'emerald';
    case 'B': return 'lime';
    case 'C': return 'yellow';
    case 'D': return 'orange';
    case 'F': return 'red';
  }
}
