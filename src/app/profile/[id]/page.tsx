'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, ThumbsUp, ThumbsDown, TrendingUp, TrendingDown, Minus, Shield } from 'lucide-react';
import MeterBar from '@/components/MeterBar';
import ShareButtons from '@/components/ShareButtons';
import { getScoreTier, getTierColor, getTierBg, getTierLabel, getCategoryLabel, getCategoryIcon, getAvatarUrl, formatScore } from '@/lib/utils';
import type { PublicFigure } from '@/lib/types';

export default function ProfilePage({ params }: { params: { id: string } }) {
  const [figure, setFigure] = useState<PublicFigure | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/figures?id=${params.id}`)
      .then(r => r.json())
      .then(d => setFigure(d.figureId ? d : null))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return <div className="flex justify-center py-32"><div className="w-7 h-7 border-2 border-red border-t-transparent rounded-full spin" /></div>;
  if (!figure) return (
    <div className="page-container py-20 text-center">
      <p className="text-ink-muted mb-4">Figura nuk u gjet.</p>
      <Link href="/figures" className="text-red hover:underline">← Kthehu te renditja</Link>
    </div>
  );

  const tier = getScoreTier(figure.score);
  const tierColor = getTierColor(tier);
  const tierBg = getTierBg(tier);
  const TrendIcon = figure.trend === 'up' ? TrendingUp : figure.trend === 'down' ? TrendingDown : Minus;
  const trendColor = figure.trend === 'up' ? 'text-emerald-600' : figure.trend === 'down' ? 'text-red' : 'text-amber-500';
  const url = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="bg-parchment min-h-screen">
      {/* Sticky nav */}
      <div className="sticky top-14 z-10 bg-ink border-b border-border-dark px-4 py-3 flex justify-between items-center">
        <Link href="/figures" className="text-parchment text-sm flex items-center gap-1.5 hover:opacity-70 transition-opacity">
          <ArrowLeft size={15} /> Kthehu te renditja
        </Link>
        <ShareButtons url={url} text={`${figure.name} — Shqiponja`} />
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Profile header */}
        <div className={`rounded-2xl border ${tierBg} p-6 mb-8`}>
          <div className="flex items-start gap-5">
            <img src={getAvatarUrl(figure.name)} alt={figure.name} width={72} height={72} className="rounded-full flex-shrink-0 border-2 border-border" />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="font-serif text-2xl font-black text-ink">{figure.name}</h1>
                    {figure.verified && <CheckCircle size={16} className="text-blue-500" />}
                  </div>
                  <p className="text-ink-muted text-sm mb-2">{figure.title}</p>
                  <div className="flex items-center gap-3 text-xs text-ink-muted">
                    <span>{getCategoryIcon(figure.category)} {getCategoryLabel(figure.category)}</span>
                    <span>·</span>
                    <span>{figure.region}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <div className="flex items-center gap-1.5">
                    <TrendIcon size={16} className={trendColor} />
                    <span className={`text-3xl font-black ${tierColor}`}>{formatScore(figure.score)}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${tierBg} ${tierColor} font-medium`}>{getTierLabel(tier)}</span>
                </div>
              </div>

              <div className="mt-4"><MeterBar score={figure.score} /></div>

              <div className="mt-4 flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-sm text-emerald-600">
                  <ThumbsUp size={14} /><strong>{figure.supportCount.toLocaleString()}</strong> mbështetje
                </span>
                <span className="flex items-center gap-1.5 text-sm text-red">
                  <ThumbsDown size={14} /><strong>{figure.boycottCount.toLocaleString()}</strong> bojkot
                </span>
                <span className="text-sm text-ink-muted ml-auto">{figure.submissionsCount} raporte</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        {figure.bio && (
          <div className="mb-8">
            <h2 className="font-serif text-xl font-bold text-ink mb-3">Biografi</h2>
            <p className="text-ink/80 leading-relaxed text-sm">{figure.bio}</p>
          </div>
        )}

        {/* Tags */}
        {figure.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {figure.tags.map(tag => (
              <span key={tag} className="text-xs px-2.5 py-1 bg-parchment-alt border border-border rounded-full text-ink-muted">{tag}</span>
            ))}
          </div>
        )}

        {/* Score history */}
        {figure.scoreHistory?.length > 0 && (
          <div className="mb-8">
            <h2 className="font-serif text-xl font-bold text-ink mb-4">Historiku i Pikëve</h2>
            <div className="flex items-end gap-2 h-20">
              {figure.scoreHistory.map(({ period, score }) => {
                const pct = Math.min(100, Math.max(0, ((score + 100) / 200) * 100));
                const color = score >= 0 ? '#16a34a' : '#C8392B';
                return (
                  <div key={period} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full rounded-t flex flex-col justify-end" style={{ height: '64px' }}>
                      <div className="w-full rounded-t transition-all" style={{ height: `${pct}%`, backgroundColor: color, minHeight: 4 }} />
                    </div>
                    <span className="text-[10px] text-ink-dim">{period}</span>
                    <span className={`text-[10px] font-bold ${score >= 0 ? 'text-emerald-600' : 'text-red'}`}>{formatScore(score)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Recent actions */}
        {figure.recentActions?.length > 0 && (
          <div className="mb-8">
            <h2 className="font-serif text-xl font-bold text-ink mb-4">Veprimet e Fundit</h2>
            <div className="flex flex-col gap-4">
              {figure.recentActions.map((action, i) => (
                <div key={i} className={`border-l-4 ${action.impact === 'positive' ? 'border-l-emerald-500' : action.impact === 'negative' ? 'border-l-red' : 'border-l-amber-400'} bg-white border border-border rounded-r-xl pl-4 pr-5 py-4`}>
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="text-sm font-semibold text-ink leading-snug">{action.title}</h3>
                    <span className={`text-xs font-bold flex-shrink-0 ${action.impact === 'positive' ? 'text-emerald-600' : 'text-red'}`}>
                      {action.impact === 'positive' ? '+' : ''}{action.points}pt
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mb-2">{action.date} · {action.category}</p>
                  <p className="text-sm text-ink/75 leading-relaxed mb-3">{action.description}</p>
                  {action.source && (
                    <div className="flex items-center gap-1.5 text-xs text-ink-dim">
                      {action.verified && <Shield size={11} className="text-blue-500" />}
                      <span>{action.verified ? 'E verifikuar' : 'E paverifikuar'} · {action.source}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Submit CTA */}
        <div className="border border-border rounded-xl p-5 bg-parchment-alt/50 text-center">
          <p className="text-sm text-ink-muted mb-3">Dini diçka tjetër rreth <strong>{figure.name}</strong>?</p>
          <Link href="/submit" className="btn-primary">Dërgo Raport</Link>
        </div>
      </div>
    </div>
  );
}
