// Single source of truth for brand strings, navigation, products, and category narrative.
// Imported by every page and component. Changing these strings re-skins the site.

export const BRAND = {
  name: 'AgentGateway',
  shortName: 'AG',
  category: 'Agent control plane',
  positioning: 'The control plane for AI agent traffic.',
  tagline: 'Control, secure, and monetize AI agents accessing your website and APIs.',
  hero: 'Control the agents calling your business.',
  heroSub:
    'AI agents are no longer just reading pages. They are logging in, calling APIs, creating tickets, comparing prices, booking inventory, and initiating payments. AgentGateway gives your website and APIs the secure access layer agents need — with MCP hosting, scoped OAuth, audit logs, rate limits, and agent-native payments.',
  narrative:
    'For 20 years, websites were built for browsers, search engines, and mobile apps. The next 10 years belong to AI agents that discover, authenticate, call tools, respect permissions, and pay. AgentGateway is the control plane that makes that traffic safe, observable, and revenue-generating — without rebuilding your product.',
  domain: 'agentgateway.io',
  email: 'hello@agentgateway.io',
  securityEmail: 'security@agentgateway.io',
  salesEmail: 'sales@agentgateway.io',
  standardVersion: 'AGS-2026.05',
  status: 'public-beta'
};

// Top-level navigation. Order matters — left-to-right reads as the customer journey.
export const NAV_LINKS = [
  { href: '/platform', label: 'Platform' },
  { href: '/use-cases', label: 'Use cases' },
  { href: '/scan', label: 'Free scan' },
  { href: '/docs', label: 'Docs' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/compare', label: 'Compare' },
  { href: '/trust', label: 'Trust' },
  { href: '/enterprise', label: 'Enterprise' }
];

// Mega-menu groups (used in Nav for Platform dropdown).
export const PLATFORM_MENU = [
  { href: '/scan', name: 'AgentRank', desc: 'Visibility & readiness score' },
  { href: '/gateway', name: 'AgentGateway', desc: 'Hosted MCP & API mapping' },
  { href: '/security', name: 'AgentAuth', desc: 'OAuth, scopes, audit, approvals' },
  { href: '/payments', name: 'AgentPay', desc: 'Metering, x402, MPP, subscriptions' },
  { href: '/agentcert', name: 'AgentCert', desc: 'Procurement-ready evidence' },
  { href: '/index-board', name: 'AgentRank Index', desc: 'Public benchmark dataset' }
];

// Four primary product lines (rebuilt per spec — AgentCert is now an enterprise artifact, not a product line).
export const PRODUCTS = [
  {
    id: 'rank',
    name: 'AgentRank',
    role: 'Visibility & readiness',
    tagline: 'Know if AI agents can actually use you.',
    desc:
      'Public scans, authenticated workflow simulations, MCP handshake tests, and a procurement-ready scorecard you can share with security teams and customers.',
    href: '/scan',
    icon: 'Search',
    features: [
      'Public scan with shareable badge',
      'Authenticated scan (logged-in flows)',
      'MCP handshake & tools/list test',
      'llms.txt, robots, sitemap, schema check',
      'Agent workflow simulation (ChatGPT, Claude, Perplexity)',
      'Competitive benchmark vs your category',
      'Regression monitoring with Slack alerts',
      'Procurement-ready scorecard (PDF)'
    ]
  },
  {
    id: 'gateway',
    name: 'AgentGateway',
    role: 'Hosted access layer',
    tagline: 'Expose safe tools without rebuilding your APIs.',
    desc:
      'Map your existing OpenAPI to MCP tools in minutes. Get a hosted JSON-RPC MCP endpoint with SSE streaming, retries, idempotency, per-tool rate limits, tenant isolation, and versioned manifests.',
    href: '/gateway',
    icon: 'Server',
    features: [
      'Hosted MCP server, multi-tenant',
      'OpenAPI → MCP tool generator',
      'Tool schema generation & validation',
      'SSE streaming for long-running calls',
      'Retries, idempotency keys, circuit breakers',
      'Per-tool rate limits & quotas',
      'Custom domains (mcp.yourcompany.com)',
      'Versioned manifests, sandbox vs production'
    ]
  },
  {
    id: 'auth',
    name: 'AgentAuth',
    role: 'Identity, consent, audit',
    tagline: 'Delegate access to agents with least privilege.',
    desc:
      'OAuth 2.1 + PKCE, Dynamic Client Registration, user delegation, tool-level scopes, human-in-the-loop approvals, signed audit logs, anomaly detection, and SIEM export — built for non-human identities.',
    href: '/security',
    icon: 'KeyRound',
    features: [
      'OAuth 2.1 + PKCE for public clients',
      'Dynamic Client Registration (RFC 7591)',
      'User → agent delegation with revocation',
      'Tool-level scopes, never one giant token',
      'Human-in-the-loop approval policy engine',
      'Signed, append-only audit log',
      'Anomaly detection (rate, scope, geography)',
      'SIEM export: Splunk, Datadog, S3, Elastic'
    ]
  },
  {
    id: 'pay',
    name: 'AgentPay',
    role: 'Metering & monetization',
    tagline: 'Turn agent calls into revenue.',
    desc:
      'Meter every tool call. Charge per call, per outcome, or behind a subscription. Supports x402 (HTTP 402 Payment Required), Stripe Machine Payments Protocol, and traditional billing fallback for clients that cannot yet auto-pay.',
    href: '/payments',
    icon: 'DollarSign',
    features: [
      'x402 (Coinbase/Cloudflare-compatible)',
      'Stripe Machine Payments Protocol',
      'Per-call & per-outcome billing',
      'Subscription-gated tools',
      'Receipts, refunds, disputes',
      'Spending caps & policy guardrails',
      'Fallback to human checkout',
      'Settlement, revenue analytics, 1099-K-ready'
    ]
  }
];

// AgentCert is positioned as an enterprise trust artifact, not a separate product line.
export const TRUST_ARTIFACTS = {
  name: 'AgentCert',
  role: 'Enterprise trust artifact',
  desc:
    'A versioned, signed evidence package for vendor risk teams: scorecard, control mapping, audit-log sample, security questionnaire pack, and renewal cadence.',
  href: '/agentcert'
};

// Five-step product flow: Scan → Fix → Expose → Secure → Monetize.
export const STEPS = [
  { n: 1, name: 'Scan', desc: 'Detect whether your site, API, and SaaS are agent-ready.', icon: 'Search', href: '/scan' },
  { n: 2, name: 'Fix', desc: 'Auto-PR for llms.txt, robots, schema, OpenAPI, AGENTS.md.', icon: 'Wrench', href: '/agentfix' },
  { n: 3, name: 'Expose', desc: 'Deploy a hosted MCP server with API catalog and skill registry.', icon: 'Server', href: '/gateway' },
  { n: 4, name: 'Secure', desc: 'OAuth 2.1, scoped delegation, approvals, signed audit logs.', icon: 'ShieldCheck', href: '/security' },
  { n: 5, name: 'Monetize', desc: 'x402, MPP, subscriptions, per-call billing, settlement.', icon: 'DollarSign', href: '/payments' }
];

// Seven infrastructure layers — used on /platform and the homepage architecture diagram.
export const LAYERS = [
  { id: 'discover', name: 'Discover', desc: 'llms.txt, AGENTS.md, MCP Server Card, OpenAPI catalog.' },
  { id: 'authenticate', name: 'Authenticate', desc: 'OAuth 2.1, DCR, agent identity, mTLS for service-to-service.' },
  { id: 'authorize', name: 'Authorize', desc: 'Scoped delegation, tool-level permissions, approval workflows.' },
  { id: 'observe', name: 'Observe', desc: 'Signed audit logs, SIEM export, anomaly detection, replay.' },
  { id: 'meter', name: 'Meter', desc: 'Usage events, idempotency, quotas, rate limits, fair-use.' },
  { id: 'monetize', name: 'Monetize', desc: 'x402, Stripe MPP, subscriptions, outcome-based billing.' },
  { id: 'certify', name: 'Certify', desc: 'AgentCert evidence package for procurement and security review.' }
];

// Failure modes used in the homepage problem section. Every failure maps to a specific product.
export const FAILURE_MODES = [
  {
    id: 'discovery',
    title: 'Discovery failure',
    pain: 'Agents cannot find your APIs, pricing, docs, or schemas. They guess, hallucinate, or skip you.',
    fix: 'AgentRank scan + AgentFix PR ship llms.txt, AGENTS.md, OpenAPI catalog, and an MCP Server Card.',
    product: 'AgentRank',
    href: '/scan'
  },
  {
    id: 'auth',
    title: 'Auth failure',
    pain: 'Agents stall at login, CAPTCHA, MFA, or browser-only OAuth. Workflows break before they start.',
    fix: 'AgentAuth ships OAuth 2.1 + PKCE + Dynamic Client Registration with scoped delegation.',
    product: 'AgentAuth',
    href: '/security'
  },
  {
    id: 'trust',
    title: 'Trust failure',
    pain: 'CISO will not let an agent call production tools without scopes, approvals, and audit.',
    fix: 'Tool-level scopes, human-in-the-loop approvals, signed audit logs, and SIEM export.',
    product: 'AgentAuth + AgentCert',
    href: '/security'
  },
  {
    id: 'revenue',
    title: 'Revenue failure',
    pain: 'AI traffic consumes content and API resources but does not convert, pay, or attribute value.',
    fix: 'AgentPay meters every call and supports x402, Stripe MPP, subscriptions, and human-fallback checkout.',
    product: 'AgentPay',
    href: '/payments'
  }
];

// Customer segments — used on /use-cases.
export const SEGMENTS = [
  { id: 'saas', label: 'SaaS vendors', headline: 'Let agents use your product safely.', href: '/use-cases#saas' },
  { id: 'api', label: 'API companies', headline: 'Monetize agent calls instead of being scraped.', href: '/use-cases#api' },
  { id: 'publishers', label: 'Publishers & content', headline: 'Charge AI crawlers and agent APIs.', href: '/use-cases#publishers' },
  { id: 'marketplaces', label: 'Marketplaces', headline: 'Expose inventory to shopping and procurement agents.', href: '/use-cases#marketplaces' },
  { id: 'support', label: 'Support teams', headline: 'Let agents create tickets with scoped delegation.', href: '/use-cases#support' },
  { id: 'enterprise-it', label: 'Enterprise IT', headline: 'Govern internal agent access end-to-end.', href: '/use-cases#enterprise-it' },
  { id: 'procurement', label: 'Procurement & RFP', headline: 'Verify agent readiness of vendors.', href: '/use-cases#procurement' }
];
