'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ExternalLink, Loader, FileText, TrendingUp, TrendingDown, Minus, Filter } from 'lucide-react';
import { CATEGORIES } from '@/lib/types';
import type { Submission, Category, ImpactType } from '@/lib/types';

const IMPACT_CONFIG = {
  positive: { label: 'Pozitiv', icon: <TrendingUp size={13} />, border: 'border-l-emerald-500', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
  negative: { label: 'Negativ', icon: <TrendingDown size={13} />, border: 'border-l-red', badge: 'bg-red/10 text-red border-red/20', dot: 'bg-red' },
  neutral:  { label: 'I Përzier', icon: <Minus size={13} />, border: 'border-l-amber-400', badge: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-400' },
};

export default function ReportsPage() {
  const [reports, setReports] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [impactFilter, setImpactFilter] = useState<ImpactType | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetch('/api/submissions?status=approved')
      .then(r => r.json())
      .then((data: Submission[]) => setReports(Array.isArray(data) ? data : []))
      .catch(() => setReports([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = reports.filter(r =>
    (impactFilter === 'all' || r.impact === impactFilter) &&
    (categoryFilter === 'all' || r.category === categoryFilter)
  );

  const counts = {
    positive: reports.filter(r => r.impact === 'positive').length,
    negative: reports.filter(r => r.impact === 'negative').length,
    neutral: reports.filter(r => r.impact === 'neutral').length,
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-ink border-b border-border-dark">
        <div className="page-container py-12">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-red/10 border border-red/30 rounded-full px-3 py-1 mb-4">
                <FileText size={12} className="text-red" />
                <span className="text-red text-xs font-semibold tracking-widest uppercase">Raportimet e Komunitetit</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-parchment mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                Veprimet e Dokumentuara
              </h1>
              <p className="text-ink-dim text-base max-w-xl">
                Raporte të verifikuara dhe aprovuara nga komuniteti mbi veprimet e figurave publike shqiptare.
              </p>
            </div>
            <Link href="/submit" className="btn-primary hidden sm:inline-flex flex-shrink-0">
              + Dërgo Raport
            </Link>
          </div>

          {/* Stats */}
          {!loading && reports.length > 0 && (
            <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-border-dark">
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-parchment">{reports.length}</div>
                <div className="text-ink-dim text-xs mt-0.5">Gjithsej raporte</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-emerald-400">{counts.positive}</div>
                <div className="text-ink-dim text-xs mt-0.5">Pozitiv</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-red">{counts.negative}</div>
                <div className="text-ink-dim text-xs mt-0.5">Negativ</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-amber-400">{counts.neutral}</div>
                <div className="text-ink-dim text-xs mt-0.5">I Përzier</div>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="page-container py-8">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {/* Impact filter */}
          <div className="flex gap-1 bg-parchment-alt border border-border rounded-xl p-1">
            {([['all', 'Të gjitha'], ['positive', 'Pozitiv'], ['negative', 'Negativ'], ['neutral', 'I Përzier']] as const).map(([v, l]) => (
              <button key={v} onClick={() => setImpactFilter(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  impactFilter === v ? 'bg-ink text-parchment' : 'text-ink-muted hover:text-ink'
                }`}>
                {l}
              </button>
            ))}
          </div>

          {/* Category filter */}
          <button onClick={() => setShowFilters(v => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border bg-white text-ink-muted text-xs font-medium hover:border-ink-muted transition-colors">
            <Filter size={12} />
            {categoryFilter === 'all' ? 'Kategoria' : CATEGORIES.find(c => c.id === categoryFilter)?.label}
          </button>

          {showFilters && (
            <div className="flex flex-wrap gap-1.5">
              <button onClick={() => { setCategoryFilter('all'); setShowFilters(false); }}
                className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${categoryFilter === 'all' ? 'bg-ink text-parchment border-ink' : 'bg-white border-border text-ink-muted hover:border-ink-muted'}`}>
                Të gjitha
              </button>
              {CATEGORIES.map(c => (
                <button key={c.id} onClick={() => { setCategoryFilter(c.id); setShowFilters(false); }}
                  className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${categoryFilter === c.id ? 'bg-ink text-parchment border-ink' : 'bg-white border-border text-ink-muted hover:border-ink-muted'}`}>
                  {c.icon} {c.label}
                </button>
              ))}
            </div>
          )}

          <span className="ml-auto text-ink-dim text-xs">{filtered.length} raport{filtered.length !== 1 ? 'e' : ''}</span>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader className="spin text-red" size={28} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 border border-border rounded-2xl bg-white">
            <FileText className="mx-auto text-ink-dim mb-3" size={32} />
            <p className="text-ink-muted font-medium">Asnjë raport nuk u gjet.</p>
            <p className="text-ink-dim text-sm mt-1">
              {reports.length === 0
                ? 'Bëhu i pari që dërgon një raport.'
                : 'Provo filtra të ndryshëm.'}
            </p>
            <Link href="/submit" className="btn-primary mt-4 inline-flex">
              Dërgo Raport
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map(report => {
              const cfg = IMPACT_CONFIG[report.impact as ImpactType] ?? IMPACT_CONFIG.neutral;
              const cat = CATEGORIES.find(c => c.id === report.category);
              const date = new Date(report.createdAt).toLocaleDateString('sq-AL', { day: 'numeric', month: 'long', year: 'numeric' });
              return (
                <article key={report._id}
                  className={`bg-white border border-border border-l-4 ${cfg.border} rounded-xl p-5 hover:shadow-sm transition-shadow`}>
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-ink text-base">{report.figureName}</span>
                      <span className="text-ink-dim">·</span>
                      <span className="text-ink-muted text-sm">{report.figureTitle}</span>
                      {cat && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-parchment-alt text-ink-muted border border-border">
                          {cat.icon} {cat.label}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`badge border text-xs inline-flex items-center gap-1 ${cfg.badge}`}>
                        {cfg.icon} {cfg.label}
                      </span>
                      <span className="text-ink-dim text-xs">{date}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-ink text-base mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                    {report.actionTitle}
                  </h3>
                  <p className="text-ink-muted text-sm leading-relaxed mb-3">
                    {report.actionDescription}
                  </p>

                  {report.source && (
                    <a href={report.source.startsWith('http') ? report.source : `https://${report.source}`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-red hover:underline border border-red/20 rounded-lg px-3 py-1.5 bg-red/5 hover:bg-red/10 transition-colors">
                      <ExternalLink size={11} /> Shiko burimin
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* CTA */}
        {!loading && (
          <div className="mt-10 border border-border rounded-2xl p-8 text-center bg-parchment-alt/50">
            <h3 className="font-black text-ink text-xl mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
              Di diçka që ne nuk e dimë?
            </h3>
            <p className="text-ink-muted text-sm mb-4 max-w-md mx-auto">
              Ndihmoni të mbajmë llogaridhënie figurat publike shqiptare. Raportet verifikohen para publikimit.
            </p>
            <Link href="/submit" className="btn-primary">
              Dërgo Raport
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
