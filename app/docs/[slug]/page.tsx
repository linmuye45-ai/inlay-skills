import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { DOC_PAGES } from './content';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return Object.keys(DOC_PAGES).map(slug => ({ slug }));
}

export default function DocPage({ params }: { params: { slug: string } }) {
  const doc = DOC_PAGES[params.slug];
  if (!doc) return notFound();
  return (
    <article className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/docs" className="inline-flex items-center gap-1 text-sm text-ink-400 hover:text-brand-400 mb-6"><ArrowLeft className="w-4 h-4"/> All docs</Link>
      <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">{doc.section}</div>
      <h1 className="text-4xl font-bold mb-4">{doc.title}</h1>
      <p className="text-ink-400 text-lg mb-8">{doc.summary}</p>
      <div className="prose-invert space-y-4 text-ink-200" dangerouslySetInnerHTML={{ __html: doc.html }}/>
    </article>
  );
}
