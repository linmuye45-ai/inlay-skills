'use client';
import { useEffect, useState } from 'react';
import { Search, Loader2, CheckCircle2, XCircle, AlertTriangle, Download, Copy, Share2, ArrowRight, Zap, Bot, Wrench } from 'lucide-react';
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
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">AgentRank Score · {BRAND.standardVersion}</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-3">How agent-ready is your site?</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">A free, public, anonymous scan against the 6-dimension Agent Readiness standard. We identify ourselves as <code className="font-mono text-brand-400">AgentGateway-Scanner/1.0</code> and only fetch public, robots-allowed paths.</p>
      </div>

      <form onSubmit={submit} className="max-w-2xl mx-auto mb-8">
        <div className="flex items-center glass rounded-2xl p-1.5 border border-white/10 focus-within:border-brand-400/50">
          <Search className="w-5 h-5 text-ink-400 ml-4" />
          <input value={url} onChange={e => setUrl(e.target.value)} placeholder="example.com"
            className="flex-1 bg-transparent px-3 py-3 focus:outline-none placeholder:text-ink-500" />
          <button type="submit" disabled={running} className="btn btn-primary disabled:opacity-50">
            {running ? <Loader2 className="w-4 h-4 animate-spin"/> : 'Scan'}
          </button>
        </div>
      </form>

      {error && (
        <div className="max-w-2xl mx-auto p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4"/> {error}
        </div>
      )}

      {running && !result && (
        <div className="max-w-2xl mx-auto card">
          <div className="flex items-center gap-3 mb-4">
            <Loader2 className="w-5 h-5 animate-spin text-brand-400"/>
            <span className="font-mono text-sm text-ink-300">{SCAN_STEPS[step]}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-brand-400 to-cyan-400 transition-all" style={{ width: `${progress}%` }}/>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-1.5 text-xs font-mono">
            {SCAN_STEPS.map((s, i) => (
              <div key={i} className={`flex items-center gap-1.5 ${i <= step ? 'text-brand-400' : 'text-ink-600'}`}>
                {i < step ? <CheckCircle2 className="w-3 h-3"/> : i === step ? <Loader2 className="w-3 h-3 animate-spin"/> : <span className="w-3 h-3 rounded-full border border-current"/>}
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

function ResultView({ result }: { result: ScanResult }) {
  const { score, grade, host, durationMs, categories, topRecommendations, agentTrace, standardVersion, verified } = result;
  const gColor = grade.startsWith('A') ? 'emerald' : grade === 'B' ? 'lime' : grade === 'C' ? 'yellow' : grade === 'D' ? 'orange' : 'red';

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
            <span className={verified ? 'text-emerald-400' : 'text-ink-500'}>{verified ? 'verified by owner' : 'unverified'}</span>
          </div>
          <div className="text-2xl font-mono mb-4">{host}</div>
          <div className="flex flex-col sm:flex-row items-end justify-center gap-6 mb-4">
            <div>
              <div className={`text-7xl md:text-8xl font-bold font-mono leading-none score-${grade[0]}`}>{grade}</div>
              <div className="text-xs text-ink-400 mt-2 uppercase tracking-wider">Grade</div>
            </div>
            <div>
              <div className={`text-7xl md:text-8xl font-bold font-mono leading-none text-${gColor}-400`}>{score}<span className="text-3xl text-ink-400">/100</span></div>
              <div className="text-xs text-ink-400 mt-2 uppercase tracking-wider">Agent Readiness Score</div>
            </div>
          </div>
          <Verdict score={score}/>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button onClick={copyBadge} className="btn btn-ghost text-xs"><Copy className="w-3 h-3 mr-1.5"/> Copy badge</button>
            <button onClick={downloadJson} className="btn btn-ghost text-xs"><Download className="w-3 h-3 mr-1.5"/> Download JSON</button>
            <button onClick={() => navigator.share?.({ title: `Agent Readiness ${grade}`, url: location.href })} className="btn btn-ghost text-xs"><Share2 className="w-3 h-3 mr-1.5"/> Share</button>
            <Link href={`/agentfix?host=${host}`} className="btn btn-primary text-xs">Auto-fix with AgentFix <ArrowRight className="w-3 h-3 ml-1.5"/></Link>
          </div>
        </div>
      </div>

      {topRecommendations.length > 0 && (
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="w-5 h-5 text-brand-400" />
            <h3 className="text-xl font-bold">Top fixes — biggest score gains</h3>
          </div>
          <div className="space-y-2">
            {topRecommendations.map((r, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition">
                <div className="w-8 h-8 shrink-0 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm">+{r.impact}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-ink-100">{r.label}</div>
                  <div className="text-xs text-ink-400 mt-0.5">{r.fix}</div>
                </div>
                <Link href="/agentfix" className="text-xs text-brand-400 hover:text-brand-300 whitespace-nowrap">Auto-fix →</Link>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {categories.map(c => <CategoryCard key={c.id} cat={c}/>)}
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-3">
          <Bot className="w-5 h-5 text-brand-400" />
          <h3 className="text-xl font-bold">Agent trace — what our scanner saw</h3>
        </div>
        <div className="font-mono text-xs space-y-1.5">
          {agentTrace.map((t, i) => (
            <div key={i} className="flex items-center gap-3 py-1.5 border-b border-white/5">
              <span className={t.status === 'ok' ? 'text-emerald-400' : t.status === 'warn' ? 'text-yellow-400' : 'text-red-400'}>
                {t.status === 'ok' ? '✓' : t.status === 'warn' ? '⚠' : '✗'}
              </span>
              <span className="text-ink-200 flex-1">{t.step}</span>
              <span className="text-ink-500">{t.detail}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card text-sm">
        <div className="font-semibold mb-2 flex items-center gap-2"><Zap className="w-4 h-4 text-brand-400"/> Are you the owner of {host}?</div>
        <p className="text-ink-400 mb-3">Verify ownership to mark this scan as <em>verified by owner</em> in the public index. Verification is via DNS TXT or a one-line file at <code className="font-mono text-brand-400">/.well-known/agentgateway-verify</code>.</p>
        <Link href="/dashboard" className="btn btn-primary text-xs">Verify & start monitoring</Link>
      </div>
    </div>
  );
}

function Verdict({ score }: { score: number }) {
  const v = score >= 85 ? { c: 'emerald', t: 'Agent-ready. Your stack ships the standards modern agents expect.' }
    : score >= 70 ? { c: 'lime', t: 'Solid foundation — a few high-impact fixes will close the gap.' }
    : score >= 55 ? { c: 'yellow', t: 'Readable but not actionable: agents struggle to do work on this site.' }
    : score >= 40 ? { c: 'orange', t: 'Critical gaps: agents will fall back to brittle browser emulation.' }
    : { c: 'red', t: 'Not yet agent-ready. Multiple foundational standards are missing.' };
  return <div className={`inline-block px-4 py-2 rounded-full bg-${v.c}-500/10 border border-${v.c}-500/30 text-${v.c}-300 text-sm`}>{v.t}</div>;
}

function CategoryCard({ cat }: { cat: any }) {
  const passed = cat.signals.filter((s: any) => s.passed).length;
  return (
    <div className="card">
      <div className="flex items-baseline justify-between mb-1">
        <h4 className="font-semibold">{cat.label}</h4>
        <div className="text-2xl font-mono font-bold">{cat.score}<span className="text-xs text-ink-500">/100</span></div>
      </div>
      <div className="text-xs text-ink-500 mb-3">{passed}/{cat.signals.length} signals · weight {cat.weight}%</div>
      <div className="w-full h-1.5 rounded-full bg-white/5 mb-3 overflow-hidden">
        <div className={`h-full ${cat.score >= 80 ? 'bg-emerald-400' : cat.score >= 60 ? 'bg-lime-400' : cat.score >= 40 ? 'bg-yellow-400' : cat.score >= 20 ? 'bg-orange-400' : 'bg-red-400'}`} style={{width:`${cat.score}%`}}/>
      </div>
      <div className="space-y-1.5">
        {cat.signals.map((s: any) => (
          <div key={s.id} className="flex items-center gap-2 text-xs">
            {s.passed ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0"/> : <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0"/>}
            <span className="text-ink-300 flex-1 truncate">{s.label}</span>
            {s.evidence && <span className="text-[10px] font-mono text-ink-500 truncate max-w-[140px]" title={s.evidence}>{s.evidence}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
