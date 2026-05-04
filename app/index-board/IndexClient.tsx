'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Trophy, AlertOctagon, Clock, Filter, BadgeCheck } from 'lucide-react';
import { INDUSTRIES } from '@/data/seed';

interface Row {
  host: string;
  score: number;
  grade: string;
  scannedAt: string;
  standardVersion: string;
  verified: boolean;
  industry: string;
  categoryScores: Record<string, number>;
}

const VIEWS = [
  { id: 'top', label: 'Top scores', icon: Trophy },
  { id: 'bottom', label: 'Lowest scores', icon: AlertOctagon },
  { id: 'recent', label: 'Recently scanned', icon: Clock }
];

export default function IndexClient() {
  const [view, setView] = useState<'top' | 'bottom' | 'recent'>('top');
  const [industry, setIndustry] = useState('');
  const [items, setItems] = useState<Row[]>([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const q = new URLSearchParams({ view, limit: '200' });
    if (industry) q.set('industry', industry);
    fetch(`/api/leaderboard?${q.toString()}`).then(r => r.json()).then(d => {
      setItems(d.items || []);
      setLoading(false);
    });
  }, [view, industry]);

  const filtered = useMemo(() => {
    if (!filter) return items;
    return items.filter(i => i.host.toLowerCase().includes(filter.toLowerCase()));
  }, [items, filter]);

  const dist = useMemo(() => {
    const buckets: Record<string, number> = { 'A+': 0, 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0 };
    items.forEach(i => { buckets[i.grade] = (buckets[i.grade] || 0) + 1; });
    return buckets;
  }, [items]);

  return (
    <div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
        {Object.entries(dist).map(([g, n]) => (
          <div key={g} className="card text-center py-3">
            <div className={`text-2xl font-bold font-mono score-${g[0]}`}>{g}</div>
            <div className="text-xs text-ink-400 mt-1">{n} sites</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
        <div className="flex gap-1 p-1 rounded-xl bg-white/5 border border-white/5 w-fit">
          {VIEWS.map(v => (
            <button key={v.id} onClick={() => setView(v.id as any)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition ${view === v.id ? 'bg-brand-500/20 text-brand-300' : 'text-ink-400 hover:text-white'}`}>
              <v.icon className="w-4 h-4"/> {v.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"/>
            <select value={industry} onChange={e => setIndustry(e.target.value)} className="bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-brand-400">
              <option value="">All industries</option>
              {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"/>
            <input value={filter} onChange={e => setFilter(e.target.value)} placeholder="Filter…"
              className="bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-brand-400"/>
          </div>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-ink-400 uppercase tracking-wider">
              <tr className="border-b border-white/5">
                <th className="text-left py-3 px-4 w-12">#</th>
                <th className="text-left py-3 px-4">Host</th>
                <th className="text-left py-3 px-4 hidden sm:table-cell">Industry</th>
                <th className="text-left py-3 px-4">Score</th>
                <th className="text-left py-3 px-4">Grade</th>
                <th className="text-left py-3 px-4 hidden md:table-cell">Capabilities</th>
                <th className="text-left py-3 px-4 hidden md:table-cell">Auth</th>
                <th className="text-left py-3 px-4 hidden md:table-cell">Safety</th>
                <th className="text-left py-3 px-4 hidden lg:table-cell">Last scan</th>
                <th className="text-left py-3 px-4 hidden lg:table-cell">Verified</th>
                <th className="text-left py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={11} className="py-12 text-center text-ink-500">Loading…</td></tr>
              )}
              {!loading && filtered.map((r, i) => (
                <tr key={r.host} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="py-3 px-4 text-ink-500 font-mono">{i + 1}</td>
                  <td className="py-3 px-4 font-medium">{r.host}</td>
                  <td className="py-3 px-4 text-ink-400 hidden sm:table-cell">{r.industry}</td>
                  <td className="py-3 px-4 font-mono">{r.score}</td>
                  <td className={`py-3 px-4 font-mono font-bold score-${r.grade[0]}`}>{r.grade}</td>
                  <td className="py-3 px-4 hidden md:table-cell"><Bar v={r.categoryScores?.capabilities ?? 0}/></td>
                  <td className="py-3 px-4 hidden md:table-cell"><Bar v={r.categoryScores?.auth ?? 0}/></td>
                  <td className="py-3 px-4 hidden md:table-cell"><Bar v={r.categoryScores?.safety ?? 0}/></td>
                  <td className="py-3 px-4 text-ink-500 text-xs hidden lg:table-cell">{relTime(r.scannedAt)}</td>
                  <td className="py-3 px-4 hidden lg:table-cell">{r.verified ? <span className="text-emerald-400 text-xs flex items-center gap-1"><BadgeCheck className="w-3 h-3"/> Yes</span> : <span className="text-ink-500 text-xs">—</span>}</td>
                  <td className="py-3 px-4">
                    <Link href={`/scan?url=https://${r.host}`} className="text-brand-400 hover:text-brand-300 text-xs">Re-scan →</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-xs text-ink-500 text-center mt-4">
        Standard <span className="font-mono text-brand-400">AGS-2026.05</span> · scores reflect last scan · seed entries are unverified until the owner confirms · <Link href="/docs/methodology" className="text-brand-400">Read methodology →</Link>
      </div>
    </div>
  );
}

function Bar({ v }: { v: number }) {
  const color = v >= 80 ? 'bg-emerald-400' : v >= 60 ? 'bg-lime-400' : v >= 40 ? 'bg-yellow-400' : v >= 20 ? 'bg-orange-400' : 'bg-red-400';
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 rounded-full bg-white/5">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${v}%` }}/>
      </div>
      <span className="text-xs font-mono text-ink-400 w-7">{v}</span>
    </div>
  );
}

function relTime(iso: string): string {
  const d = Date.now() - +new Date(iso);
  const h = Math.floor(d / 3_600_000);
  if (h < 1) return 'just now';
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}
