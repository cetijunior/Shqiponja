import Link from 'next/link';
import { TrendingUp, TrendingDown, Minus, CheckCircle, ThumbsUp, ThumbsDown } from 'lucide-react';
import { getScoreTier, getTierColor, getTierBg, getTierLabel, getCategoryLabel, getCategoryIcon, getAvatarUrl, formatScore } from '@/lib/utils';
import MeterBar from './MeterBar';
import type { PublicFigure } from '@/lib/types';

interface Props { figure: PublicFigure; rank?: number; compact?: boolean; }

export default function ScoreCard({ figure, rank, compact = false }: Props) {
  const tier = getScoreTier(figure.score);
  const tierColor = getTierColor(tier);
  const tierBg = getTierBg(tier);

  const TrendIcon = figure.trend === 'up' ? TrendingUp : figure.trend === 'down' ? TrendingDown : Minus;
  const trendColor = figure.trend === 'up' ? 'text-emerald-500' : figure.trend === 'down' ? 'text-red' : 'text-amber-500';

  const avatarUrl = getAvatarUrl(figure.name);

  if (compact) {
    return (
      <Link href={`/profile/${figure.figureId}`}>
        <div className={`flex items-center gap-3 p-3 rounded-xl border ${tierBg} hover:shadow-sm transition-shadow cursor-pointer`}>
          {rank && <span className="text-ink-dim font-mono text-xs w-5 text-center flex-shrink-0">{rank}</span>}
          <img src={avatarUrl} alt={figure.name} width={36} height={36} className="rounded-full flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <p className="text-ink text-sm font-semibold truncate">{figure.name}</p>
              {figure.verified && <CheckCircle size={12} className="text-blue-500 flex-shrink-0" />}
            </div>
            <p className="text-ink-muted text-xs truncate">{figure.title}</p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <TrendIcon size={13} className={trendColor} />
            <span className={`font-bold text-sm ${tierColor}`}>{formatScore(figure.score)}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/profile/${figure.figureId}`}>
      <div className={`rounded-xl border ${tierBg} p-5 hover:shadow-md transition-shadow cursor-pointer`}>
        <div className="flex items-start gap-4">
          {rank && (
            <div className="text-center flex-shrink-0 mt-1">
              <span className={`text-2xl font-black ${rank <= 3 ? 'text-ink' : 'text-ink-dim'}`}>
                {rank <= 3 ? ['🥇', '🥈', '🥉'][rank - 1] : `#${rank}`}
              </span>
            </div>
          )}
          <img src={avatarUrl} alt={figure.name} width={52} height={52} className="rounded-full flex-shrink-0 border-2 border-border" />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-ink font-bold text-base">{figure.name}</h3>
                  {figure.verified && <CheckCircle size={14} className="text-blue-500 flex-shrink-0" />}
                </div>
                <p className="text-ink-muted text-xs mt-0.5">{figure.title}</p>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <div className="flex items-center gap-1">
                  <TrendIcon size={14} className={trendColor} />
                  <span className={`text-2xl font-black ${tierColor}`}>{formatScore(figure.score)}</span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${tierBg} ${tierColor} font-medium`}>
                  {getTierLabel(tier)}
                </span>
              </div>
            </div>

            <div className="mt-3"><MeterBar score={figure.score} /></div>

            <div className="mt-3 flex items-center gap-3">
              <span className="text-xs text-ink-muted">
                {getCategoryIcon(figure.category)} {getCategoryLabel(figure.category)}
              </span>
              <span className="text-border">·</span>
              <span className="text-xs text-ink-muted">{figure.region}</span>
              <div className="flex items-center gap-2 ml-auto">
                <span className="flex items-center gap-1 text-xs text-emerald-600">
                  <ThumbsUp size={11} />{figure.supportCount.toLocaleString()}
                </span>
                <span className="flex items-center gap-1 text-xs text-red">
                  <ThumbsDown size={11} />{figure.boycottCount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {figure.recentActions[0] && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-ink-muted">
              <span className={figure.recentActions[0].impact === 'positive' ? 'text-emerald-600' : 'text-red'}>
                {figure.recentActions[0].impact === 'positive' ? '▲ +' : '▼ '}
                {figure.recentActions[0].points}pt
              </span>{' '}
              {figure.recentActions[0].title}
            </p>
          </div>
        )}
      </div>
    </Link>
  );
}
