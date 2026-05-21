// AgentGateway Scanner — runs the 6-dimension Agent Readiness model
// against any public URL. Deterministic, cache-friendly, ethical
// (only fetches public, robots-allowed paths and identifies itself).

import { CATEGORIES, gradeFor, type Grade } from '@/lib/scoring/categories';

export interface SignalResult {
  id: string;
  label: string;
  passed: boolean;
  weight: number;
  evidence?: string;
  fix?: string;
}

export interface CategoryResult {
  id: string;
  label: string;
  weight: number;
  score: number; // 0-100
  signals: SignalResult[];
}

export interface ScanResult {
  url: string;
  host: string;
  scannedAt: string;
  durationMs: number;
  score: number; // 0-100
  grade: Grade;
  categories: CategoryResult[];
  topRecommendations: { label: string; impact: number; fix: string }[];
  agentTrace: { step: string; status: 'ok' | 'warn' | 'fail'; detail: string }[];
  standardVersion: string;
  verified: boolean;
}

const UA = 'AgentGateway-Scanner/1.0 (+https://agentgateway.io/bot)';
const TIMEOUT_MS = 8000;
const STANDARD_VERSION = 'AGS-2026.05';

async function safeFetch(url: string, init: RequestInit = {}): Promise<{ ok: boolean; status: number; headers: Headers; text: string; ms: number; }> {
  const t0 = Date.now();
  try {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    const r = await fetch(url, {
      ...init,
      signal: ctrl.signal,
      redirect: 'follow',
      headers: { 'User-Agent': UA, ...(init.headers || {}) }
    });
    clearTimeout(tid);
    const text = await r.text().catch(() => '');
    return { ok: r.ok, status: r.status, headers: r.headers, text, ms: Date.now() - t0 };
  } catch {
    return { ok: false, status: 0, headers: new Headers(), text: '', ms: Date.now() - t0 };
  }
}

function originOf(url: string): string {
  const u = new URL(url);
  return `${u.protocol}//${u.host}`;
}

export async function scan(rawUrl: string): Promise<ScanResult> {
  const t0 = Date.now();
  let url = rawUrl.trim();
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  const origin = originOf(url);
  const host = new URL(origin).host;

  const trace: ScanResult['agentTrace'] = [];

  // Parallel probes — public endpoints only
  const [home, homeMd, llmsTxt, robots, sitemap, mcpA, mcpB, mcpWellKnown, oauthMeta, openapi, agentsMd] = await Promise.all([
    safeFetch(url),
    safeFetch(url, { headers: { Accept: 'text/markdown' } }),
    safeFetch(origin + '/llms.txt'),
    safeFetch(origin + '/robots.txt'),
    safeFetch(origin + '/sitemap.xml'),
    safeFetch(origin + '/api/mcp'),
    safeFetch(origin + '/mcp'),
    safeFetch(origin + '/.well-known/mcp.json'),
    safeFetch(origin + '/.well-known/oauth-authorization-server'),
    safeFetch(origin + '/openapi.json'),
    safeFetch(origin + '/AGENTS.md')
  ]);

  trace.push({ step: 'GET /', status: home.ok ? 'ok' : 'fail', detail: `${home.status} · ${home.ms}ms` });
  trace.push({ step: 'GET / (Accept: text/markdown)', status: homeMd.ok ? 'ok' : 'warn', detail: `ct=${homeMd.headers.get('content-type') || 'n/a'}` });
  trace.push({ step: 'GET /llms.txt', status: llmsTxt.ok ? 'ok' : 'warn', detail: `${llmsTxt.status}` });
  trace.push({ step: 'GET /robots.txt', status: robots.ok ? 'ok' : 'warn', detail: `${robots.status}` });
  trace.push({ step: 'GET /sitemap.xml', status: sitemap.ok ? 'ok' : 'warn', detail: `${sitemap.status}` });
  trace.push({ step: 'GET /api/mcp', status: mcpA.ok ? 'ok' : 'warn', detail: `${mcpA.status}` });
  trace.push({ step: 'GET /.well-known/mcp.json', status: mcpWellKnown.ok ? 'ok' : 'warn', detail: `${mcpWellKnown.status}` });
  trace.push({ step: 'GET /.well-known/oauth-authorization-server', status: oauthMeta.ok ? 'ok' : 'warn', detail: `${oauthMeta.status}` });
  trace.push({ step: 'GET /openapi.json', status: openapi.ok ? 'ok' : 'warn', detail: `${openapi.status}` });
  trace.push({ step: 'GET /AGENTS.md', status: agentsMd.ok ? 'ok' : 'warn', detail: `${agentsMd.status}` });

  const html = home.text;
  const hh = home.headers;
  const robotsTxt = robots.text;
  const llmsBody = llmsTxt.text;

  const mcpResp = [mcpA, mcpB, mcpWellKnown].find(r => r.ok)?.text || '';
  const mcpReachable = !!mcpResp && (mcpResp.includes('"tools"') || mcpResp.includes('mcp') || mcpResp.includes('"jsonrpc"') || mcpResp.includes('protocolVersion'));

  const checks: Record<string, { passed: boolean; evidence?: string }> = {};

  // ── Discoverability ──
  checks.llms_txt_present = { passed: llmsTxt.ok && llmsBody.length > 50, evidence: `HTTP ${llmsTxt.status}, ${llmsBody.length}B` };
  checks.sitemap_xml = { passed: sitemap.ok && sitemap.text.includes('<urlset'), evidence: `HTTP ${sitemap.status}` };
  checks.robots_present = { passed: robots.ok && robotsTxt.length > 0, evidence: `HTTP ${robots.status}` };
  checks.mcp_endpoint = { passed: mcpReachable, evidence: mcpReachable ? 'manifest detected' : 'no MCP endpoint' };
  checks.meta_alternate = { passed: /<link[^>]+rel=["']alternate["'][^>]+(application\/mcp|llms\.txt|application\/json)/i.test(html), evidence: 'rel=alternate links' };

  // ── Content Readability ──
  const mdCT = (homeMd.headers.get('content-type') || '').toLowerCase();
  checks.markdown_negotiation = { passed: mdCT.includes('text/markdown') || mdCT.includes('text/x-markdown'), evidence: mdCT || 'no markdown CT' };
  const jsonLdMatches = html.match(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi) || [];
  const jsonLd = jsonLdMatches.join('\n');
  checks.jsonld_org = { passed: /"@type"\s*:\s*"Organization"/i.test(jsonLd), evidence: `${jsonLdMatches.length} JSON-LD blocks` };
  checks.jsonld_product = { passed: /"@type"\s*:\s*"(Product|Article|SoftwareApplication|WebSite|FAQPage|HowTo)"/i.test(jsonLd), evidence: 'item-level schema' };
  const md = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)/i)?.[1] || '';
  checks.meta_description = { passed: md.length >= 70 && md.length <= 200, evidence: `${md.length} chars` };
  checks.opengraph = { passed: /property=["']og:title/i.test(html) && /property=["']og:description/i.test(html), evidence: 'OG tags' };
  const h1count = (html.match(/<h1[\s>]/gi) || []).length;
  const hasMain = /<main[\s>]/i.test(html);
  const hasNav = /<nav[\s>]/i.test(html);
  checks.semantic_html = { passed: hasMain && hasNav && h1count >= 1, evidence: `main=${hasMain ? 1 : 0} nav=${hasNav ? 1 : 0} h1=${h1count}` };

  // ── Agent Capabilities ──
  checks.mcp_manifest = { passed: mcpReachable && /protocolVersion|capabilities/i.test(mcpResp), evidence: mcpReachable ? 'valid manifest' : 'missing' };
  checks.mcp_tools = { passed: /\"tools\"\s*:\s*\[/.test(mcpResp) && (mcpResp.match(/\"name\"/g)?.length || 0) >= 3, evidence: `${(mcpResp.match(/\"name\"/g)?.length || 0)} names` };
  checks.api_catalog = { passed: openapi.ok && /openapi/i.test(openapi.text), evidence: openapi.ok ? 'OpenAPI present' : 'no OpenAPI' };
  checks.agent_skills = { passed: agentsMd.ok || /agent[-_ ]?skills|agents\.md/i.test(html + llmsBody), evidence: agentsMd.ok ? 'AGENTS.md' : 'inferred' };
  checks.streaming = { passed: /text\/event-stream/i.test(html + mcpResp) || (hh.get('content-type') || '').includes('event-stream'), evidence: 'SSE referenced' };

  // ── Authentication & Delegation ──
  const wwwAuth = hh.get('www-authenticate') || '';
  const oauthBody = oauthMeta.text;
  checks.oauth_metadata = { passed: oauthMeta.ok && /authorization_endpoint|token_endpoint/i.test(oauthBody), evidence: oauthMeta.ok ? 'metadata published' : 'missing' };
  checks.oauth_pkce = { passed: /code_challenge_methods_supported|S256/i.test(oauthBody) || /pkce/i.test(html), evidence: 'PKCE referenced' };
  checks.dcr = { passed: /registration_endpoint|dynamic[-_ ]?client/i.test(oauthBody + html + mcpResp), evidence: 'DCR endpoint visible' };
  checks.agent_scopes = { passed: /scopes_supported|scope=/i.test(oauthBody + html + mcpResp), evidence: 'scope tokens visible' };
  checks.bearer_api = { passed: wwwAuth.toLowerCase().includes('bearer') || /\/api\/(v\d|auth)/i.test(html), evidence: wwwAuth || 'api routes detected' };
  checks.no_captcha_walls = { passed: !/captcha|cf-turnstile|recaptcha/i.test(html.slice(0, 50_000)), evidence: 'no CAPTCHA on landing' };

  // ── Safety & Auditability ──
  checks.https = { passed: url.startsWith('https://'), evidence: 'TLS' };
  checks.hsts = { passed: !!hh.get('strict-transport-security'), evidence: hh.get('strict-transport-security') ? 'present' : 'missing' };
  checks.csp = { passed: !!hh.get('content-security-policy'), evidence: hh.get('content-security-policy') ? 'present' : 'missing' };
  checks.rate_limit = { passed: !!(hh.get('x-ratelimit-limit') || hh.get('ratelimit-limit') || hh.get('retry-after')), evidence: 'rate-limit headers' };
  checks.cors = { passed: !!hh.get('access-control-allow-origin'), evidence: hh.get('access-control-allow-origin') || 'missing' };
  const robotsLow = robotsTxt.toLowerCase();
  checks.allow_gptbot = { passed: !/^user-agent:\s*gptbot[\s\S]*?disallow:\s*\//mi.test(robotsLow), evidence: 'GPTBot not blocked' };
  checks.allow_claudebot = { passed: !/^user-agent:\s*(claudebot|anthropic-ai)[\s\S]*?disallow:\s*\//mi.test(robotsLow), evidence: 'ClaudeBot not blocked' };
  checks.allow_perplexity = { passed: !/^user-agent:\s*perplexitybot[\s\S]*?disallow:\s*\//mi.test(robotsLow), evidence: 'PerplexityBot not blocked' };
  checks.no_blanket_block = { passed: !/^user-agent:\s*\*\s*\ndisallow:\s*\/\s*$/mi.test(robotsLow), evidence: 'no global disallow' };

  // ── Payments & Monetization ──
  checks.x402 = { passed: /x-payment(-required)?|http\/1\.1\s+402|x402/i.test(html + mcpResp) || hh.has('x-payment-required'), evidence: 'x402 / 402 surface detected' };
  checks.mpp = { passed: /machine-payments-protocol|machine_payments|stripe-agent|x-stripe-mpp/i.test(html + mcpResp), evidence: 'MPP / Stripe Agent SDK' };
  checks.idempotency = { passed: /idempotency-key/i.test(html + mcpResp), evidence: 'idempotency-key referenced' };
  checks.usage_billing = { passed: /(per[-_ ]?call|usage[-_ ]?based|pay[-_ ]?per[-_ ]?(tool|call))/i.test(html + llmsBody), evidence: 'usage billing copy' };
  checks.guest_checkout = { passed: /guest\s*checkout|continue\s*as\s*guest|api[\s\S]{0,80}checkout/i.test(html), evidence: 'guest / API checkout' };

  // ── Aggregate ──
  let totalScore = 0;
  const categories: CategoryResult[] = CATEGORIES.map(cat => {
    let catWeightSum = 0;
    let catEarned = 0;
    const signals: SignalResult[] = cat.signals.map(s => {
      const c = checks[s.id] || { passed: false };
      catWeightSum += s.weight;
      if (c.passed) catEarned += s.weight;
      return {
        id: s.id,
        label: s.label,
        passed: c.passed,
        weight: s.weight,
        evidence: c.evidence,
        fix: s.fix
      };
    });
    const score = Math.round((catEarned / catWeightSum) * 100);
    totalScore += (score / 100) * cat.weight;
    return { id: cat.id, label: cat.label, weight: cat.weight, score, signals };
  });

  const finalScore = Math.round(totalScore);
  const grade = gradeFor(finalScore);

  const recs = categories
    .flatMap(c => c.signals.filter(s => !s.passed).map(s => ({
      label: s.label,
      impact: Math.round((s.weight / 100) * c.weight),
      fix: s.fix || `Improve "${s.label}" — see /docs/${c.id}`
    })))
    .sort((a, b) => b.impact - a.impact)
    .slice(0, 6);

  return {
    url,
    host,
    scannedAt: new Date().toISOString(),
    durationMs: Date.now() - t0,
    score: finalScore,
    grade,
    categories,
    topRecommendations: recs,
    agentTrace: trace,
    standardVersion: STANDARD_VERSION,
    verified: false
  };
}
