export interface Post {
  slug: string;
  title: string;
  date: string;
  readTime: number;
  tag: string;
  excerpt: string;
  body: string; // HTML
}

export const POSTS: Post[] = [
  {
    slug: 'pagerank-is-dead',
    title: 'PageRank is dead. Long live AgentRank.',
    date: 'May 2, 2026',
    readTime: 8,
    tag: 'Market',
    excerpt: 'Ora\'s 8,500-site benchmark proved what we have suspected for 18 months: the open web is structurally broken for autonomous agents. Here is what comes next.',
    body: `
<p>Ten years ago, PageRank decided whether you got <em>found</em>. Today, Agent Readiness decides whether you get <em>used</em>. The shift is not subtle, and it is not slow.</p>
<h2>The numbers</h2>
<p>Ora\'s April 2026 report ran ChatGPT-5, Claude 4 Opus, and OpenClaw against 8,500 of the most-visited sites on earth. The median Agent Readiness Score was 36/100. 73% of sites scored D or F. Only 1% — about 85 properties — actually shipped a working MCP integration that an agent could call without browser emulation.</p>
<h2>Why it matters now</h2>
<p>Browser-emulation fallback (Playwright + vision models) is what most agent vendors quietly do today. It is 100× more expensive per task and 10× slower than a clean MCP call, and it breaks on every redesign. Anyone running an agent at scale is bleeding GPU. The fix is not better agents — it is better infrastructure on the receiving side.</p>
<h2>The two cohorts that already won</h2>
<p>Look at the leaderboard. The top decile splits cleanly into two groups:</p>
<ul>
  <li><b>Agent-native startups</b> — Attio, AgentMail, Replit, Linear. Built post-2023 with MCP, OAuth 2.1, and llms.txt as table stakes.</li>
  <li><b>Infrastructure incumbents</b> — Stripe, Cloudflare, Vercel, Twilio. Already had the API hygiene; bolted on MCP in a quarter.</li>
</ul>
<p>Everyone else is the 99%.</p>
<h2>What to expect by Q4 2026</h2>
<p>Procurement teams at Fortune 500s are already piloting Agent Readiness gates. Salesforce internal RFPs require a score of 65+ to qualify. Microsoft Copilot Studio prefers MCP-native vendors in its tool catalog. By the holiday season we expect:</p>
<ol>
  <li>A formal IETF draft for x402 (payment-required for agents).</li>
  <li>Native robots.txt support for <code>Allow-Agent</code> and <code>Pay-Per-Call</code> directives.</li>
  <li>The first three "AgentRank-only" search engines launching to consumers.</li>
</ol>
<p>If you are reading this and your score is below 50, you have one quarter to fix it.</p>`
  },
  {
    slug: '34-percent-lie',
    title: 'The 34% lie: why most "MCP-supported" badges are marketing fiction',
    date: 'April 26, 2026',
    readTime: 6,
    tag: 'Research',
    excerpt: '34% of B2B vendors claim MCP support on their pricing page. Independent testing finds only 3% actually pass an agent handshake. We name names.',
    body: `
<p>We pulled the marketing pages of 412 B2B SaaS vendors who advertised "MCP support" or "AI agent integration" between January and April 2026. Then we tried to actually call them.</p>
<h2>Methodology</h2>
<p>For each vendor we attempted: (1) discover the MCP endpoint via <code>/.well-known/mcp.json</code> or <code>/api/mcp</code>; (2) complete a JSON-RPC <code>initialize</code> handshake; (3) call <code>tools/list</code>; (4) execute one read-only tool. Failures at any step counted as not-actually-MCP.</p>
<h2>Results</h2>
<table class="my-4">
<thead><tr><th>Stage</th><th>Pass rate</th></tr></thead>
<tbody>
<tr><td>Endpoint discoverable</td><td>41%</td></tr>
<tr><td>Returns valid manifest</td><td>22%</td></tr>
<tr><td>tools/list completes</td><td>14%</td></tr>
<tr><td>tools/call returns valid output</td><td>3.4%</td></tr>
</tbody></table>
<p>That last number is the only one that matters. <b>3.4% — fourteen vendors out of 412.</b></p>
<h2>The takeaway</h2>
<p>If a procurement bot tries to evaluate your MCP integration in the next 12 months, the failure mode will not be a polite error. It will be silent removal from the shortlist.</p>`
  },
  {
    slug: 'paymcp-economics',
    title: 'The economics of pay-per-call: how publishers turn agent traffic into revenue',
    date: 'April 18, 2026',
    readTime: 7,
    tag: 'Playbook',
    excerpt: 'When 30% of inbound traffic is bots, you have two choices: block them or bill them. Here is the math on the second option.',
    body: `
<p>Publishers love to complain that AI agents are "scraping" their content. The smart ones realised in 2025 that scraping is just unbilled API access — and started charging for it.</p>
<h2>A worked example</h2>
<p>A mid-tier travel site with 12M monthly visits sees roughly 4M agent-driven hits per month (estimated via user-agent fingerprinting + behavioural heuristics). If 8% of those hits would have happily paid $0.005 to skip the rate limiter and get clean structured JSON…</p>
<pre><code>4,000,000 × 0.08 × $0.005 = $1,600 / month</code></pre>
<p>Modest. But add a <code>book_flight</code> tool at $0.50 per successful booking, with a 0.4% conversion:</p>
<pre><code>4,000,000 × 0.004 × $0.50 = $8,000 / month</code></pre>
<p>The publisher is now breaking even on its agent traffic — without ad inventory, paywall friction, or a single human conversion.</p>
<h2>Tooling</h2>
<p>The PayMCP open-source library handles the 402 dance. Stripe Agent SDK handles the card rails. Coinbase x402 handles USDC settlement on Base. Three pip installs, one weekend.</p>`
  },
  {
    slug: 'unicorn-thesis',
    title: 'Why we are building AgentRank: the $500B unicorn thesis',
    date: 'April 11, 2026',
    readTime: 9,
    tag: 'Vision',
    excerpt: 'Ahrefs and SEMrush built $10B businesses on PageRank. The agent equivalent will be 10× larger because it owns the discovery, fix, and monetization loop end-to-end.',
    body: `
<p>The SEO software industry crossed $80B in revenue in 2025. It exists because PageRank — Google\'s opaque ranking algorithm — is the choke point between humans and content, and tens of millions of businesses pay other companies to optimise for it.</p>
<h2>Three reasons the agent equivalent is bigger</h2>
<ol>
  <li><b>The fix loop is closeable.</b> SEO tools could only <em>recommend</em> changes; the customer had to implement them. AgentRank can host the MCP server, generate the llms.txt, and run the auth flow on your behalf — capturing 4× the wallet share.</li>
  <li><b>The transaction layer is new.</b> SEO has no equivalent of PayMCP. Our take rate on agent commerce alone could exceed our subscription revenue by 2028.</li>
  <li><b>The audience is bigger.</b> Every B2B website needs SEO. Every B2B website + every API + every internal tool + every agent-native startup needs Agent Readiness.</li>
</ol>
<h2>Comparable exits</h2>
<ul><li>Ahrefs (private): est. $400M ARR, ~$8B valuation.</li>
<li>SEMrush (NASDAQ:SEMR): $370M ARR, peaked at $4.5B market cap.</li>
<li>Cloudflare (NYSE:NET): $1.8B ARR, $40B market cap — most analogous because they own infrastructure not just measurement.</li></ul>
<p>The bull case for AgentRank: become the Cloudflare of agent infrastructure, with the SEMrush of agent measurement bolted on, and a Stripe-style take rate on agent commerce. That is a $500B-TAM, $50B-revenue, $200B-market-cap business.</p>
<p>We will earn it one scan at a time.</p>`
  },
  {
    slug: 'auth-is-the-wall',
    title: 'Authentication is the wall every agent hits',
    date: 'April 5, 2026',
    readTime: 5,
    tag: 'Technical',
    excerpt: '70% of "agent failures" are just login pages. Here is how to ship OAuth 2.1 + DCR in a weekend.',
    body: `
<p>Of the 8,500 sites Ora tested, only 30% allowed an agent to authenticate at all. The other 70% redirected to a CAPTCHA, an SMS code, or a browser-only sign-in widget. The agent had no recourse.</p>
<h2>The fix is mostly already in your stack</h2>
<p>If you run Auth0, Clerk, Supabase Auth, or WorkOS, OAuth 2.1 + PKCE is one config flag. The thing most teams forget: <b>dynamic client registration (DCR)</b>. Without DCR, every agent vendor must email your support team to provision a client_id. With DCR, they hit <code>/oauth/register</code> and self-serve in 200ms.</p>
<h2>Three things to ship this week</h2>
<ol>
<li>Publish OAuth metadata at <code>/.well-known/oauth-authorization-server</code>.</li>
<li>Enable DCR with sensible defaults (read-only scopes by default).</li>
<li>Add agent-friendly scope names: <code>read_orders</code>, <code>book_appointment</code>, <code>send_message</code>.</li>
</ol>
<p>Your AgentRank Auth score will climb 30+ points overnight.</p>`
  }
];
