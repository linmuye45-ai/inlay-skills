// Single source of truth for brand strings.
export const BRAND = {
  name: 'AgentGateway',
  shortName: 'AG',
  tagline: 'Agent infrastructure for the machine-readable, machine-actionable web.',
  hero: 'Make your website usable by AI agents.',
  heroSub: 'Scan, fix, deploy, secure, and monetize your agent-facing infrastructure — from llms.txt and MCP to OAuth, audit logs, and machine payments.',
  narrative: 'The web is readable. But it is not actionable. AgentGateway turns websites, APIs, and SaaS products into secure, callable, payable services for AI agents.',
  domain: 'agentgateway.io',
  email: 'hello@agentgateway.io',
  standardVersion: 'AGS-2026.05'
};

// Top-level navigation
export const NAV_LINKS = [
  { href: '/platform', label: 'Platform' },
  { href: '/scan', label: 'Scanner' },
  { href: '/gateway', label: 'Agent Gateway' },
  { href: '/security', label: 'Security' },
  { href: '/payments', label: 'Payments' },
  { href: '/index-board', label: 'Index' },
  { href: '/docs', label: 'Docs' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/enterprise', label: 'Enterprise' }
];

// Six product modules
export const PRODUCTS = [
  { id: 'rank', name: 'AgentRank Score', tagline: 'Free agent-readiness scan and grade.', desc: 'Scan any URL against the 6-dimension AGS-2026 standard. Public, free, anonymous.', href: '/scan', icon: 'Search' },
  { id: 'fix', name: 'AgentFix', tagline: 'Auto-fix llms.txt, robots, schema, Markdown.', desc: 'Generate llms.txt, llms-full.txt, JSON-LD, OpenAPI, robots, sitemap, and Markdown content negotiation. PRs straight to your repo.', href: '/agentfix', icon: 'Wrench' },
  { id: 'gateway', name: 'Agent Gateway', tagline: 'Hosted MCP, API Catalog, Agent Skills.', desc: 'A hosted JSON-RPC MCP server, MCP Server Card, OpenAPI catalog, and AGENTS.md registry — multi-tenant from day one.', href: '/gateway', icon: 'Server' },
  { id: 'auth', name: 'AgentAuth', tagline: 'OAuth, delegation, tool-level permissions, audit.', desc: 'OAuth 2.1 + DCR for agents, scoped delegation, approval workflows, tenant isolation, and a full audit log.', href: '/security', icon: 'KeyRound' },
  { id: 'pay', name: 'AgentPay', tagline: 'x402, MPP, usage billing for agents.', desc: 'Accept agent-native payments via x402 / Coinbase or Stripe Machine Payments Protocol. Per-call, subscription, or outcome-based.', href: '/payments', icon: 'DollarSign' },
  { id: 'cert', name: 'AgentCert', tagline: 'Procurement-grade readiness certificates.', desc: 'Verifiable PDF reports for security teams, procurement, and partners. Versioned against the public AGS standard.', href: '/agentcert', icon: 'Award' }
];

// 5-step product flow
export const STEPS = [
  { n: 1, name: 'Scan', desc: 'Detect whether your site is agent-ready.', icon: 'Search' },
  { n: 2, name: 'Fix', desc: 'Auto-generate fixes as a PR to your repo.', icon: 'Wrench' },
  { n: 3, name: 'Expose', desc: 'Deploy hosted MCP, API Catalog, Agent Skills.', icon: 'Server' },
  { n: 4, name: 'Secure', desc: 'OAuth, scoped permissions, audit logs.', icon: 'ShieldCheck' },
  { n: 5, name: 'Monetize', desc: 'x402 / MPP / API billing for agent traffic.', icon: 'DollarSign' }
];
