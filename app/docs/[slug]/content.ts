// Hand-authored doc pages — long-form, agent-focused.

interface Doc { title: string; section: string; summary: string; html: string; }

export const DOC_PAGES: Record<string, Doc> = {
  quickstart: {
    title: 'Quickstart — scan in 60 seconds',
    section: 'Getting Started',
    summary: 'From zero to your first Agent Readiness Score in under a minute.',
    html: `
<h2>1. Run a free public scan</h2>
<p>Open <a href="/scan">/scan</a> and paste any URL. We will fetch the homepage, /llms.txt, /robots.txt, /sitemap.xml, and probe four MCP discovery paths in parallel. The whole thing takes 4-12 seconds.</p>
<h2>2. Read the score</h2>
<p>You get a 0-100 number, a letter grade (A+ to F), per-category breakdown, and a prioritized fix list. The fix list is sorted by <em>weighted impact</em> — i.e. the change that will move your score the most.</p>
<h2>3. Embed the badge</h2>
<pre><code>[![Agent Readiness](https://agentrank.io/api/badge?host=YOUR.com)](https://agentrank.io/scan?url=https://YOUR.com)</code></pre>
<h2>4. Set up monitoring</h2>
<p>Sign up for <a href="/pricing">Pro</a> to get hourly scans, regression alerts, and an automatic PR generator that fixes the easy stuff for you.</p>
<h2>5. Earn revenue</h2>
<p>Enable PayMCP on your hosted MCP server and start charging $0.01-$50 per agent tool call. We take 10%, you keep 90%.</p>`
  },
  methodology: {
    title: 'Methodology & scoring weights',
    section: 'Getting Started',
    summary: 'How we weight 50 signals across 9 categories, and why each one matters.',
    html: `
<h2>The model</h2>
<p>The AgentRank score is a weighted average of 9 category scores. Each category is itself a weighted aggregate of 4-5 signals.</p>
<h2>Weights</h2>
<ul>
  <li><b>MCP Integration — 18%.</b> The single most-broken layer of the modern web for agents.</li>
  <li><b>Authentication — 14%.</b> 70% of agent failures happen at the login wall.</li>
  <li><b>Discovery & llms.txt — 12%.</b> Without it, agents bring the wrong context.</li>
  <li><b>Performance & Streaming — 10%.</b> Token cost is exponential in latency.</li>
  <li><b>Security & Trust — 10%.</b> Agents need stable rate-limit and CORS signaling.</li>
  <li><b>Agent Payments — 10%.</b> The internet's missing money rail.</li>
  <li><b>Structured Data — 10%.</b> JSON-LD is still the lingua franca.</li>
  <li><b>Bot & Crawler Policy — 8%.</b> Don't accidentally block all the agents.</li>
  <li><b>Semantic HTML — 8%.</b> The fallback when nothing else exists.</li>
</ul>
<h2>Grade scale</h2>
<p>A+ ≥ 95 · A ≥ 85 · B ≥ 70 · C ≥ 55 · D ≥ 40 · F &lt; 40. Calibrated against Ora's 8,500-site benchmark so that the median public site lands around 36 (matching their April 2026 finding).</p>
<h2>What we don't measure</h2>
<p>We deliberately ignore <em>visual</em> design quality, ad density, marketing copy, and SEO score. None of those help an agent complete a job-to-be-done.</p>`
  },
  'llms-txt': {
    title: 'Authoring llms.txt',
    section: 'Fix guides',
    summary: 'A 5-minute fix that earns up to 12 points.',
    html: `
<p>Place a plain-text file at the root of your domain (e.g. <code>https://yoursite.com/llms.txt</code>). Use Markdown headings.</p>
<h2>Minimum viable</h2>
<pre><code># Acme Corp

> One-paragraph summary of what your site does.

## Key URLs
- [Pricing](https://acme.com/pricing)
- [API](https://acme.com/api)
- [Blog](https://acme.com/blog)

## API
- MCP: https://acme.com/api/mcp
- OpenAPI: https://acme.com/openapi.json
</code></pre>
<h2>Optional but recommended</h2>
<ul>
  <li><b>llms-full.txt</b> — long-form (50-500KB) version with full prose, for deep agent ingestion.</li>
  <li><b>Per-section files</b> — <code>/docs/llms.txt</code>, <code>/api/llms.txt</code>, etc.</li>
</ul>
<h2>Auto-generate it</h2>
<p>Pro plan users get an automatic PR to their repo that scaffolds the right file in the right location for Next.js, Astro, Hugo, Jekyll, Webflow, and Shopify.</p>`
  },
  mcp: {
    title: 'Building an MCP server',
    section: 'Fix guides',
    summary: 'The biggest single lever to move your score.',
    html: `
<p>An MCP server exposes your product&apos;s actions as <em>tools</em> that any frontier agent can call. Think of it as the API for agents.</p>
<h2>Three ways to ship one</h2>
<ol>
  <li><b>Hosted (90 seconds)</b> — turn it on in our dashboard. We host the JSON-RPC endpoint, OAuth, and PayMCP layer. Map your existing REST API.</li>
  <li><b>Open source (1 hour)</b> — fork <a href="https://github.com/Super-I-Tech/mcp_plexus">mcp_plexus</a> for multi-tenant hosting, or <a href="https://github.com/PayMCP/paymcp">paymcp</a> for a paid layer.</li>
  <li><b>From scratch</b> — implement the JSON-RPC 2.0 protocol per the <a href="https://modelcontextprotocol.io">MCP spec</a>.</li>
</ol>
<h2>Required methods</h2>
<ul>
  <li><code>initialize</code> — protocol handshake</li>
  <li><code>tools/list</code> — return your tool definitions</li>
  <li><code>tools/call</code> — execute a tool</li>
</ul>
<h2>Discoverability</h2>
<p>Expose your manifest at <code>/.well-known/mcp.json</code> AND <code>/api/mcp</code>. Add a <code>&lt;link rel="alternate" type="application/mcp" href="..."&gt;</code> to your homepage.</p>`
  },
  paymcp: {
    title: 'PayMCP — pay-per-call for agents',
    section: 'PayMCP',
    summary: 'Turn agent traffic into revenue with two lines of code.',
    html: `
<h2>How it works</h2>
<ol>
  <li>Tag a tool with <code>x-paymcp-price</code> in your manifest.</li>
  <li>When an agent calls without a payment token, we return HTTP 402 (or a JSON <code>error: payment_required</code>).</li>
  <li>The agent calls <code>POST /payments/charge</code>, gets a token, and retries with <code>X-Payment-Token</code>.</li>
  <li>You get paid weekly — Stripe for USD, Coinbase x402 for USDC on Base.</li>
</ol>
<h2>Pricing patterns</h2>
<ul>
  <li><b>Per-call</b> — flat fee per <code>tools/call</code> (most common).</li>
  <li><b>Per-token</b> — variable based on output size (best for LLM-style tools).</li>
  <li><b>Per-outcome</b> — only on success (e.g. booked-flight, sent-email).</li>
</ul>
<p>Revenue split: 90% to publisher, 10% platform fee. Volume rebates kick in above $10k/mo.</p>`
  },
  security: {
    title: 'Security overview',
    section: 'Security & Compliance',
    summary: 'How we protect tenants, agents, and the sites we scan.',
    html: `
<h2>Tenant isolation</h2>
<p>Built on the mcp_plexus multi-tenant pattern: every workspace gets isolated keys, scoped tokens, and a dedicated subdomain on <code>mcp.agentrank.io</code>.</p>
<h2>Scan ethics</h2>
<p>Public scans only fetch unauthenticated, robots.txt-allowed paths. We identify ourselves as <code>AgentRank-Bot/1.0</code> and respect <code>Crawl-Delay</code>.</p>
<h2>Data retention</h2>
<p>Public scans: indefinite (used for leaderboard). Authenticated scans: 13 months, deletable on request. Auth tokens: never logged, encrypted at rest, dropped from memory after each call.</p>
<h2>Compliance</h2>
<p>SOC 2 Type II annually. ISO 27001 in progress. GDPR DPA available on request. FedRAMP Moderate path planned for 2027.</p>`
  },
  'agent-api': {
    title: 'Agent API reference',
    section: 'For agent builders',
    summary: 'A drop-in REST + JSON-RPC API designed for autonomous agents.',
    html: `
<h2>Auth</h2>
<p>Bearer tokens or OAuth 2.1 + PKCE with dynamic client registration at <code>/.well-known/oauth-authorization-server</code>.</p>
<h2>Endpoints</h2>
<pre><code>GET  /api/scan?url=...        # Run a scan, returns full ScanResult JSON
POST /api/scan { url }
GET  /api/leaderboard?limit=N
GET  /api/badge?host=...      # Returns SVG
POST /api/mcp                 # JSON-RPC 2.0
GET  /api/mcp                 # Manifest
POST /api/payments/charge     # PayMCP gateway
</code></pre>
<h2>Rate limits</h2>
<p>Free: 30 scans / hour / IP. Pro: 1,000. Business: 10,000. Enterprise: custom. Always check <code>X-RateLimit-Remaining</code> and <code>Retry-After</code> headers.</p>`
  }
};
