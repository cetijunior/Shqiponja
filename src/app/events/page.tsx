'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Users, Loader, ChevronRight, Send, Search } from 'lucide-react';
import type { CalendarEvent } from '@/lib/types';

const RSVP_KEY = 'shqiponja_rsvped';

function getRsvped(): string[] {
  try { return JSON.parse(localStorage.getItem(RSVP_KEY) ?? '[]'); } catch { return []; }
}
function setRsvped(slugs: string[]) {
  localStorage.setItem(RSVP_KEY, JSON.stringify(slugs));
}

export default function EventsPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [rsvped, setRsvpedState] = useState<string[]>([]);
  const [pending, setPending] = useState<Set<string>>(new Set());

  useEffect(() => {
    setRsvpedState(getRsvped());
    fetch('/api/events?status=published')
      .then(r => r.json())
      .then(d => setEvents(Array.isArray(d) ? d : []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = events.filter(ev =>
    !search.trim() ||
    [ev.title, ev.location, ev.description].some(f => f?.toLowerCase().includes(search.toLowerCase()))
  );

  const toggleRsvp = async (e: React.MouseEvent, slug: string, rsvpCount: number) => {
    e.preventDefault();
    if (pending.has(slug)) return;
    const wasRsvped = rsvped.includes(slug);
    setPending(prev => new Set(prev).add(slug));
    try {
      const res = await fetch(`/api/events/${slug}/rsvp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ undo: wasRsvped }) });
      const data = await res.json();
      setEvents(prev => prev.map(ev => ev.slug === slug ? { ...ev, rsvpCount: data.rsvpCount } : ev));
      const newRsvped = wasRsvped ? rsvped.filter(s => s !== slug) : [...rsvped, slug];
      setRsvpedState(newRsvped);
      setRsvped(newRsvped);
    } catch { /* ignore */ }
    finally { setPending(prev => { const n = new Set(prev); n.delete(slug); return n; }); }
  };

  return (
    <div className="page-container py-10">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-widest text-ink-dim font-semibold mb-2">Shqiponja</p>
        <h1 className="font-serif text-3xl font-black text-ink mb-2">Ngjarjet</h1>
        <p className="text-ink-muted">Konferenca, tryeza diskutimi dhe ngjarje civike lidhur me zhvillimet në Shqipëri.</p>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 bg-parchment-alt border border-border rounded-xl px-4 mb-8 max-w-md">
        <Search size={15} className="text-ink-dim flex-shrink-0" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Kërko ngjarje sipas titullit, vendndodhjes..."
          className="flex-1 py-2.5 bg-transparent text-sm text-ink placeholder-ink-dim outline-none" />
      </div>

      {error && <p className="text-red text-sm mb-4">{error}</p>}

      {loading ? (
        <div className="flex justify-center py-20"><Loader className="spin text-red" size={28} /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-ink-muted italic">{search ? 'Asnjë ngjarje nuk përputhet me kërkimin.' : 'Nuk ka ngjarje të planifikuara.'}</div>
      ) : (
        <div className="flex flex-col gap-5">
          {filtered.map(event => {
            const d = new Date(event.date);
            const past = d < new Date();
            const isRsvped = rsvped.includes(event.slug);
            const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(`${typeof window !== 'undefined' ? window.location.origin : ''}/events/${event.slug}`)}&text=${encodeURIComponent(event.title)}`;

            return (
              <article key={event._id} className="border border-border rounded-2xl overflow-hidden bg-white hover:shadow-md transition-shadow">
                <Link href={`/events/${event.slug}`} className="flex flex-col sm:flex-row">
                  {/* Date block */}
                  <div className="bg-ink text-parchment w-full sm:w-24 flex-shrink-0 flex sm:flex-col items-center justify-center py-4 gap-2 sm:gap-0">
                    <span className="text-xs font-bold uppercase tracking-widest text-ink-dim">
                      {d.toLocaleString('sq-AL', { month: 'short' })}
                    </span>
                    <span className="font-serif text-3xl font-black leading-none sm:mt-1">{d.getDate()}</span>
                  </div>

                  {/* Body */}
                  <div className="flex-1 p-5 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`badge ${past ? 'badge-contro' : 'badge-approved'}`}>{past ? 'E Kaluar' : 'Në Vijim'}</span>
                      <span className="text-xs text-ink-dim font-medium">{d.toLocaleTimeString('sq-AL', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <h2 className="font-serif text-xl font-bold text-ink mb-2 leading-snug">{event.title}</h2>
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted mb-2">
                      <MapPin size={13} />{event.location}
                    </div>
                    <p className="text-sm text-ink/70 leading-relaxed line-clamp-2 mb-3">{event.description}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                        <Users size={13} />
                        <strong className="text-ink">{event.rsvpCount}</strong> pjesëmarrës
                      </span>
                      <span className="text-xs font-semibold text-red flex items-center gap-1">Detajet <ChevronRight size={14} /></span>
                    </div>
                  </div>
                </Link>

                {/* Actions */}
                <div className="flex items-center gap-3 px-5 py-3 border-t border-border bg-parchment-alt/50">
                  <a href={telegramUrl} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#229ED9] text-white text-xs font-bold hover:opacity-90 transition-opacity">
                    <Send size={13} /> Telegram
                  </a>
                  {!past && (
                    <button onClick={e => toggleRsvp(e, event.slug, event.rsvpCount)} disabled={pending.has(event.slug)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${isRsvped ? 'bg-parchment border border-border text-ink-muted hover:border-ink-muted' : 'bg-red text-white hover:bg-red-dark'}`}>
                      {pending.has(event.slug) ? '…' : isRsvped ? 'Anulo RSVP' : 'RSVP Tani'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
