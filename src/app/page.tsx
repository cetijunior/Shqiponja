import Link from 'next/link';
import { ArrowRight, TrendingUp, TrendingDown, Map, FileText, Shield, Eye, Zap } from 'lucide-react';
import ScoreCard from '@/components/ScoreCard';
import { connectDB } from '@/lib/db';
import ArticleModel from '@/lib/models/Article';
import EventModel from '@/lib/models/Event';
import FigureModel from '@/lib/models/Figure';
import { FIGURES_SEED } from '@/lib/figures-seed';
import type { PublicFigure, Article, CalendarEvent } from '@/lib/types';

async function getHomeData() {
  try {
    await connectDB();

    // Seed figures if empty
    const figureCount = await FigureModel.countDocuments();
    if (figureCount === 0) await FigureModel.insertMany(FIGURES_SEED);

    const [allArticles, allFigures, allEvents] = await Promise.all([
      ArticleModel.find({ status: 'published' }).sort({ featured: -1, createdAt: -1 }).limit(50).lean(),
      FigureModel.find().sort({ score: -1 }).lean(),
      EventModel.find({ status: 'published' }).sort({ date: 1 }).lean(),
    ]);

    // Stats
    const total = allArticles.length;
    const contested = allArticles.filter((a: Record<string, unknown>) => a.isContro).length;
    const totalValue = (() => {
      let sum = 0;
      for (const a of allArticles) {
        const m = String((a as Record<string, unknown>).value ?? '').match(/[\d,.]+/);
        if (m) { const n = parseFloat(m[0].replace(/,/g, '')); if (!isNaN(n)) sum += n; }
      }
      if (sum === 0) return '—';
      return sum >= 1000 ? `€${(sum / 1000).toFixed(1)}B` : `€${sum.toFixed(0)}M`;
    })();

    const featured = allArticles.filter((a: Record<string, unknown>) => a.featured).slice(0, 3);
    const topFigures = allFigures.slice(0, 3);
    const bottomFigures = [...allFigures].sort((a, b) => (a as Record<string, number>).score - (b as Record<string, number>).score).slice(0, 3);
    const now = new Date();
    const upcomingEvents = allEvents.filter((e: Record<string, unknown>) => new Date(e.date as string) >= now).slice(0, 3);

    return {
      stats: { total, totalValue, contested },
      featured: JSON.parse(JSON.stringify(featured)) as Article[],
      topFigures: JSON.parse(JSON.stringify(topFigures)) as PublicFigure[],
      bottomFigures: JSON.parse(JSON.stringify(bottomFigures)) as PublicFigure[],
      upcomingEvents: JSON.parse(JSON.stringify(upcomingEvents)) as CalendarEvent[],
    };
  } catch (err) {
    console.error('[home] DB error:', err);
    return {
      stats: { total: 0, totalValue: '—', contested: 0 },
      featured: [],
      topFigures: [],
      bottomFigures: [],
      upcomingEvents: [],
    };
  }
}

export const revalidate = 60;

export default async function HomePage() {
  const { stats, featured, topFigures, bottomFigures, upcomingEvents } = await getHomeData();

  return (
    <div>
      {/* Hero */}
      <section className="bg-ink border-b border-border-dark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2a2a28 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="relative page-container py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-red/10 border border-red/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-red rounded-full animate-pulse" />
            <span className="text-red text-xs font-semibold tracking-widest uppercase">Platforma e Pavarur Shqiptare</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-parchment leading-tight mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
            Transparencë për{' '}
            <span className="gradient-text">Shqipërinë</span>
          </h1>

          <p className="text-ink-dim text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            Gjurmuesi i investimeve, llogaridhënia e figurave publike dhe
            ngjarjet — gjithçka në një platformë. Krijuar për të ndërmarrë
            veprime konkrete.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
            <Link href="/investments" className="btn-primary text-base px-8 py-3">
              Gjurmo Investimet
            </Link>
            <Link href="/figures" className="inline-flex items-center justify-center gap-2 bg-white/10 text-parchment font-semibold px-8 py-3 rounded-lg border border-white/20 hover:bg-white/15 transition-colors text-base">
              Renditja e Figurave
            </Link>
          </div>

          {/* Stats bar */}
          <div className="inline-flex flex-wrap justify-center items-center gap-8 bg-ink/50 border border-border-dark rounded-2xl px-8 py-5">
            {[
              { n: stats.total, l: 'Projekte të Gjurmuara' },
              { n: stats.totalValue, l: 'Vlera Totale' },
              { n: stats.contested, l: 'Marrëveshje Kontestuese', red: true },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className={`font-mono text-2xl font-bold ${s.red ? 'text-red' : 'text-parchment'}`}>{s.n}</div>
                <div className="text-ink-dim text-xs mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Investments */}
      {featured.length > 0 && (
        <section className="page-container py-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-ink mb-1" style={{ fontFamily: 'var(--font-serif)' }}>Investimet Kryesore</h2>
              <p className="text-ink-muted text-sm">Projektet me vlerën më të lartë në gjurmues</p>
            </div>
            <Link href="/investments" className="text-red text-sm flex items-center gap-1 hover:underline">
              Të gjitha <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featured.map((article) => (
              <Link key={article.slug} href={`/project/${article.slug}`} className="block border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-white">
                <div className={`px-4 py-4 h-full ${article.isContro ? 'border-l-4 border-l-red' : article.isApproved ? 'border-l-4 border-l-green' : ''}`}>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="text-base font-bold text-ink leading-snug flex-1" style={{ fontFamily: 'var(--font-serif)' }}>{article.name}</h3>
                    <span className="font-mono text-xs bg-parchment-alt border border-border rounded px-1.5 py-0.5 flex-shrink-0">{article.value}</span>
                  </div>
                  <p className="text-xs text-ink-muted mb-3">{article.investor}</p>
                  <p className="text-sm text-ink leading-relaxed line-clamp-2 mb-3 opacity-75">{article.summaryEN}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {article.chips?.slice(0, 3).map((c, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-parchment-alt text-ink-muted">{c.label}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Figures rankings */}
      <section className="bg-parchment-alt border-y border-border py-12">
        <div className="page-container">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-ink mb-1" style={{ fontFamily: 'var(--font-serif)' }}>Renditja e Figurave Publike</h2>
              <p className="text-ink-muted text-sm">Bazuar mbi veprimet e dokumentuara dhe verifikuara</p>
            </div>
            <Link href="/figures" className="text-red text-sm flex items-center gap-1 hover:underline">
              Renditja e plotë <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="text-emerald-600" size={18} />
                <h3 className="text-base font-bold text-ink">Heronjtë</h3>
                <span className="ml-auto text-xs text-ink-dim">Impakt pozitiv</span>
              </div>
              <div className="flex flex-col gap-2">
                {topFigures.length > 0
                  ? topFigures.map((f, i) => <ScoreCard key={f.figureId} figure={f} rank={i + 1} compact />)
                  : <p className="text-center py-8 text-ink-dim text-sm italic">Duke ngarkuar figurat...</p>
                }
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingDown className="text-red" size={18} />
                <h3 className="text-base font-bold text-ink">Nën Vëzhgim</h3>
                <span className="ml-auto text-xs text-ink-dim">Kanë nevojë për llogari</span>
              </div>
              <div className="flex flex-col gap-2">
                {bottomFigures.length > 0
                  ? bottomFigures.map((f, i) => <ScoreCard key={f.figureId} figure={f} rank={i + 1} compact />)
                  : <p className="text-center py-8 text-ink-dim text-sm italic">Duke ngarkuar figurat...</p>
                }
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <section className="page-container py-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-ink mb-1" style={{ fontFamily: 'var(--font-serif)' }}>Ngjarjet e Ardhshme</h2>
              <p className="text-ink-muted text-sm">Konferenca, tryeza dhe ngjarje civile</p>
            </div>
            <Link href="/events" className="text-red text-sm flex items-center gap-1 hover:underline">
              Të gjitha ngjarjet <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {upcomingEvents.map((ev) => {
              const d = new Date(ev.date);
              return (
                <Link key={ev._id} href={`/events/${ev.slug}`} className="block border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-white">
                  <div className="flex">
                    <div className="bg-ink text-parchment w-20 flex-shrink-0 flex flex-col items-center justify-center py-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-ink-dim">
                        {d.toLocaleString('sq-AL', { month: 'short' })}
                      </span>
                      <span className="text-3xl font-black leading-none mt-1" style={{ fontFamily: 'var(--font-serif)' }}>{d.getDate()}</span>
                    </div>
                    <div className="p-4 flex-1 min-w-0">
                      <h3 className="text-base font-bold text-ink leading-snug mb-1 line-clamp-2" style={{ fontFamily: 'var(--font-serif)' }}>{ev.title}</h3>
                      <p className="text-xs text-ink-muted mb-2">{ev.location}</p>
                      <p className="text-sm text-ink line-clamp-2 opacity-70">{ev.description}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="border-t border-border bg-parchment-alt/50 py-16">
        <div className="page-container">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-ink mb-2" style={{ fontFamily: 'var(--font-serif)' }}>Si Funksionon Shqiponja</h2>
            <p className="text-ink-muted text-base">Transparent. Nga komuniteti. Verifikuar në mënyrë të pavarur.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <FileText className="text-red" size={24} />, title: "Raportimet e Komunitetit", desc: "Çdokush mund të dërgojë dëshmi për veprimet e figurave — pozitive ose negative — me burime për verifikim." },
              { icon: <Shield className="text-red" size={24} />, title: "Verifikimi & Pikëzimi", desc: "Raportimet kryqëzohen me regjistrime zyrtare dhe media të shumta para se t'u caktohen pikë." },
              { icon: <Eye className="text-red" size={24} />, title: "Llogaridhënia Publike", desc: "Pikët janë transparente dhe përditësohen vazhdimisht. Mbështet heronjtë, ndrit dështimet." },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-border rounded-xl p-6">
                <div className="w-11 h-11 bg-red/10 border border-red/20 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-ink mb-2">{item.title}</h3>
                <p className="text-ink-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map CTA */}
      <section className="page-container py-12">
        <div className="bg-ink rounded-2xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#2a2a28 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div className="relative">
            <Map className="text-red mx-auto mb-3" size={32} />
            <h2 className="text-3xl font-black text-parchment mb-3" style={{ fontFamily: 'var(--font-serif)' }}>Shiko Hartën e Investimeve</h2>
            <p className="text-ink-dim text-base mb-6 max-w-md mx-auto">
              Shiko investimet dhe ngjarjet e gjurmuara drejtpërdrejt mbi hartën interaktive të Shqipërisë.
            </p>
            <Link href="/investments" className="btn-primary inline-flex px-8 py-3 text-base">
              Hap Gjurmusin me Hartë
            </Link>
          </div>
        </div>
      </section>

      {/* CTA submit */}
      <section className="page-container pb-16">
        <div className="border border-border rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-red/5">
          <div>
            <Zap className="text-red mb-2" size={24} />
            <h2 className="text-xl font-black text-ink mb-1" style={{ fontFamily: 'var(--font-serif)' }}>Di diçka që ne nuk e dimë?</h2>
            <p className="text-ink-muted text-sm max-w-md">
              Ndihmoni të mbajmë llogaridhënie figurat publike shqiptare.
              Dërgoni dëshmi, raportoni veprime dhe lëreni komunitetin të vendosë.
            </p>
          </div>
          <Link href="/submit" className="btn-primary flex-shrink-0 px-8 py-3 text-base">
            <FileText size={18} />
            Dërgo Raport
          </Link>
        </div>
      </section>
    </div>
  );
}
