'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Loader2 } from 'lucide-react';

export default function HeroScan() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    let target = url.trim();
    if (!target.startsWith('http')) target = 'https://' + target;
    router.push(`/scan?url=${encodeURIComponent(target)}`);
  };

  const examples = ['stripe.com', 'shopify.com', 'airbnb.com', 'nytimes.com', 'github.com'];

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center glass rounded-2xl p-1.5 border border-white/10 focus-within:border-brand-400/50 transition">
          <Search className="w-5 h-5 text-ink-400 ml-4" />
          <input
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="Enter any website URL — e.g. stripe.com"
            className="flex-1 bg-transparent px-3 py-3 text-base focus:outline-none placeholder:text-ink-500"
          />
          <button type="submit" disabled={loading} className="btn btn-primary text-sm disabled:opacity-50">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Scan now'}
          </button>
        </div>
      </form>
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-ink-400">
        <span>Try:</span>
        {examples.map(e => (
          <button key={e} onClick={() => { setUrl(e); }} className="px-2 py-1 rounded-md border border-white/10 hover:border-brand-400/40 hover:text-brand-400 transition">{e}</button>
        ))}
      </div>
    </div>
  );
}
