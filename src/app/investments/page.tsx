'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Loader, Search, MapPin, List } from 'lucide-react';
import InvestmentCard from '@/components/InvestmentCard';
import ShareButtons from '@/components/ShareButtons';
import type { Article, CalendarEvent } from '@/lib/types';

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false, loading: () => <div className="w-full h-full bg-parchment-alt flex items-center justify-center"><Loader className="spin text-ink-dim" size={24} /></div> });

const SECTORS = [
  { v: 'all', l: 'Të gjithë sektorët' },
  { v: 'tourism', l: 'Turizëm' },
  { v: 'real_estate', l: 'Prona' },
  { v: 'infrastructure', l: 'Infrastrukturë' },
  { v: 'energy', l: 'Energji' },
  { v: 'tech', l: 'Teknologji' },
];

export default function InvestmentsPage() {
  const [investments, setInvestments] = useState<Article[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [stats, setStats] = useState({ total: 0, totalValue: '—', contested: 0 });
  const [loading, setLoading] = useState(true);
  const [sector, setSector] = useState('all');
  const [search, setSearch] = useState('');
  const [showMap, setShowMap] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ status: 'published', limit: '100' });
      if (sector !== 'all') params.set('sector', sector);
      if (search) params.set('search', search);

      const [artRes, statsRes, evRes] = await Promise.all([
        fetch(`/api/articles?${params}`).then(r => r.json()),
        fetch('/api/stats').then(r => r.json()),
        fetch('/api/events?status=published').then(r => r.json()),
      ]);

      setInvestments(artRes.articles ?? []);
      setStats(statsRes);
      setEvents(Array.isArray(evRes) ? evRes : []);
    } catch { /* keep previous state */ }
    finally { setLoading(false); }
  }, [sector, search]);

  useEffect(() => { load(); }, [load]);

  const featured = investments.filter(i => i.featured);
  const rest = investments.filter(i => !i.featured);
  const url = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-56px)]">
      {/* Left panel */}
      <div className="w-full lg:w-[420px] lg:flex-shrink-0 flex flex-col border-r border-border overflow-hidden bg-parchment">
        {/* Header */}
        <div className="bg-ink px-4 py-3 flex-shrink-0">
          <div className="flex items-center justify-between mb-2">
            <h1 className="font-serif text-parchment text-base font-bold">Gjurmues Investimesh</h1>
            <button
              className="lg:hidden text-ink-dim hover:text-parchment p-1"
              onClick={() => setShowMap(v => !v)}
              aria-label="Toggle map"
            >
              {showMap ? <List size={18} /> : <MapPin size={18} />}
            </button>
          </div>
          <p className="text-ink-dim text-xs mb-3">Investimet e huaja dhe projektet zhvillimore</p>
          {/* Stats */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { n: stats.total, l: 'Projekte' },
              { n: stats.totalValue, l: 'Vlera Totale' },
              { n: stats.contested, l: 'Kontestuese', red: true },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 rounded-lg p-2 text-center">
                <div className={`font-mono text-sm font-bold ${s.red ? 'text-red' : 'text-parchment'}`}>{s.n}</div>
                <div className="text-ink-dim text-[10px]">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="px-3 py-2 border-b border-border flex-shrink-0 bg-parchment">
          <div className="flex items-center gap-2 bg-parchment-alt border border-border rounded-lg px-3">
            <Search size={14} className="text-ink-dim flex-shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Kërko projekte, investitorë..."
              className="flex-1 py-2 bg-transparent text-sm text-ink placeholder-ink-dim outline-none"
            />
          </div>
        </div>

        {/* Sector chips */}
        <div className="flex gap-2 px-3 py-2 overflow-x-auto scrollbar-none border-b border-border flex-shrink-0">
          {SECTORS.map(({ v, l }) => (
            <button key={v} onClick={() => setSector(v)} className={`chip flex-shrink-0 ${sector === v ? 'active' : ''}`}>{l}</button>
          ))}
        </div>

        {/* Updated + share */}
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-border flex-shrink-0 bg-parchment">
          <span className="font-mono text-[10px] text-ink-dim">Përditësuar: Qershor 2026</span>
          <ShareButtons url={url} text="Gjurmo investimet e huaja në Shqipëri — Shqiponja" />
        </div>

        {/* Feed */}
        <div className={`flex-1 overflow-y-auto overscroll-contain ${showMap ? 'hidden lg:block' : ''}`}>
          {loading ? (
            <div className="flex justify-center py-12"><Loader className="spin text-red" size={24} /></div>
          ) : investments.length === 0 ? (
            <div className="text-center py-12 text-ink-muted text-sm italic">Asnjë investim nuk u gjet.</div>
          ) : (
            <>
              {!search && featured.length > 0 && (
                <>
                  <div className="section-label">Të Veçuara · Më të mëdhatë sipas vlerës</div>
                  {featured.map(a => <InvestmentCard key={a.slug} article={a} />)}
                </>
              )}
              {rest.length > 0 && (
                <>
                  <div className="section-label">{search ? 'Rezultate' : 'Investimet e Fundit'}</div>
                  {rest.map(a => <InvestmentCard key={a.slug} article={a} hideFeatured />)}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Map panel */}
      <div className={`flex-1 relative ${showMap ? 'block' : 'hidden lg:block'}`}>
        <MapView investments={investments} events={events} />

        {/* Map legend */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg border border-border px-3 py-2 text-xs flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red flex-shrink-0" />
            <span className="text-ink-muted">Investime</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green flex-shrink-0" />
            <span className="text-ink-muted">Ngjarje</span>
          </div>
        </div>
      </div>
    </div>
  );
}
