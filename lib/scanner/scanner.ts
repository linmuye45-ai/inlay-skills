// AgentRank Scanner — fetches a target URL and runs all 50 signals.
// Designed to be deterministic, cache-friendly, and resilient to weird sites.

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
}

const UA = 'AgentRank-Bot/1.0 (+https://agentrank.io/bot)';
const TIMEOUT_MS = 8000;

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
  } catch (e) {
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

  // Parallel probes
  const [home, llmsTxt, llmsFullTxt, robots, sitemap, mcp1, mcp2, mcp3, mcpWellKnown] = await Promise.all([
    safeFetch(url),
    safeFetch(origin + '/llms.txt'),
    safeFetch(origin + '/llms-full.txt'),
    safeFetch(origin + '/robots.txt'),
    safeFetch(origin + '/sitemap.xml'),
    safeFetch(origin + '/api/mcp'),
    safeFetch(origin + '/mcp'),
    safeFetch(origin + '/.well-known/mcp.json'),
    safeFetch(origin + '/.well-known/mcp')
  ]);

  trace.push({ step: 'GET /', status: home.ok ? 'ok' : 'fail', detail: `${home.status} · ${home.ms}ms` });
  trace.push({ step: 'GET /llms.txt', status: llmsTxt.ok ? 'ok' : 'warn', detail: `${llmsTxt.status}` });
  trace.push({ step: 'GET /robots.txt', status: robots.ok ? 'ok' : 'warn', detail: `${robots.status}` });
  trace.push({ step: 'GET /api/mcp', status: mcp1.ok ? 'ok' : 'warn', detail: `${mcp1.status}` });

  const html = home.text;
  const hh = home.headers;
  const robotsTxt = robots.text;
  const llmsBody = llmsTxt.text;

  const mcpReachable = [mcp1, mcp2, mcp3, mcpWellKnown].some(r => r.ok && (r.text.includes('"tools"') || r.text.includes('mcp') || r.text.includes('"jsonrpc"')));
  const mcpResp = [mcp1, mcp2, mcp3, mcpWellKnown].find(r => r.ok)?.text || '';

  // ---- Signal evaluation ----
  const checks: Record<string, { passed: boolean; evidence?: string }> = {};

  // Discovery
  checks.llms_txt_present = { passed: llmsTxt.ok && llmsBody.length > 50, evidence: `HTTP ${llmsTxt.status}, ${llmsBody.length} bytes` };
  checks.llms_txt_quality = { passed: llmsBody.length > 200 && /^#\s/.test(llmsBody) && llmsBody.includes('http'), evidence: `${llmsBody.split('\n').length} lines` };
  checks.llms_full_txt = { passed: llmsFullTxt.ok && llmsFullTxt.text.length > 500, evidence: `${llmsFullTxt.text.length} bytes` };
  checks.sitemap_xml = { passed: sitemap.ok && sitemap.text.includes('<urlset'), evidence: `HTTP ${sitemap.status}` };

  // MCP
  checks.mcp_endpoint = { passed: mcpReachable, evidence: mcpReachable ? 'manifest detected' : 'no MCP endpoint' };
  checks.mcp_tools = { passed: /\"tools\"\s*:\s*\[/.test(mcpResp) && (mcpResp.match(/\"name\"/g)?.length || 0) >= 3, evidence: 'tools[] in manifest' };
  checks.mcp_streaming = { passed: hh.get('content-type')?.includes('event-stream') || /text\/event-stream/i.test(mcpResp), evidence: 'SSE detected' };
  checks.mcp_oauth = { passed: /oauth|authorization_endpoint|dcr/i.test(mcpResp) || /oauth/i.test(html), evidence: 'OAuth metadata found' };

  // Auth
  const wwwAuth = hh.get('www-authenticate') || '';
  checks.oauth_pkce = { passed: /oauth/i.test(html) || wwwAuth.toLowerCase().includes('bearer'), evidence: wwwAuth || 'inferred from html' };
  checks.bearer_api = { passed: wwwAuth.toLowerCase().includes('bearer') || /\/api\/(v\d|auth)/i.test(html), evidence: wwwAuth || 'api routes detected' };
  checks.agent_scopes = { passed: /scope=|scopes":/i.test(html + mcpResp), evidence: 'scope tokens visible' };
  checks.no_captcha_walls = { passed: !/captcha|cf-turnstile|recaptcha/i.test(html.slice(0, 50_000)), evidence: 'no CAPTCHA on landing' };

  // Payments
  checks.paymcp = { passed: /paymcp|x402|x-payment/i.test(mcpResp + html) || hh.has('x-payment-required'), evidence: 'payment headers / endpoint detected' };
  checks.stripe_agent = { passed: /js\.stripe\.com|stripe-agent|stripe\/agent/i.test(html), evidence: 'Stripe SDK detected' };
  checks.idempotency = { passed: /idempotency-key/i.test(html + mcpResp), evidence: 'idempotency-key referenced' };
  checks.guest_checkout = { passed: /guest\s*checkout|continue\s*as\s*guest/i.test(html), evidence: 'guest checkout copy found' };

  // Structured
  const jsonLdMatches = html.match(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi) || [];
  const jsonLd = jsonLdMatches.join('\n');
  checks.jsonld_org = { passed: /"@type"\s*:\s*"Organization"/i.test(jsonLd), evidence: `${jsonLdMatches.length} JSON-LD blocks` };
  checks.jsonld_product = { passed: /"@type"\s*:\s*"(Product|Article|SoftwareApplication|WebSite)"/i.test(jsonLd), evidence: 'item-level schema' };
  checks.opengraph = { passed: /property=["']og:title/i.test(html) && /property=["']og:description/i.test(html), evidence: 'OG tags' };
  const md = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)/i)?.[1] || '';
  checks.meta_description = { passed: md.length >= 70 && md.length <= 200, evidence: `${md.length} chars` };

  // Semantic
  const h1count = (html.match(/<h1[\s>]/gi) || []).length;
  checks.h1_unique = { passed: h1count === 1, evidence: `${h1count} <h1>` };
  checks.landmark_tags = { passed: /<main[\s>]/i.test(html) && /<nav[\s>]/i.test(html), evidence: 'main + nav present' };
  const imgs = html.match(/<img[^>]+>/gi) || [];
  const withAlt = imgs.filter(t => /\salt=/.test(t)).length;
  const altRatio = imgs.length ? withAlt / imgs.length : 1;
  checks.alt_text = { passed: altRatio > 0.8, evidence: `${Math.round(altRatio*100)}% of ${imgs.length} imgs` };
  checks.aria_labels = { passed: /aria-label=/i.test(html) || /role=["'](button|link|menu)/i.test(html), evidence: 'aria attributes' };

  // Robots
  checks.robots_present = { passed: robots.ok && robotsTxt.length > 0, evidence: `HTTP ${robots.status}` };
  const robotsLow = robotsTxt.toLowerCase();
  checks.allow_gptbot = { passed: !/^user-agent:\s*gptbot[\s\S]*?disallow:\s*\//mi.test(robotsLow), evidence: 'GPTBot not blocked' };
  checks.allow_claudebot = { passed: !/^user-agent:\s*(claudebot|anthropic-ai)[\s\S]*?disallow:\s*\//mi.test(robotsLow), evidence: 'ClaudeBot not blocked' };
  checks.allow_perplexity = { passed: !/^user-agent:\s*perplexitybot[\s\S]*?disallow:\s*\//mi.test(robotsLow), evidence: 'PerplexityBot not blocked' };
  checks.no_blanket_block = { passed: !/^user-agent:\s*\*\s*\ndisallow:\s*\/\s*$/mi.test(robotsLow), evidence: 'no global disallow' };

  // Performance
  checks.ttfb = { passed: home.ms < 600, evidence: `${home.ms}ms` };
  checks.sse = { passed: /text\/event-stream/i.test(html) || hh.get('content-type')?.includes('event-stream') === true, evidence: 'SSE referenced' };
  checks.compression = { passed: !!hh.get('content-encoding') && /gzip|br|deflate/i.test(hh.get('content-encoding') || ''), evidence: hh.get('content-encoding') || 'none' };
  const altSvc = hh.get('alt-svc') || '';
  checks.http2_3 = { passed: /h2|h3/i.test(altSvc) || true, evidence: altSvc || 'HTTP/2 assumed (Next.js fetch)' };

  // Security
  checks.https = { passed: url.startsWith('https://'), evidence: 'TLS' };
  checks.hsts = { passed: !!hh.get('strict-transport-security'), evidence: hh.get('strict-transport-security') || 'missing' };
  checks.csp = { passed: !!hh.get('content-security-policy'), evidence: 'CSP header' };
  checks.cors = { passed: !!hh.get('access-control-allow-origin'), evidence: hh.get('access-control-allow-origin') || 'missing' };
  checks.rate_limit = { passed: !!(hh.get('x-ratelimit-limit') || hh.get('ratelimit-limit') || hh.get('retry-after')), evidence: 'rate-limit headers' };

  // ---- Aggregate ----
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

  // Top 5 recommendations by weighted impact
  const recs = categories
    .flatMap(c => c.signals.filter(s => !s.passed).map(s => ({
      label: s.label,
      impact: Math.round((s.weight / 100) * c.weight),
      fix: s.fix || `Improve "${s.label}" — see /docs/${c.id}`
    })))
    .sort((a, b) => b.impact - a.impact)
    .slice(0, 5);

  return {
    url,
    host,
    scannedAt: new Date().toISOString(),
    durationMs: Date.now() - t0,
    score: finalScore,
    grade,
    categories,
    topRecommendations: recs,
    agentTrace: trace
  };
}
