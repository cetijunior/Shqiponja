'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ShareButtons from '@/components/ShareButtons';
import type { Article } from '@/lib/types';

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/articles?slug=${params.slug}`)
      .then(r => r.json())
      .then(d => setArticle(d._id ? d : null))
      .finally(() => setLoading(false));
  }, [params.slug]);

  if (loading) return <div className="flex justify-center py-32"><div className="w-7 h-7 border-2 border-red border-t-transparent rounded-full spin" /></div>;
  if (!article) return (
    <div className="page-container py-20 text-center">
      <p className="text-ink-muted mb-4">Projekti nuk u gjet.</p>
      <Link href="/investments" className="text-red hover:underline">← Kthehu te investimet</Link>
    </div>
  );

  const url = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="bg-parchment min-h-screen">
      {/* Sticky nav */}
      <div className="sticky top-14 z-10 bg-ink border-b border-border-dark px-4 py-3 flex justify-between items-center">
        <Link href="/investments" className="text-parchment text-sm flex items-center gap-1.5 hover:opacity-70 transition-opacity">
          <ArrowLeft size={15} /> Kthehu te gjurmimi
        </Link>
        <ShareButtons url={url} text={`${article.name} — Shqiponja`} />
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Share preview */}
        <div className="bg-parchment-alt border border-border rounded-xl p-4 mb-8">
          <div className="text-xs uppercase tracking-widest text-ink-dim font-semibold mb-2">Lidhja e ndashme</div>
          <div className="font-mono text-xs text-ink-muted bg-white border border-border rounded-lg px-3 py-2 mb-3 break-all">{url}</div>
          <ShareButtons url={url} text={`${article.name} — Shiko investimin: ${article.value}`} />
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {article.chips?.map((c, i) => (
            <span key={i} className={`badge badge-${c.class}`}>{c.label}</span>
          ))}
          {article.isContro && <span className="badge badge-contro">Kontestues</span>}
          {article.isApproved && <span className="badge badge-approved">I Aprovuar</span>}
        </div>

        <h1 className="font-serif text-4xl font-black text-ink leading-tight mb-2">{article.name}</h1>
        <p className="text-ink-muted text-sm mb-6">Investitor: <strong>{article.investor || 'I pazbuluar'}</strong></p>

        {/* Meta grid */}
        <div className="flex flex-wrap gap-2 mb-8 pb-8 border-b border-border">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs bg-parchment-alt border border-border rounded-lg px-3 py-1.5">
            💰 {article.value}
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-xs bg-parchment-alt border border-border rounded-lg px-3 py-1.5">
            🏭 {article.sector}
          </div>
          {article.publishedAt && (
            <div className="inline-flex items-center gap-1.5 font-mono text-xs bg-parchment-alt border border-border rounded-lg px-3 py-1.5">
              📅 {new Date(article.publishedAt).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Summary box */}
        <div className="bg-ink text-parchment rounded-xl p-5 mb-8 border-l-4 border-red">
          <div className="text-xs uppercase tracking-widest text-ink-dim mb-2 font-semibold">Përmbledhje</div>
          <p className="text-base leading-relaxed">{article.summaryEN}</p>
        </div>

        {/* Full content */}
        {article.articleHtml?.en ? (
          <div
            className="prose prose-sm max-w-none text-ink/80 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_blockquote]:border-l-4 [&_blockquote]:border-red [&_blockquote]:bg-parchment-alt [&_blockquote]:pl-4 [&_blockquote]:py-2 [&_blockquote]:italic"
            dangerouslySetInnerHTML={{ __html: article.articleHtml.en }}
          />
        ) : (
          <p className="text-ink-muted italic text-sm">Raporti i plotë është në pritje...</p>
        )}

        {/* Share bottom */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="text-xs uppercase tracking-widest text-ink-dim font-semibold mb-3">Ndaj këtë raport</div>
          <ShareButtons url={url} text={`${article.name} — ${article.value} · Shqiponja`} />
        </div>
      </div>
    </div>
  );
}
