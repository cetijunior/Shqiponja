export type Category =
  | "politician" | "businessman" | "activist" | "local-hero"
  | "media" | "celebrity" | "official" | "ngo";

export type ScoreTier =
  | "champion" | "hero" | "positive" | "neutral"
  | "negative" | "harmful" | "villain";

export type Trend = "up" | "down" | "stable";
export type ImpactType = "positive" | "negative" | "neutral";

export interface Action {
  date: string;
  title: string;
  description: string;
  impact: ImpactType;
  points: number;
  verified: boolean;
  source?: string;
  category: string;
}

export interface ScoreHistory { period: string; score: number; }

export interface PublicFigure {
  figureId: string;
  name: string;
  title: string;
  category: Category;
  score: number;
  weeklyScore: number;
  monthlyScore: number;
  yearlyScore: number;
  trend: Trend;
  trendPoints: number;
  bio: string;
  region: string;
  recentActions: Action[];
  scoreHistory: ScoreHistory[];
  submissionsCount: number;
  supportCount: number;
  boycottCount: number;
  verified: boolean;
  tags: string[];
}

export interface ArticleChip { label: string; labelAL?: string; class: string; }

export interface Article {
  _id: string;
  slug: string;
  name: string;
  value: string;
  investor: string;
  coords: [number, number];
  summaryEN: string;
  summaryAL: string;
  chips: ArticleChip[];
  sector: string;
  isContro: boolean;
  isApproved: boolean;
  featured: boolean;
  articleHtml: { en: string; al: string };
  status: string;
  publishedAt: string | null;
  createdAt: string;
}

export interface CalendarEvent {
  _id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  location: string;
  coords: [number, number];
  rsvpCount: number;
  maxCapacity: number;
  status: string;
  featured: boolean;
}

export interface Submission {
  _id: string;
  figureName: string;
  figureTitle: string;
  category: Category;
  actionTitle: string;
  actionDescription: string;
  impact: ImpactType;
  source: string;
  submitterEmail: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export const CATEGORIES: { id: Category; label: string; icon: string }[] = [
  { id: "politician",  label: "Politikanë",          icon: "🏛️" },
  { id: "businessman", label: "Biznesmen",            icon: "💼" },
  { id: "activist",   label: "Aktivistë",            icon: "✊" },
  { id: "local-hero", label: "Heronj Lokalë",        icon: "🌟" },
  { id: "media",      label: "Media & Gazetari",     icon: "📰" },
  { id: "official",   label: "Zyrtarë Publikë",      icon: "🏢" },
  { id: "ngo",        label: "OJQ / Shoqëri Civile", icon: "🤝" },
  { id: "celebrity",  label: "Personalitete",        icon: "🎬" },
];
