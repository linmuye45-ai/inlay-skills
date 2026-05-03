'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const links = [
  { href: '/scan', label: 'Scan' },
  { href: '/leaderboard', label: 'Leaderboard' },
  { href: '/playground', label: 'MCP Playground' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/docs', label: 'Docs' },
  { href: '/blog', label: 'Insights' }
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-ink-950/70 border-b border-white/5">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-cyan-500 flex items-center justify-center">
            <Zap className="w-5 h-5 text-ink-950" />
          </span>
          <span>AgentRank</span>
          <span className="text-[10px] font-mono text-brand-400 border border-brand-400/30 px-1.5 py-0.5 rounded">BETA</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="px-3 py-2 text-sm text-ink-300 hover:text-white transition">{l.label}</Link>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard" className="text-sm text-ink-300 hover:text-white">Sign in</Link>
          <Link href="/scan" className="btn btn-primary text-sm">Free Scan</Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-white/5 bg-ink-900 px-6 py-4 flex flex-col gap-2">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="py-2 text-ink-200" onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link href="/scan" className="btn btn-primary mt-2" onClick={() => setOpen(false)}>Free Scan</Link>
        </div>
      )}
    </header>
  );
}
