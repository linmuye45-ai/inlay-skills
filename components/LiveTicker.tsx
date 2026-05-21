'use client';
import { useEffect, useState } from 'react';

const SAMPLES = [
  { d: 'stripe.com', s: 96, g: 'A' },
  { d: 'shopify.com', s: 71, g: 'C' },
  { d: 'walmart.com', s: 28, g: 'F' },
  { d: 'github.com', s: 88, g: 'B' },
  { d: 'reddit.com', s: 41, g: 'D' },
  { d: 'nytimes.com', s: 33, g: 'F' },
  { d: 'cloudflare.com', s: 94, g: 'A' },
  { d: 'airbnb.com', s: 39, g: 'D' },
  { d: 'linear.app', s: 88, g: 'B' },
  { d: 'notion.so', s: 85, g: 'B' },
  { d: 'expedia.com', s: 22, g: 'F' },
  { d: 'klarna.com', s: 78, g: 'B' }
];

const colorFor = (g: string) =>
  g === 'A' ? 'text-emerald-400' :
  g === 'B' ? 'text-lime-400' :
  g === 'C' ? 'text-yellow-400' :
  g === 'D' ? 'text-orange-400' : 'text-red-400';

export default function LiveTicker() {
  const [feed, setFeed] = useState(SAMPLES.slice(0, 6));
  useEffect(() => {
    const id = setInterval(() => {
      setFeed(prev => {
        const next = [...prev];
        const idx = Math.floor(Math.random() * SAMPLES.length);
        next.unshift(SAMPLES[idx]);
        return next.slice(0, 6);
      });
    }, 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mt-12 max-w-3xl mx-auto">
      <div className="text-xs text-ink-500 mb-3 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
        LIVE · scans completed in the last 60s
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
        {feed.map((f, i) => (
          <div key={i} className="glass rounded-lg px-3 py-2 flex items-center justify-between text-xs animate-fade-in">
            <span className="font-mono text-ink-300 truncate">{f.d}</span>
            <span className={`font-mono font-bold ${colorFor(f.g)}`}>{f.g} · {f.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
