'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Users, Calendar, ArrowLeft, Send } from 'lucide-react';
import ShareButtons from '@/components/ShareButtons';
import type { CalendarEvent } from '@/lib/types';

const RSVP_KEY = 'shqiponja_rsvped';
function getRsvped(): string[] { try { return JSON.parse(localStorage.getItem(RSVP_KEY) ?? '[]'); } catch { return []; } }
function setRsvped(s: string[]) { localStorage.setItem(RSVP_KEY, JSON.stringify(s)); }

export default function EventDetailPage({ params }: { params: { slug: string } }) {
  const [event, setEvent] = useState<CalendarEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [rsvped, setRsvpedState] = useState<string[]>([]);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setRsvpedState(getRsvped());
    fetch(`/api/events?slug=${params.slug}`)
      .then(r => r.json())
      .then(d => setEvent(d._id ? d : null))
      .finally(() => setLoading(false));
  }, [params.slug]);

  const toggleRsvp = async () => {
    if (!event || pending) return;
    const wasRsvped = rsvped.includes(event.slug);
    setPending(true);
    try {
      const res = await fetch(`/api/events/${event.slug}/rsvp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ undo: wasRsvped }) });
      const data = await res.json();
      setEvent(prev => prev ? { ...prev, rsvpCount: data.rsvpCount } : prev);
      const newRsvped = wasRsvped ? rsvped.filter(s => s !== event.slug) : [...rsvped, event.slug];
      setRsvpedState(newRsvped);
      setRsvped(newRsvped);
    } catch { /* ignore */ }
    finally { setPending(false); }
  };

  if (loading) return <div className="flex justify-center py-32"><div className="w-7 h-7 border-2 border-red border-t-transparent rounded-full spin" /></div>;
  if (!event) return (
    <div className="page-container py-20 text-center">
      <p className="text-ink-muted mb-4">Ngjarja nuk u gjet.</p>
      <Link href="/events" className="text-red hover:underline">← Kthehu te ngjarjet</Link>
    </div>
  );

  const d = new Date(event.date);
  const past = d < new Date();
  const isRsvped = rsvped.includes(event.slug);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const spotsLeft = event.maxCapacity - event.rsvpCount;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(event.title + ' — ' + d.toLocaleDateString('sq-AL') + ' · ' + event.location)}`;

  return (
    <div className="bg-parchment min-h-screen">
      {/* Sticky nav */}
      <div className="sticky top-14 z-10 bg-ink border-b border-border-dark px-4 py-3 flex justify-between items-center">
        <Link href="/events" className="text-parchment text-sm flex items-center gap-1.5 hover:opacity-70 transition-opacity">
          <ArrowLeft size={15} /> Kthehu te ngjarjet
        </Link>
        <ShareButtons url={url} text={event.title} />
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Date chip */}
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-ink text-parchment rounded-xl px-4 py-3 text-center">
            <div className="text-xs uppercase tracking-widest text-ink-dim font-bold">{d.toLocaleString('sq-AL', { month: 'short' })}</div>
            <div className="font-serif text-3xl font-black leading-none">{d.getDate()}</div>
          </div>
          <div>
            <span className={`badge mb-1 inline-block ${past ? 'badge-contro' : 'badge-approved'}`}>{past ? 'E Kaluar' : 'Ngjarje e Ardhshme'}</span>
            <div className="flex items-center gap-1.5 text-sm text-ink-muted">
              <Calendar size={14} />{d.toLocaleDateString('sq-AL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} · {d.toLocaleTimeString('sq-AL', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>

        <h1 className="font-serif text-4xl font-black text-ink leading-tight mb-3">{event.title}</h1>
        <div className="flex items-center gap-1.5 text-ink-muted text-sm mb-8"><MapPin size={15} />{event.location}</div>

        {/* Telegram CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8">
          <div>
            <strong className="text-sm text-ink block mb-1">Ndaj ngjarjen në Telegram</strong>
            <p className="text-xs text-ink-muted">Ideal për grupe dhe kanale investitorësh.</p>
          </div>
          <a href={telegramUrl} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#229ED9] text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity">
            <Send size={15} /> Ndaj në Telegram
          </a>
        </div>

        {/* RSVP Panel */}
        {!past && (
          <div className="flex flex-wrap items-center justify-between gap-4 bg-parchment-alt border border-border rounded-xl p-5 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Users size={16} className="text-ink-muted" />
                <span className="text-ink font-bold text-lg">{event.rsvpCount}</span>
                <span className="text-ink-muted text-sm">pjesëmarrës</span>
              </div>
              {spotsLeft > 0 && <p className="text-xs text-ink-dim">{spotsLeft} vende të lira</p>}
            </div>
            <button onClick={toggleRsvp} disabled={pending}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-colors ${isRsvped ? 'bg-parchment border border-border text-ink-muted hover:border-ink-muted' : 'bg-red text-white hover:bg-red-dark'}`}>
              {pending ? '…' : isRsvped ? '✓ RSVP e konfirmuar — Anulo' : 'Konfirmo Pjesëmarrjen'}
            </button>
          </div>
        )}

        {/* Description */}
        <div className="prose prose-sm max-w-none">
          <p className="text-base leading-relaxed text-ink/80">{event.description}</p>
        </div>
      </div>
    </div>
  );
}
