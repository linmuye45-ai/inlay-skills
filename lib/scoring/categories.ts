// AgentRank Scoring Engine — 50-signal model across 9 categories
// Inspired by Inlay Skills audit + Ora's Agent Readiness framework + agent-readiness.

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
    id: 'discovery',
    label: 'Discovery & llms.txt',
    weight: 12,
    description: 'Can agents find and parse a machine-readable map of your site?',
    signals: [
      { id: 'llms_txt_present', label: 'llms.txt present at root', weight: 40, description: 'Standard agent discovery file', fix: 'Create /llms.txt — see docs/llms-txt' },
      { id: 'llms_txt_quality', label: 'llms.txt has full hierarchy', weight: 30, description: 'Includes summaries, key URLs, and product info' },
      { id: 'llms_full_txt', label: 'llms-full.txt available', weight: 15, description: 'Full content for deep agent ingestion' },
      { id: 'sitemap_xml', label: 'sitemap.xml present', weight: 15, description: 'Classic crawl map' }
    ]
  },
  {
    id: 'mcp',
    label: 'MCP Integration',
    weight: 18,
    description: 'Do you expose tools agents can actually call?',
    signals: [
      { id: 'mcp_endpoint', label: 'MCP endpoint reachable', weight: 35, description: '/.well-known/mcp or /api/mcp returns valid manifest', fix: 'Deploy a hosted MCP server via AgentRank → Settings → MCP' },
      { id: 'mcp_tools', label: 'Has ≥ 3 tools defined', weight: 25, description: 'search, get_product, create_order, etc.' },
      { id: 'mcp_streaming', label: 'Supports SSE / streaming', weight: 20, description: 'Required for real-time agent UX' },
      { id: 'mcp_oauth', label: 'OAuth 2.1 + DCR', weight: 20, description: 'Dynamic client registration for agents' }
    ]
  },
  {
    id: 'auth',
    label: 'Authentication',
    weight: 14,
    description: 'Can an agent log in on a user’s behalf?',
    signals: [
      { id: 'oauth_pkce', label: 'OAuth 2.1 with PKCE', weight: 35, description: 'Modern agent auth flow' },
      { id: 'bearer_api', label: 'Bearer-token API for agents', weight: 25, description: 'Distinct from session cookies' },
      { id: 'agent_scopes', label: 'Granular agent scopes', weight: 20, description: 'read_orders, write_cart, etc.' },
      { id: 'no_captcha_walls', label: 'No CAPTCHA on first interaction', weight: 20, description: 'Cloudflare Turnstile hard-blocks 70% of agents' }
    ]
  },
  {
    id: 'payments',
    label: 'Agent Payments',
    weight: 10,
    description: 'Can agents complete a transaction?',
    signals: [
      { id: 'paymcp', label: 'PayMCP / x402 endpoint', weight: 40, description: 'Programmatic payment for agents' },
      { id: 'stripe_agent', label: 'Stripe Agent SDK', weight: 25, description: 'or equivalent agent-native gateway' },
      { id: 'idempotency', label: 'Idempotency keys honored', weight: 20, description: 'Critical for agent retries' },
      { id: 'guest_checkout', label: 'Guest checkout API', weight: 15, description: 'No mandatory account creation' }
    ]
  },
  {
    id: 'structured',
    label: 'Structured Data',
    weight: 10,
    description: 'Can agents understand your content semantically?',
    signals: [
      { id: 'jsonld_org', label: 'JSON-LD Organization schema', weight: 25, description: 'schema.org/Organization' },
      { id: 'jsonld_product', label: 'JSON-LD Product / Article', weight: 30, description: 'Item-level semantics' },
      { id: 'opengraph', label: 'OpenGraph + Twitter cards', weight: 20, description: 'Universal embedding' },
      { id: 'meta_description', label: 'Meta description quality', weight: 25, description: '120-160 chars, descriptive' }
    ]
  },
  {
    id: 'semantic',
    label: 'Semantic HTML',
    weight: 8,
    description: 'Is your DOM readable by non-vision agents?',
    signals: [
      { id: 'h1_unique', label: 'Single, descriptive <h1>', weight: 25, description: 'Top-level heading' },
      { id: 'landmark_tags', label: 'Uses <main>, <nav>, <article>', weight: 25, description: 'ARIA landmarks' },
      { id: 'alt_text', label: 'Image alt-text coverage > 80%', weight: 25, description: 'Critical for visual context' },
      { id: 'aria_labels', label: 'Interactive elements have aria-label', weight: 25, description: 'For agent action discovery' }
    ]
  },
  {
    id: 'robots',
    label: 'Bot & Crawler Policy',
    weight: 8,
    description: 'Are AI agents explicitly allowed?',
    signals: [
      { id: 'robots_present', label: 'robots.txt present', weight: 20, description: 'Standard file' },
      { id: 'allow_gptbot', label: 'GPTBot allowed', weight: 20, description: 'OpenAI agents' },
      { id: 'allow_claudebot', label: 'ClaudeBot / anthropic-ai allowed', weight: 20, description: 'Anthropic agents' },
      { id: 'allow_perplexity', label: 'PerplexityBot allowed', weight: 20, description: 'Perplexity research agents' },
      { id: 'no_blanket_block', label: 'No blanket User-agent: * Disallow: /', weight: 20, description: 'Catches misconfigured paywalls' }
    ]
  },
  {
    id: 'performance',
    label: 'Performance & Streaming',
    weight: 10,
    description: 'Can agents work efficiently at scale?',
    signals: [
      { id: 'ttfb', label: 'TTFB < 600ms', weight: 25, description: 'Time to first byte' },
      { id: 'sse', label: 'Server-Sent Events supported', weight: 25, description: 'For long-running agent sessions' },
      { id: 'compression', label: 'gzip / br compression', weight: 25, description: 'Cuts agent token costs' },
      { id: 'http2_3', label: 'HTTP/2 or HTTP/3', weight: 25, description: 'Multiplexed agent calls' }
    ]
  },
  {
    id: 'security',
    label: 'Security & Trust',
    weight: 10,
    description: 'Is the agent’s session safe?',
    signals: [
      { id: 'https', label: 'HTTPS-only', weight: 25, description: 'TLS 1.2+' },
      { id: 'hsts', label: 'HSTS header', weight: 20, description: 'Strict-Transport-Security' },
      { id: 'csp', label: 'Content-Security-Policy', weight: 20, description: 'Defense in depth' },
      { id: 'cors', label: 'Sane CORS for /api', weight: 15, description: 'Allows cross-origin agent calls' },
      { id: 'rate_limit', label: 'Rate-limit headers exposed', weight: 20, description: 'X-RateLimit-* lets agents back off' }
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
