import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { POSTS } from '../posts';

export function generateStaticParams() {
  return POSTS.map(p => ({ slug: p.slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = POSTS.find(p => p.slug === params.slug);
  if (!post) return notFound();
  return (
    <article className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-ink-400 hover:text-brand-400 mb-6"><ArrowLeft className="w-4 h-4"/> All posts</Link>
      <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">{post.tag} · {post.date} · {post.readTime} min read</div>
      <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
      <p className="text-lg text-ink-300 mb-8">{post.excerpt}</p>
      <div className="text-ink-200 leading-relaxed prose-content space-y-3" dangerouslySetInnerHTML={{ __html: post.body }} />
      <div className="mt-12 p-6 rounded-2xl border border-brand-400/20 bg-brand-500/5">
        <h3 className="text-xl font-bold mb-2">Run your own scan</h3>
        <p className="text-ink-400 text-sm mb-4">It is free, anonymous, and takes 12 seconds.</p>
        <Link href="/scan" className="btn btn-primary">Get your score →</Link>
      </div>
    </article>
  );
}
