'use client';
import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { TrendingUp, TrendingDown, Bell, Bot, Globe, Activity, Wallet, Plus, Settings, AlertTriangle, CheckCircle2, Server, KeyRound } from 'lucide-react';

// Mock dashboard — production wires Postgres + Redis + worker queue.
const MOCK_HOSTS = ['agentrank.io', 'stripe.com', 'shopify.com', 'github.com'];

function genHistory(host: string, base: number) {
  const days = 30;
  const out: { d: string; score: number }[] = [];
  let s = Math.max(15, base - 18 - Math.random() * 10);
  for (let i = days - 1; i >= 0; i--) {
    s += (Math.random() - 0.4) * 2;
    s = Math.min(99, Math.max(5, s));
    if (i % 5 === 0) s += 1.5; // upward trend
    out.push({ d: new Date(Date.now() - i * 86400_000).toISOString().slice(5, 10), score: Math.round(s) });
  }
  out[out.length - 1].score = base;
  return out;
}

const ALERTS = [
  { type: 'regression', host: 'shopify.com', msg: 'MCP endpoint returned 503 for 2h', when: '2h ago', sev: 'high' },
  { type: 'improvement', host: 'agentrank.io', msg: 'Score climbed +3 (Auth → 100)', when: '1d ago', sev: 'good' },
  { type: 'opportunity', host: 'github.com', msg: 'Add llms-full.txt for +8 points', when: '3d ago', sev: 'med' }
];

const REVENUE = [
  { d: 'Apr 26', calls: 142, usd: 7.40 },
  { d: 'Apr 27', calls: 318, usd: 16.55 },
  { d: 'Apr 28', calls: 401, usd: 21.20 },
  { d: 'Apr 29', calls: 588, usd: 32.10 },
  { d: 'Apr 30', calls: 721, usd: 41.85 },
  { d: 'May 1', calls: 805, usd: 48.25 },
  { d: 'May 2', calls: 1042, usd: 63.15 }
];

export default function DashboardClient({ initialHost }: { initialHost: string }) {
  const [host, setHost] = useState(initialHost);
  const [score, setScore] = useState(98);
  const history = useMemo(() => genHistory(host, score), [host, score]);
  const max = Math.max(...history.map(p => p.score));
  const min = Math.min(...history.map(p => p.score));

  const change = history[history.length - 1].score - history[0].score;

  useEffect(() => {
    if (host === 'agentrank.io') setScore(98);
    else if (host === 'stripe.com') setScore(96);
    else if (host === 'shopify.com') setScore(71);
    else if (host === 'github.com') setScore(88);
    else setScore(60 + Math.floor(Math.random() * 30));
  }, [host]);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-1">Workspace · Acme Inc.</div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="text-sm text-ink-400 mt-1">4 hosts monitored · 1 alert · $63.15 PayMCP revenue this week</div>
        </div>
        <div className="flex items-center gap-2">
          <select value={host} onChange={e => setHost(e.target.value)} className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-400">
            {MOCK_HOSTS.map(h => <option key={h} value={h}>{h}</option>)}
          </select>
          <button className="btn btn-ghost text-sm"><Plus className="w-4 h-4 mr-1.5"/> Add host</button>
          <button className="btn btn-ghost text-sm"><Settings className="w-4 h-4"/></button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPI icon={Activity} label="Current score" value={`${score}/100`} sub={`${change >= 0 ? '+' : ''}${change} vs 30d ago`} ok={change >= 0}/>
        <KPI icon={Bot} label="Agent traffic (7d)" value="38.2k" sub="+412% MoM"/>
        <KPI icon={Wallet} label="PayMCP revenue (7d)" value="$63.15" sub="1,042 calls"/>
        <KPI icon={Bell} label="Open alerts" value="1" sub="1 high"/>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        {/* Trend chart */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2"><TrendingUp className="w-4 h-4 text-brand-400"/> Score trend · {host}</h3>
            <div className="text-xs text-ink-400">30 days · max {max} · min {min}</div>
          </div>
          <Sparkline data={history.map(d => d.score)} />
          <div className="flex justify-between text-[10px] text-ink-500 mt-2 font-mono">
            {history.filter((_, i) => i % 5 === 0).map(p => <span key={p.d}>{p.d}</span>)}
          </div>
        </div>
        {/* Revenue */}
        <div className="card">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Wallet className="w-4 h-4 text-brand-400"/> Revenue (PayMCP)</h3>
          <div className="space-y-2">
            {REVENUE.map(r => (
              <div key={r.d} className="flex items-center justify-between text-sm border-b border-white/5 py-1.5">
                <span className="text-ink-400 font-mono text-xs">{r.d}</span>
                <span className="text-ink-300">{r.calls} calls</span>
                <span className="font-mono text-emerald-400">${r.usd.toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-white/5 flex justify-between font-semibold">
            <span>Week total</span>
            <span className="text-emerald-400">${REVENUE.reduce((a, b) => a + b.usd, 0).toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Alerts + agent log */}
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <div className="card">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><Bell className="w-4 h-4 text-brand-400"/> Recent alerts</h3>
          <div className="space-y-2">
            {ALERTS.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                {a.sev === 'high' ? <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 shrink-0"/> :
                 a.sev === 'good' ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0"/> :
                 <Activity className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0"/>}
                <div className="flex-1 min-w-0">
                  <div className="text-sm"><span className="font-mono text-brand-400">{a.host}</span> — {a.msg}</div>
                  <div className="text-xs text-ink-500">{a.when}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><Bot className="w-4 h-4 text-brand-400"/> Agent traffic log</h3>
          <div className="font-mono text-xs space-y-1.5">
            {[
              ['ChatGPT', 'tools/call scan_url', '200', '212ms'],
              ['Claude', 'tools/call leaderboard', '200', '78ms'],
              ['Perplexity', 'GET /llms.txt', '200', '24ms'],
              ['Cursor', 'tools/list', '200', '12ms'],
              ['Gemini', 'tools/call compare_hosts', '200', '1.4s'],
              ['Anonymous', 'tools/call generate_llms_txt', '402', '8ms'],
              ['Anonymous', '+ POST /payments/charge', '200', '180ms'],
              ['Anonymous', 'tools/call generate_llms_txt', '200', '420ms']
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-2 py-1 border-b border-white/5">
                <span className="text-brand-400 w-20">{r[0]}</span>
                <span className="text-ink-300 flex-1 truncate">{r[1]}</span>
                <span className={r[2] === '402' ? 'text-yellow-400' : 'text-emerald-400'}>{r[2]}</span>
                <span className="text-ink-500">{r[3]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MCP server config */}
      <div className="card">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><Server className="w-4 h-4 text-brand-400"/> Hosted MCP server · multi-tenant (mcp_plexus)</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="text-xs text-ink-400">Endpoint</label>
            <code className="block bg-black/40 rounded px-3 py-2 mt-1 text-brand-400 font-mono">https://mcp.agentrank.io/t/acme-inc</code>
          </div>
          <div>
            <label className="text-xs text-ink-400">Tenant API key</label>
            <code className="block bg-black/40 rounded px-3 py-2 mt-1 font-mono flex items-center justify-between">
              <span>ar_live_•••••••••••••••</span>
              <KeyRound className="w-4 h-4 text-ink-500"/>
            </code>
          </div>
          <div>
            <label className="text-xs text-ink-400">Tools deployed</label>
            <div className="bg-black/40 rounded px-3 py-2 mt-1 font-mono text-xs">9 tools · 3 paid · OAuth 2.1 enabled</div>
          </div>
          <div>
            <label className="text-xs text-ink-400">Status</label>
            <div className="bg-black/40 rounded px-3 py-2 mt-1 flex items-center gap-2 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/>
              Live · 99.97% uptime · 30-day SLO met
            </div>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <Link href="/playground" className="btn btn-primary text-sm">Open playground</Link>
          <Link href="/docs/mcp" className="btn btn-ghost text-sm">Docs</Link>
        </div>
      </div>
    </div>
  );
}

function KPI({ icon: Icon, label, value, sub, ok }: any) {
  return (
    <div className="card">
      <Icon className="w-5 h-5 text-brand-400 mb-2"/>
      <div className="text-xs text-ink-400">{label}</div>
      <div className="text-2xl font-bold font-mono mt-1">{value}</div>
      <div className={`text-xs mt-1 ${ok === false ? 'text-red-400' : 'text-emerald-400'}`}>{sub}</div>
    </div>
  );
}

function Sparkline({ data }: { data: number[] }) {
  const w = 600, h = 140, pad = 8;
  const max = 100, min = 0;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - 2 * pad);
    const y = pad + (1 - (v - min) / (max - min)) * (h - 2 * pad);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const path = 'M' + pts.join(' L');
  const fill = `${path} L${pad + (w - 2 * pad)},${h - pad} L${pad},${h - pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-36">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={fill} fill="url(#g)"/>
      <path d={path} fill="none" stroke="#2dd4bf" strokeWidth="2"/>
      {data.map((v, i) => {
        const x = pad + (i / (data.length - 1)) * (w - 2 * pad);
        const y = pad + (1 - v / 100) * (h - 2 * pad);
        return <circle key={i} cx={x} cy={y} r="1.5" fill="#2dd4bf"/>;
      })}
    </svg>
  );
}
