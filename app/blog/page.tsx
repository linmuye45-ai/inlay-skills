import Link from 'next/link';
import { POSTS } from './posts';
import { Calendar, Clock } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Insights</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Field reports from the agentic web.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">Original research, market predictions, and tactical guides for the next $500B platform shift.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {POSTS.map(p => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card group block">
            <div className="text-xs text-ink-400 flex items-center gap-3 mb-3">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {p.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> {p.readTime} min</span>
              <span className="px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400">{p.tag}</span>
            </div>
            <h2 className="text-xl font-bold mb-2 group-hover:text-brand-400 transition">{p.title}</h2>
            <p className="text-sm text-ink-400">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
