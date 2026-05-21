'use client';
import { useEffect, useState } from 'react';
import {
  Search, Loader2, CheckCircle2, XCircle, AlertTriangle, Download, Copy, Share2,
  ArrowRight, Zap, Bot, Wrench, Server, KeyRound, DollarSign, FileText, Globe2,
  ShieldCheck, Eye, GitPullRequest, TrendingUp
} from 'lucide-react';
import Link from 'next/link';
import { BRAND } from '@/lib/brand';

interface ScanResult {
  url: string;
  host: string;
  scannedAt: string;
  durationMs: number;
  score: number;
  grade: string;
  categories: any[];
  topRecommendations: { label: string; impact: number; fix: string }[];
  agentTrace: { step: string; status: 'ok' | 'warn' | 'fail'; detail: string }[];
  standardVersion: string;
  verified: boolean;
}

const SCAN_STEPS = [
  'Resolving DNS…',
  'Fetching homepage…',
  'Probing /llms.txt …',
  'Probing /sitemap.xml + /robots.txt …',
  'Probing MCP discovery endpoints…',
  'Probing OAuth metadata…',
  'Probing OpenAPI / AGENTS.md …',
  'Negotiating Markdown content type…',
  'Parsing JSON-LD schemas…',
  'Inspecting auth / safety headers…',
  'Detecting payment surfaces (x402, MPP)…',
  `Computing AGS-${new Date().getFullYear()} score…`
];

export default function ScanClient({ initialUrl }: { initialUrl: string }) {
  const [url, setUrl] = useState(initialUrl);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (initialUrl) runScan(initialUrl);
    // eslint-disable-next-line
  }, [initialUrl]);

  const runScan = async (target: string) => {
    setRunning(true); setError(''); setResult(null); setProgress(0); setStep(0);
    let tgt = target.trim();
    if (!tgt) { setRunning(false); return; }
    if (!/^https?:\/\//i.test(tgt)) tgt = 'https://' + tgt;

    const progressTimer = setInterval(() => {
      setProgress(p => {
        const next = Math.min(p + Math.random() * 10, 92);
        setStep(Math.min(SCAN_STEPS.length - 1, Math.floor(next / (100 / SCAN_STEPS.length))));
        return next;
      });
    }, 320);

    try {
      const r = await fetch(`/api/scan?url=${encodeURIComponent(tgt)}`);
      const data = await r.json();
      clearInterval(progressTimer);
      setProgress(100);
      setStep(SCAN_STEPS.length - 1);
      if (!r.ok) throw new Error(data.error || 'Scan failed');
      setTimeout(() => setResult(data), 350);
    } catch (e: any) {
      clearInterval(progressTimer);
      setError(e.message);
    } finally {
      setTimeout(() => setRunning(false), 400);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      const params = new URLSearchParams({ url: url.trim() });
      window.history.replaceState(null, '', `/scan?${params.toString()}`);
      runScan(url);
    }
  };

  return (
    <div>
      <div className="text-center mb-8">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">
          AgentRank Score · standard {BRAND.standardVersion}
        </div>
        <h1 className="text-3xl md:text-5xl font-bold mb-3">Can AI agents actually use your site?</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">
          A free, public, anonymous scan. We identify ourselves as{' '}
          <code className="font-mono text-brand-400">AgentGateway-Scanner/1.0</code> and only fetch
          public, robots-allowed paths. The scan returns a score, the failure reasons, and the exact next
          actions to fix each one.
        </p>
      </div>

      <form onSubmit={submit} className="max-w-2xl mx-auto mb-6">
        <div className="flex items-center glass rounded-2xl p-1.5 border border-white/10 focus-within:border-brand-400/50">
          <Search className="w-5 h-5 text-ink-400 ml-4" />
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="example.com"
            className="flex-1 bg-transparent px-3 py-3 focus:outline-none placeholder:text-ink-500"
          />
          <button type="submit" disabled={running} className="btn btn-primary disabled:opacity-50">
            {running ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Scan'}
          </button>
        </div>
        <div className="text-[11px] text-ink-500 mt-2 text-center">
          Public scan. Authenticated scans of logged-in flows are available on{' '}
          <Link href="/pricing" className="underline">Pro and above</Link>.
        </div>
      </form>

      {error && (
        <div className="max-w-2xl mx-auto p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" /> {error}
        </div>
      )}

      {running && !result && (
        <div className="max-w-2xl mx-auto card">
          <div className="flex items-center gap-3 mb-4">
            <Loader2 className="w-5 h-5 animate-spin text-brand-400" />
            <span className="font-mono text-sm text-ink-300">{SCAN_STEPS[step]}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-400 to-cyan-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-1.5 text-xs font-mono">
            {SCAN_STEPS.map((s, i) => (
              <div
                key={i}
                className={`flex items-center gap-1.5 ${i <= step ? 'text-brand-400' : 'text-ink-600'}`}
              >
                {i < step ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : i === step ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <span className="w-3 h-3 rounded-full border border-current" />
                )}
                {s}
              </div>
            ))}
          </div>
        </div>
      )}

      {result && <ResultView result={result} />}
    </div>
  );
}

/* ============================================================================
 * Result view — conversion-first redesign.
 * Every block answers a business question and ends in a specific action button.
 * ========================================================================== */

function ResultView({ result }: { result: ScanResult }) {
  const { score, grade, host, durationMs, categories, topRecommendations, agentTrace, standardVersion, verified } = result;
  const gradeTone = grade.startsWith('A') ? 'emerald' : grade === 'B' ? 'lime' : grade === 'C' ? 'yellow' : grade === 'D' ? 'orange' : 'red';

  // Map low-scoring categories to plain-English business consequences + next actions.
  const findings = buildFindings(categories);

  const copyBadge = () => {
    const md = `[![Agent Readiness ${grade} ${score}/100](https://agentgateway.io/api/badge?host=${host})](https://agentgateway.io/scan?url=https://${host})`;
    navigator.clipboard.writeText(md);
    alert('Badge markdown copied to clipboard.');
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `agentgateway-${host}.json`;
    a.click();
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* HERO RESULT ============================================== */}
      <div className="card glow text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="relative">
          <div className="text-xs font-mono text-ink-400 mb-2 flex flex-wrap items-center justify-center gap-3">
            <span>SCAN COMPLETE · {durationMs}ms</span>
            <span>·</span>
            <span>{new Date(result.scannedAt).toLocaleString()}</span>
            <span>·</span>
            <span>standard {standardVersion}</span>
            <span>·</span>
            <span className={verified ? 'text-emerald-400' : 'text-ink-500'}>
              {verified ? 'verified by owner' : 'unverified'}
            </span>
          </div>
          <div className="text-2xl font-mono mb-4">{host}</div>
          <div className="flex flex-col sm:flex-row items-end justify-center gap-6 mb-4">
            <div>
              <div className={`text-7xl md:text-8xl font-bold font-mono leading-none score-${grade[0]}`}>{grade}</div>
              <div className="text-xs text-ink-400 mt-2 uppercase tracking-wider">Grade</div>
            </div>
            <div>
              <div className={`text-7xl md:text-8xl font-bold font-mono leading-none text-${gradeTone}-400`}>
                {score}<span className="text-3xl text-ink-400">/100</span>
              </div>
              <div className="text-xs text-ink-400 mt-2 uppercase tracking-wider">AgentRank · standard {standardVersion}</div>
            </div>
          </div>
          <Verdict score={score} />
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button onClick={copyBadge} className="btn btn-ghost text-xs">
              <Copy className="w-3 h-3 mr-1.5" /> Copy badge
            </button>
            <button onClick={downloadJson} className="btn btn-ghost text-xs">
              <Download className="w-3 h-3 mr-1.5" /> Download JSON
            </button>
            <button
              onClick={() =>
                navigator.share?.({ title: `Agent Readiness ${grade}`, url: location.href })
              }
              className="btn btn-ghost text-xs"
            >
              <Share2 className="w-3 h-3 mr-1.5" /> Share
            </button>
            <Link href={`/agentfix?host=${host}`} className="btn btn-primary text-xs">
              Open AgentFix <ArrowRight className="w-3 h-3 ml-1.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* BUSINESS DIAGNOSIS ============================================ */}
      <div className="card">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp className="w-5 h-5 text-brand-400" />
          <h2 className="text-xl font-bold">What this score means for your business</h2>
        </div>
        <p className="text-sm text-ink-400 mb-5">
          A plain-English read of how agents experience <span className="font-mono text-brand-400">{host}</span> today,
          and the specific commercial actions to unlock.
        </p>

        <div className="space-y-3">
          {findings.map(f => (
            <div
              key={f.id}
              className={`rounded-xl border p-4 flex flex-col md:flex-row gap-4 items-start ${
                f.severity === 'high'
                  ? 'border-red-400/30 bg-red-400/[0.04]'
                  : f.severity === 'medium'
                  ? 'border-amber-400/30 bg-amber-400/[0.04]'
                  : 'border-emerald-400/30 bg-emerald-400/[0.04]'
              }`}
            >
              <div
                className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center ${
                  f.severity === 'high'
                    ? 'bg-red-400/10 border border-red-400/30 text-red-300'
                    : f.severity === 'medium'
                    ? 'bg-amber-400/10 border border-amber-400/30 text-amber-300'
                    : 'bg-emerald-400/10 border border-emerald-400/30 text-emerald-300'
                }`}
              >
                <f.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white mb-1">{f.headline}</div>
                <div className="text-sm text-ink-300 leading-relaxed mb-2">{f.body}</div>
                <div className="text-xs text-ink-400 leading-relaxed">
                  <span className="text-ink-200 font-semibold">Unlock:</span> {f.unlock}
                </div>
              </div>
              <div className="shrink-0 flex flex-col gap-2 w-full md:w-auto">
                <Link href={f.cta.href} className="btn btn-primary text-xs whitespace-nowrap">
                  {f.cta.label} <ArrowRight className="w-3 h-3 ml-1.5" />
                </Link>
                {f.secondary && (
                  <Link href={f.secondary.href} className="btn btn-ghost text-xs whitespace-nowrap">
                    {f.secondary.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TOP FIXES ===================================================== */}
      {topRecommendations.length > 0 && (
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="w-5 h-5 text-brand-400" />
            <h3 className="text-xl font-bold">Top fixes — biggest score gains</h3>
            <span className="ml-auto text-[11px] text-ink-500">
              Auto-PR available on Pro+
            </span>
          </div>
          <div className="space-y-2">
            {topRecommendations.map((r, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition"
              >
                <div className="w-8 h-8 shrink-0 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm">
                  +{r.impact}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-ink-100">{r.label}</div>
                  <div className="text-xs text-ink-400 mt-0.5">{r.fix}</div>
                </div>
                <Link
                  href={`/agentfix?host=${host}&fix=${encodeURIComponent(r.label)}`}
                  className="text-xs text-brand-400 hover:text-brand-300 whitespace-nowrap"
                >
                  Generate PR <GitPullRequest className="w-3 h-3 inline ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CATEGORY BREAKDOWN =========================================== */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Eye className="w-5 h-5 text-brand-400" />
          <h3 className="text-xl font-bold">Category breakdown</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {categories.map(c => (
            <CategoryCard key={c.id} cat={c} host={host} />
          ))}
        </div>
      </div>

      {/* AGENT TRACE ================================================= */}
      <div className="card">
        <div className="flex items-center gap-2 mb-3">
          <Bot className="w-5 h-5 text-brand-400" />
          <h3 className="text-xl font-bold">Agent trace — what our scanner saw</h3>
        </div>
        <div className="font-mono text-xs space-y-1.5">
          {agentTrace.map((t, i) => (
            <div key={i} className="flex items-center gap-3 py-1.5 border-b border-white/5">
              <span
                className={
                  t.status === 'ok' ? 'text-emerald-400'
                    : t.status === 'warn' ? 'text-yellow-400'
                    : 'text-red-400'
                }
              >
                {t.status === 'ok' ? '✓' : t.status === 'warn' ? '⚠' : '✗'}
              </span>
              <span className="text-ink-200 flex-1">{t.step}</span>
              <span className="text-ink-500">{t.detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CONVERSION FOOTER ========================================== */}
      <div className="card grid md:grid-cols-3 gap-3 items-center">
        <div className="md:col-span-2">
          <div className="font-semibold mb-1 flex items-center gap-2">
            <Zap className="w-4 h-4 text-brand-400" /> Are you the owner of {host}?
          </div>
          <p className="text-sm text-ink-400 mb-3">
            Verify ownership to mark this scan as <em>verified by owner</em> in the AgentRank Index, start
            continuous monitoring with Slack regression alerts, and turn the top fixes into a single
            GitHub PR. Verification is via DNS TXT or a one-line file at{' '}
            <code className="font-mono text-brand-400">/.well-known/agentgateway-verify</code>.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href={`/dashboard?verify=${host}`} className="btn btn-primary text-xs">
              Verify & start monitoring <ArrowRight className="w-3 h-3 ml-1.5" />
            </Link>
            <Link href={`/contact?topic=architecture&host=${host}`} className="btn btn-ghost text-xs">
              Talk to a solutions engineer
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-ink-950/60 p-3 text-[11px] text-ink-400">
          <div className="text-[10px] uppercase tracking-wider text-ink-500 mb-1">Estimated path to A</div>
          <div className="text-ink-200 font-mono text-base mb-1">
            {score} → {Math.min(98, score + (topRecommendations.reduce((s, r) => s + r.impact, 0) || 25))} pts
          </div>
          <div className="leading-relaxed">
            Apply the top fixes, expose a hosted MCP server, and add OAuth metadata. Most teams reach A in
            2–4 weeks of part-time work, or one afternoon with AgentGateway Cloud.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * Helpers
 * ========================================================================== */

function Verdict({ score }: { score: number }) {
  const v = score >= 85
    ? { c: 'emerald', t: 'Agent-ready. Your stack ships the standards modern agents expect.' }
    : score >= 70
    ? { c: 'lime', t: 'Solid foundation — a few high-impact fixes will close the gap.' }
    : score >= 55
    ? { c: 'yellow', t: 'Readable but not actionable: agents struggle to do work on this site.' }
    : score >= 40
    ? { c: 'orange', t: 'Critical gaps: agents will fall back to brittle browser emulation.' }
    : { c: 'red', t: 'Not yet agent-ready. Multiple foundational standards are missing.' };
  return (
    <div
      className={`inline-block px-4 py-2 rounded-full bg-${v.c}-500/10 border border-${v.c}-500/30 text-${v.c}-300 text-sm`}
    >
      {v.t}
    </div>
  );
}

function CategoryCard({ cat, host }: { cat: any; host: string }) {
  const passed = cat.signals.filter((s: any) => s.passed).length;
  return (
    <div className="card">
      <div className="flex items-baseline justify-between mb-1">
        <h4 className="font-semibold">{cat.label}</h4>
        <div className="text-2xl font-mono font-bold">
          {cat.score}<span className="text-xs text-ink-500">/100</span>
        </div>
      </div>
      <div className="text-xs text-ink-500 mb-3">
        {passed}/{cat.signals.length} signals · weight {cat.weight}%
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/5 mb-3 overflow-hidden">
        <div
          className={`h-full ${
            cat.score >= 80 ? 'bg-emerald-400'
              : cat.score >= 60 ? 'bg-lime-400'
              : cat.score >= 40 ? 'bg-yellow-400'
              : cat.score >= 20 ? 'bg-orange-400'
              : 'bg-red-400'
          }`}
          style={{ width: `${cat.score}%` }}
        />
      </div>
      <div className="space-y-1.5">
        {cat.signals.map((s: any) => (
          <div key={s.id} className="flex items-center gap-2 text-xs">
            {s.passed ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
            )}
            <span className="text-ink-300 flex-1 truncate">{s.label}</span>
            {s.evidence && (
              <span
                className="text-[10px] font-mono text-ink-500 truncate max-w-[140px]"
                title={s.evidence}
              >
                {s.evidence}
              </span>
            )}
          </div>
        ))}
      </div>
      {cat.score < 60 && (
        <Link
          href={`/agentfix?host=${host}&category=${cat.id}`}
          className="text-xs font-mono text-brand-400 hover:text-brand-300 mt-3 inline-flex items-center"
        >
          Auto-fix this category <ArrowRight className="w-3 h-3 ml-1" />
        </Link>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Convert raw category scores into business-language findings.
 * Each finding maps to an exact next action.
 * -------------------------------------------------------------------------- */
function buildFindings(categories: any[]): Array<{
  id: string;
  severity: 'high' | 'medium' | 'low';
  icon: any;
  headline: string;
  body: string;
  unlock: string;
  cta: { href: string; label: string };
  secondary?: { href: string; label: string };
}> {
  const byId = (id: string) => categories.find(c => c.id === id);
  const sev = (cat: any | undefined): 'high' | 'medium' | 'low' => {
    if (!cat) return 'medium';
    if (cat.score < 40) return 'high';
    if (cat.score < 70) return 'medium';
    return 'low';
  };

  const discovery = byId('discovery');
  const auth = byId('authentication') || byId('auth');
  const mcp = byId('mcp') || byId('mcp-server');
  const payment = byId('payments') || byId('payment');
  const meta = byId('meta') || byId('meta-quality');
  const observability = byId('observability') || byId('audit');

  return [
    {
      id: 'discovery',
      severity: sev(discovery),
      icon: Globe2,
      headline: 'You are invisible to agents because key discovery surfaces are missing.',
      body:
        'No /llms.txt, no AGENTS.md, weak JSON-LD, missing MCP Server Card. Agents that index your site will guess your APIs, miss your pricing, and skip your docs.',
      unlock:
        'Generate llms.txt + llms-full.txt, AGENTS.md, MCP Server Card, OpenAPI catalog. AgentFix opens these as a single GitHub PR.',
      cta: { href: '/agentfix?focus=discovery', label: 'Generate fix PR' },
      secondary: { href: '/docs/llms-txt', label: 'Read the spec' }
    },
    {
      id: 'auth',
      severity: sev(auth),
      icon: KeyRound,
      headline: 'Agents fail at login because authentication assumes a browser.',
      body:
        'No DCR endpoint, no OAuth 2.1 metadata, no scoped tokens. Agents trying to act on behalf of your users get blocked at CAPTCHA or MFA, breaking workflows.',
      unlock:
        'AgentAuth gives you OAuth 2.1 + PKCE, Dynamic Client Registration, tool-level scopes, approvals, and signed audit logs — without rebuilding identity.',
      cta: { href: '/security', label: 'Deploy AgentAuth' },
      secondary: { href: '/docs/oauth', label: 'OAuth setup guide' }
    },
    {
      id: 'mcp',
      severity: sev(mcp),
      icon: Server,
      headline: 'You are leaking unmetered AI traffic because you have no MCP control plane.',
      body:
        'No hosted MCP, no tool catalog, no rate limits, no per-call audit. Agents fall back to brittle browser emulation; your servers cannot tell agent traffic from human and cannot bill it.',
      unlock:
        'Hosted MCP server with OpenAPI → MCP mapping, SSE streaming, retries, per-tool rate limits and tenant isolation — multi-tenant from day one.',
      cta: { href: '/gateway', label: 'Deploy a gateway' },
      secondary: { href: '/playground', label: 'Try in the playground' }
    },
    {
      id: 'payments',
      severity: sev(payment),
      icon: DollarSign,
      headline: 'You can charge for tool calls — you just have not turned it on.',
      body:
        'No x402 challenge, no MPP advertised, no per-tool pricing. Every paid agent call is currently free for them and a cost center for you.',
      unlock:
        'Tag tools with x-paymcp-price. Settle in USD via Stripe MPP or USDC via x402. Spending caps + human-fallback checkout protect both sides.',
      cta: { href: '/payments', label: 'Enable AgentPay' },
      secondary: { href: '/docs/x402', label: 'x402 example' }
    },
    {
      id: 'observability',
      severity: sev(observability) === 'low' ? 'low' : sev(observability),
      icon: ShieldCheck,
      headline: 'Procurement and security teams will block this until they see the audit trail.',
      body:
        'No signed audit log, no SIEM destination, no approval workflow, no scoped non-human identity. CISOs cannot sign off on agents touching production tools.',
      unlock:
        'AgentAuth + AgentCert produce signed audit logs, SIEM exports, and a procurement-ready evidence pack. Renews automatically.',
      cta: { href: '/agentcert', label: 'View AgentCert' },
      secondary: { href: '/trust', label: 'Trust Center' }
    },
    {
      id: 'meta',
      severity: sev(meta),
      icon: FileText,
      headline: 'Quick metadata wins are still on the table.',
      body:
        'Missing or incomplete title/description/canonical/structured data. These are 1-line fixes that compound across discovery, ranking, and parsing.',
      unlock:
        'AgentFix generates clean OG, JSON-LD, and canonical headers as a small first PR. Lowest-cost score lift on the report.',
      cta: { href: '/agentfix?focus=meta', label: 'Open the PR' }
    }
  ];
}
