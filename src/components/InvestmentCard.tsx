import Link from 'next/link';
import type { Article } from '@/lib/types';

interface Props { article: Article; hideFeatured?: boolean; }

export default function InvestmentCard({ article, hideFeatured = false }: Props) {
  return (
    <div className={`px-4 py-4 border-b border-border bg-parchment hover:bg-white transition-colors ${article.isContro ? 'border-l-4 border-l-red pl-3' : article.isApproved ? 'border-l-4 border-l-green pl-3' : ''}`}>
      {!hideFeatured && article.featured && (
        <div className="inline-block text-xs uppercase tracking-wider bg-ink text-parchment px-2.5 py-0.5 rounded mb-2">
          Marrëveshja Kryesore
        </div>
      )}
      <div className="flex justify-between items-start gap-3 mb-1.5">
        <h3 className="font-serif text-base leading-snug text-ink font-bold flex-1">{article.name}</h3>
        <span className="font-mono text-xs font-semibold bg-parchment-alt border border-border rounded px-1.5 py-0.5 flex-shrink-0">{article.value}</span>
      </div>
      <p className="text-xs text-ink-muted mb-2">{article.investor}</p>
      <p className="text-sm text-ink/80 leading-relaxed mb-3 line-clamp-2">{article.summaryEN}</p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {article.chips?.map((c, i) => (
          <span key={i} className={`badge badge-${c.class}`}>{c.label}</span>
        ))}
      </div>
      <Link href={`/project/${article.slug}`} className="text-xs text-red font-semibold hover:underline inline-flex items-center gap-1">
        Lexo më shumë →
      </Link>
    </div>
  );
}
