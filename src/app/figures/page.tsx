'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { TrendingUp, TrendingDown, Minus, CheckCircle, Loader } from 'lucide-react';
import MeterBar from '@/components/MeterBar';
import { getScoreTier, getTierColor, getTierBg, getTierLabel, getCategoryLabel, getCategoryIcon, getAvatarUrl, formatScore } from '@/lib/utils';
import { CATEGORIES } from '@/lib/types';
import type { PublicFigure } from '@/lib/types';

const PERIODS = [
  { v: 'all-time', l: 'Gjithë Kohërat' },
  { v: 'weekly', l: 'Kjo Javë' },
  { v: 'monthly', l: 'Ky Muaj' },
  { v: 'yearly', l: 'Ky Vit' },
];

export default function FiguresPage() {
  const [figures, setFigures] = useState<PublicFigure[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('all-time');
  const [category, setCategory] = useState('all');
  const [view, setView] = useState<'all' | 'heroes' | 'watch'>('all');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ period, view });
      if (category !== 'all') params.set('category', category);
      const res = await fetch(`/api/figures?${params}`);
      const data = await res.json();
      setFigures(Array.isArray(data) ? data : []);
    } catch { setFigures([]); }
    finally { setLoading(false); }
  }, [period, category, view]);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="page-container py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-black text-ink mb-1">Renditja e Figurave Publike</h1>
        <p className="text-ink-muted">Figurat publike shqiptare të renditura sipas impaktit të verifikuar nga komuniteti</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        {/* Period */}
        <div className="flex bg-parchment-alt border border-border rounded-lg p-1 gap-1">
          {PERIODS.map(p => (
            <button key={p.v} onClick={() => setPeriod(p.v)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${period === p.v ? 'bg-red text-white' : 'text-ink-muted hover:text-ink'}`}>
              {p.l}
            </button>
          ))}
        </div>

        {/* View */}
        <div className="flex bg-parchment-alt border border-border rounded-lg p-1 gap-1">
          {([['all', 'Të Gjithë'], ['heroes', 'Heronjtë'], ['watch', 'Nën Vëzhgim']] as const).map(([v, l]) => (
            <button key={v} onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${view === v ? 'bg-ink text-parchment' : 'text-ink-muted hover:text-ink'}`}>
              {l}
            </button>
          ))}
        </div>

        {/* Category */}
        <select value={category} onChange={e => setCategory(e.target.value)}
          className="bg-parchment-alt border border-border rounded-lg px-3 py-1.5 text-xs text-ink-muted focus:outline-none focus:border-red">
          <option value="all">Të Gjitha Kategoritë</option>
          {CATEGORIES.map(c => (
            <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-20"><Loader className="spin text-red" size={28} /></div>
      ) : (
        <div className="bg-white border border-border rounded-2xl overflow-hidden">
          <div className="grid grid-cols-[40px_1fr_auto] sm:grid-cols-[40px_1fr_120px_100px_80px] items-center gap-4 px-5 py-3 border-b border-border text-xs text-ink-dim uppercase tracking-widest font-semibold">
            <span>#</span>
            <span>Figura</span>
            <span className="hidden sm:block">Kategoria</span>
            <span className="hidden sm:block text-right">Pikë</span>
            <span className="text-right">Trend</span>
          </div>

          {figures.length === 0 && (
            <div className="text-center py-16 text-ink-muted text-sm italic">Asnjë figurë nuk u gjet për këtë filtër.</div>
          )}

          {figures.map((figure, i) => {
            const tier = getScoreTier(figure.score);
            const TrendIcon = figure.trend === 'up' ? TrendingUp : figure.trend === 'down' ? TrendingDown : Minus;
            const trendColor = figure.trend === 'up' ? 'text-emerald-600' : figure.trend === 'down' ? 'text-red' : 'text-amber-500';

            return (
              <Link key={figure.figureId} href={`/profile/${figure.figureId}`}
                className="grid grid-cols-[40px_1fr_auto] sm:grid-cols-[40px_1fr_120px_100px_80px] items-center gap-4 px-5 py-4 border-b border-border/50 hover:bg-parchment transition-colors">
                <span className="text-ink-dim font-mono text-sm text-center">{i + 1}</span>

                <div className="flex items-center gap-3 min-w-0">
                  <img src={getAvatarUrl(figure.name)} alt={figure.name} width={40} height={40} className="rounded-full flex-shrink-0 border border-border" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-ink font-semibold text-sm truncate">{figure.name}</span>
                      {figure.verified && <CheckCircle size={12} className="text-blue-500 flex-shrink-0" />}
                    </div>
                    <div className="text-ink-muted text-xs truncate">{figure.title}</div>
                    <div className="mt-1.5 w-32"><MeterBar score={figure.score} height="sm" /></div>
                  </div>
                </div>

                <span className="hidden sm:flex items-center gap-1.5 text-xs text-ink-muted">
                  {getCategoryIcon(figure.category)}
                  <span className="hidden lg:block">{getCategoryLabel(figure.category)}</span>
                </span>

                <div className="hidden sm:flex flex-col items-end gap-1">
                  <span className={`font-black text-lg ${getTierColor(tier)}`}>{formatScore(figure.score)}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getTierBg(tier)} ${getTierColor(tier)}`}>{getTierLabel(tier)}</span>
                </div>

                <div className="flex items-center justify-end gap-1">
                  <TrendIcon size={13} className={trendColor} />
                  <span className={`text-xs font-medium ${trendColor}`}>
                    {figure.trend === 'up' ? `+${figure.trendPoints}` : figure.trend === 'down' ? `-${Math.abs(figure.trendPoints)}` : '0'}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <p className="text-center text-ink-dim text-xs mt-6">
        Pikët përditësohen vazhdimisht · {figures.length} figura ·{' '}
        <Link href="/submit" className="text-red hover:underline">Dërgo raport</Link>
      </p>
    </div>
  );
}
