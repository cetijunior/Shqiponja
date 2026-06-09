import type { ScoreTier } from './types';

export function getScoreTier(score: number): ScoreTier {
  if (score >= 90) return 'champion';
  if (score >= 60) return 'hero';
  if (score >= 30) return 'positive';
  if (score >= -30) return 'neutral';
  if (score >= -60) return 'negative';
  if (score >= -90) return 'harmful';
  return 'villain';
}

export function getTierColor(tier: ScoreTier): string {
  const map: Record<ScoreTier, string> = {
    champion: 'text-yellow-400',
    hero:     'text-emerald-400',
    positive: 'text-green-500',
    neutral:  'text-gray-300',
    negative: 'text-orange-400',
    harmful:  'text-red-400',
    villain:  'text-red-600',
  };
  return map[tier];
}

export function getTierBg(tier: ScoreTier): string {
  const map: Record<ScoreTier, string> = {
    champion: 'bg-yellow-500/5 border-yellow-500/20',
    hero:     'bg-emerald-500/5 border-emerald-500/20',
    positive: 'bg-green-500/5 border-green-500/15',
    neutral:  'bg-white/5 border-white/10',
    negative: 'bg-orange-500/5 border-orange-500/15',
    harmful:  'bg-red-500/5 border-red-500/15',
    villain:  'bg-red-900/10 border-red-700/20',
  };
  return map[tier];
}

export function getTierLabel(tier: ScoreTier): string {
  const map: Record<ScoreTier, string> = {
    champion: 'Kampion', hero: 'Hero', positive: 'Pozitiv',
    neutral: 'Neutral', negative: 'Negativ', harmful: 'Dëmshëm', villain: 'Keqbërës',
  };
  return map[tier];
}

export function getCategoryLabel(cat: string): string {
  const map: Record<string, string> = {
    politician:  'Politikë',    businessman: 'Biznes',
    activist:    'Aktivizëm',   'local-hero': 'Hero Lokal',
    media:       'Media',       official:    'Zyrtar',
    ngo:         'OJQ',         celebrity:   'Personalitet',
  };
  return map[cat] ?? cat;
}

export function getCategoryIcon(cat: string): string {
  const map: Record<string, string> = {
    politician: '🏛️', businessman: '💼', activist: '✊',
    'local-hero': '🌟', media: '📰', official: '🏢',
    ngo: '🤝', celebrity: '🎬',
  };
  return map[cat] ?? '👤';
}

export function formatScore(score: number): string {
  return score > 0 ? `+${score}` : `${score}`;
}

export function getAvatarUrl(name: string): string {
  return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=1a1a18&textColor=F5F2EB&fontSize=40`;
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
