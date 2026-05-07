'use client';
import { useEffect, useState } from 'react';
import { Activity, ShieldCheck, DollarSign, Bot, AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';

/**
 * A live-feeling Operations console preview shown in the hero.
 * Numbers are clearly labeled "Demo workspace · synthetic data" to avoid
 * misleading visitors. Animations are CSS/JS only — no external libs.
 */
export default function HeroConsole() {
  const [score, setScore] = useState(42);
  const [calls, setCalls] = useState(18240);
  const [blocked, setBlocked] = useState(412);
  const [revenue, setRevenue] = useState(1284);

  useEffect(() => {
    // Slow drift to feel alive without being jittery.
    const id = setInterval(() => {
      setScore(s => Math.min(86, s + (Math.random() < 0.85 ? 1 : 0)));
      setCalls(c => c + Math.floor(2 + Math.random() * 5));
      setBlocked(b => b + (Math.random() < 0.25 ? 1 : 0));
      setRevenue(r => +(r + Math.random() * 0.45).toFixed(2));
    }, 1400);
    return () => clearInterval(id);
  }, []);

  const TOOLS = [
    { name: 'search_products', calls: 6213, status: 'ok' },
    { name: 'check_order', calls: 4891, status: 'ok' },
    { name: 'create_ticket', calls: 2340, status: 'ok' },
    { name: 'quote_price', calls: 1402, status: 'paid' },
    { name: 'book_demo', calls: 312, status: 'approval' }
  ];

  const AGENTS = [
    { name: 'ChatGPT', share: 42 },
    { name: 'Claude', share: 28 },
    { name: 'Perplexity', share: 14 },
    { name: 'Procurement bot', share: 9 },
    { name: 'Custom', share: 7 }
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/60 backdrop-blur-xl shadow-2xl overflow-hidden">
      {/* Console chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-ink-950/60">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="font-mono text-[11px] text-ink-400 ml-2">
          ops.agentgateway.io / acme-saas
        </span>
        <span className="ml-auto text-[10px] font-mono px-1.5 py-0.5 rounded border border-amber-400/30 text-amber-300 bg-amber-400/5">
          Demo workspace · synthetic data
        </span>
      </div>

      {/* Stat grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
        <Stat
          label="AgentRank"
          value={`${score}/100`}
          delta="+44"
          icon={<Activity className="w-3.5 h-3.5" />}
          tone="up"
        />
        <Stat
          label="Agent calls today"
          value={calls.toLocaleString()}
          delta="+18%"
          icon={<Bot className="w-3.5 h-3.5" />}
          tone="up"
        />
        <Stat
          label="Blocked unsafe"
          value={blocked.toLocaleString()}
          delta="auth + rate"
          icon={<ShieldCheck className="w-3.5 h-3.5" />}
          tone="neutral"
        />
        <Stat
          label="Paid tool revenue"
          value={`$${revenue.toFixed(2)}`}
          delta="x402 + MPP"
          icon={<DollarSign className="w-3.5 h-3.5" />}
          tone="up"
        />
      </div>

      {/* Body */}
      <div className="grid md:grid-cols-2 gap-px bg-white/5">
        {/* Tools exposed */}
        <div className="bg-ink-900/80 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
              Tools exposed
            </span>
            <span className="text-[10px] font-mono text-emerald-400">MCP 99.98% uptime</span>
          </div>
          <div className="space-y-1.5">
            {TOOLS.map(t => (
              <div
                key={t.name}
                className="flex items-center justify-between text-xs font-mono text-ink-200"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="truncate">{t.name}</span>
                  {t.status === 'paid' && (
                    <span className="text-[9px] px-1 py-0 rounded bg-brand-400/20 text-brand-300">
                      $0.05/call
                    </span>
                  )}
                  {t.status === 'approval' && (
                    <span className="text-[9px] px-1 py-0 rounded bg-amber-400/20 text-amber-300">
                      HITL
                    </span>
                  )}
                </span>
                <span className="text-ink-400">{t.calls.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top agents */}
        <div className="bg-ink-900/80 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
              Top agents
            </span>
            <span className="text-[10px] text-ink-500">last 24h</span>
          </div>
          <div className="space-y-2">
            {AGENTS.map(a => (
              <div key={a.name}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-ink-200">{a.name}</span>
                  <span className="font-mono text-ink-400">{a.share}%</span>
                </div>
                <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-400 to-cyan-400"
                    style={{ width: `${a.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Approval queue + audit */}
      <div className="grid md:grid-cols-2 gap-px bg-white/5 border-t border-white/5">
        <div className="bg-ink-900/80 p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
          <div className="text-xs">
            <div className="font-semibold text-amber-300 mb-0.5">3 approvals pending</div>
            <div className="text-ink-400 leading-relaxed">
              Claude requested <span className="font-mono text-ink-200">issue_refund</span> ·
              scope <span className="font-mono">refunds:write</span> · waiting on @ops-lead
            </div>
          </div>
        </div>
        <div className="bg-ink-900/80 p-4 flex items-start gap-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
          <div className="text-xs">
            <div className="font-semibold text-emerald-300 mb-0.5">Audit export healthy</div>
            <div className="text-ink-400 leading-relaxed">
              Splunk · Datadog · S3 · CSV · all reachable · last batch{' '}
              <span className="font-mono text-ink-200">12s ago</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-ink-950/60 border-t border-white/5 flex items-center justify-between text-[11px] text-ink-500">
        <span className="font-mono">/ops/agents · v0.7</span>
        <a href="/dashboard" className="text-brand-400 hover:text-brand-300 inline-flex items-center gap-1">
          Open full console <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  delta,
  icon,
  tone
}: {
  label: string;
  value: string;
  delta: string;
  icon: React.ReactNode;
  tone: 'up' | 'neutral';
}) {
  const toneColor = tone === 'up' ? 'text-emerald-400' : 'text-ink-400';
  return (
    <div className="bg-ink-900/80 p-4">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-500 mb-1.5">
        {icon} {label}
      </div>
      <div className="text-xl font-bold font-mono text-white">{value}</div>
      <div className={`text-[10px] font-mono mt-0.5 ${toneColor}`}>{delta}</div>
    </div>
  );
}
