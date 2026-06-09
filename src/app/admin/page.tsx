'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Loader, Plus, Trash2, Eye, EyeOff,
  CheckCircle, XCircle, Clock, ExternalLink,
  ChevronDown, ChevronUp, RotateCcw,
} from 'lucide-react';
import type { Submission } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';

type Tab = 'investments' | 'events' | 'figures' | 'submissions';
type SubFilter = 'all' | 'pending' | 'approved' | 'rejected';

const IMPACT_STYLES: Record<string, string> = {
  positive: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  negative: 'bg-red/10 text-red border-red/20',
  neutral: 'bg-amber-50 text-amber-700 border-amber-200',
};
const IMPACT_LABELS: Record<string, string> = { positive: 'Pozitiv', negative: 'Negativ', neutral: 'I Përzier' };
const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  rejected: 'bg-red/10 text-red border-red/20',
};
const STATUS_LABELS: Record<string, string> = { pending: 'Në pritje', approved: 'Aprovuar', rejected: 'Refuzuar' };

function getCategoryLabel(id: string) {
  return CATEGORIES.find(c => c.id === id)?.label ?? id;
}

function SubmissionsPanel() {
  const [filter, setFilter] = useState<SubFilter>('pending');
  const [items, setItems] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [actioning, setActioning] = useState<string | null>(null);
  const [counts, setCounts] = useState({ all: 0, pending: 0, approved: 0, rejected: 0 });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/submissions');
      const all: Submission[] = await res.json();
      setCounts({
        all: all.length,
        pending: all.filter(s => s.status === 'pending').length,
        approved: all.filter(s => s.status === 'approved').length,
        rejected: all.filter(s => s.status === 'rejected').length,
      });
      setItems(all);
    } catch { setItems([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  const setStatus = async (id: string, status: 'approved' | 'rejected' | 'pending') => {
    setActioning(id);
    try {
      await fetch(`/api/submissions?id=${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      await loadAll();
    } finally { setActioning(null); }
  };

  const deleteItem = async (id: string) => {
    if (!confirm('Fshij këtë raport përgjithmonë?')) return;
    setActioning(id);
    try {
      await fetch(`/api/submissions?id=${id}`, { method: 'DELETE' });
      await loadAll();
    } finally { setActioning(null); }
  };

  const visible = filter === 'all' ? items : items.filter(s => s.status === filter);

  const FILTERS: { id: SubFilter; label: string }[] = [
    { id: 'pending', label: `Në pritje (${counts.pending})` },
    { id: 'approved', label: `Aprovuar (${counts.approved})` },
    { id: 'rejected', label: `Refuzuar (${counts.rejected})` },
    { id: 'all', label: `Të gjitha (${counts.all})` },
  ];

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
              filter === f.id ? 'bg-ink text-parchment border-ink' : 'bg-white text-ink-muted border-border hover:border-ink-muted'
            }`}>
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader className="spin text-red" size={24} /></div>
      ) : visible.length === 0 ? (
        <div className="text-center py-16 text-ink-muted italic border border-border rounded-2xl">
          Asnjë raport {filter !== 'all' ? STATUS_LABELS[filter].toLowerCase() : ''}.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map(sub => {
            const isOpen = expanded === sub._id;
            const busy = actioning === sub._id;
            const date = new Date(sub.createdAt).toLocaleDateString('sq-AL', { day: 'numeric', month: 'short', year: 'numeric' });
            return (
              <div key={sub._id}
                className={`border rounded-2xl bg-white overflow-hidden transition-shadow ${
                  sub.status === 'pending' ? 'border-amber-200' : sub.status === 'approved' ? 'border-emerald-200' : 'border-red/20'
                }`}>
                {/* Card header — always visible */}
                <div className="px-5 py-4 flex items-start gap-4">
                  {/* Impact dot */}
                  <div className={`mt-1 w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                    sub.impact === 'positive' ? 'bg-emerald-500' : sub.impact === 'negative' ? 'bg-red' : 'bg-amber-400'
                  }`} />

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-bold text-ink">{sub.figureName}</span>
                      <span className="text-ink-dim text-sm">·</span>
                      <span className="text-ink-muted text-sm">{sub.figureTitle}</span>
                      <span className={`badge border text-xs ${IMPACT_STYLES[sub.impact]}`}>{IMPACT_LABELS[sub.impact]}</span>
                      <span className={`badge border text-xs ${STATUS_STYLES[sub.status]}`}>
                        {sub.status === 'pending' && <Clock size={10} className="inline mr-1" />}
                        {sub.status === 'approved' && <CheckCircle size={10} className="inline mr-1" />}
                        {sub.status === 'rejected' && <XCircle size={10} className="inline mr-1" />}
                        {STATUS_LABELS[sub.status]}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-ink leading-snug">{sub.actionTitle}</p>
                    <p className="text-xs text-ink-dim mt-0.5">{getCategoryLabel(sub.category)} · {date}</p>
                  </div>

                  <button onClick={() => setExpanded(isOpen ? null : sub._id)}
                    className="flex-shrink-0 text-ink-dim hover:text-ink p-1 transition-colors mt-0.5">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>

                {/* Expanded detail */}
                {isOpen && (
                  <div className="px-5 pb-5 border-t border-border">
                    <div className="pt-4 space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-ink-dim uppercase tracking-wider mb-1">Përshkrimi</p>
                        <p className="text-sm text-ink leading-relaxed">{sub.actionDescription}</p>
                      </div>

                      {sub.source && (
                        <div>
                          <p className="text-xs font-semibold text-ink-dim uppercase tracking-wider mb-1">Burimi</p>
                          <a href={sub.source.startsWith('http') ? sub.source : `https://${sub.source}`}
                            target="_blank" rel="noopener noreferrer"
                            className="text-sm text-red hover:underline inline-flex items-center gap-1 break-all">
                            {sub.source} <ExternalLink size={12} />
                          </a>
                        </div>
                      )}

                      {sub.submitterEmail && (
                        <div>
                          <p className="text-xs font-semibold text-ink-dim uppercase tracking-wider mb-1">Dërgues</p>
                          <p className="text-sm text-ink-muted">{sub.submitterEmail}</p>
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                        {sub.status !== 'approved' && (
                          <button onClick={() => setStatus(sub._id, 'approved')} disabled={busy}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 transition-colors disabled:opacity-50">
                            <CheckCircle size={14} /> Aprovo
                          </button>
                        )}
                        {sub.status !== 'rejected' && (
                          <button onClick={() => setStatus(sub._id, 'rejected')} disabled={busy}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red text-white text-sm font-semibold hover:bg-red-dark transition-colors disabled:opacity-50">
                            <XCircle size={14} /> Refuzo
                          </button>
                        )}
                        {sub.status !== 'pending' && (
                          <button onClick={() => setStatus(sub._id, 'pending')} disabled={busy}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-parchment-alt text-ink-muted text-sm font-semibold border border-border hover:border-ink-muted transition-colors disabled:opacity-50">
                            <RotateCcw size={14} /> Kthe në pritje
                          </button>
                        )}
                        <button onClick={() => deleteItem(sub._id)} disabled={busy}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-red text-sm font-semibold border border-red/30 hover:bg-red/5 transition-colors disabled:opacity-50 ml-auto">
                          <Trash2 size={14} /> Fshij
                        </button>
                        {busy && <Loader className="spin text-ink-dim self-center" size={16} />}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('investments');
  const [data, setData] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    if (tab === 'submissions') return;
    setLoading(true);
    try {
      const url = tab === 'investments' ? '/api/articles?limit=100' : `/api/${tab}`;
      const res = await fetch(url);
      const d = await res.json();
      setData(Array.isArray(d) ? d : d.articles ?? []);
    } catch { setData([]); }
    finally { setLoading(false); }
  }, [tab]);

  useEffect(() => { load(); }, [load]);

  const togglePublish = async (item: Record<string, string>) => {
    const isArticle = tab === 'investments';
    const isEvent = tab === 'events';
    if (!isArticle && !isEvent) return;
    const endpoint = isArticle ? `/api/articles?slug=${item.slug}` : `/api/events?slug=${item.slug}`;
    const newStatus = item.status === 'published' ? 'draft' : 'published';
    await fetch(endpoint, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: newStatus }) });
    load();
  };

  const deleteItem = async (item: Record<string, string>) => {
    if (!confirm('Jeni i sigurt?')) return;
    const isArticle = tab === 'investments';
    const isEvent = tab === 'events';
    const isFigure = tab === 'figures';
    if (!isArticle && !isEvent && !isFigure) return;
    const endpoint = isArticle ? `/api/articles?slug=${item.slug}` : isEvent ? `/api/events?slug=${item.slug}` : `/api/figures?id=${item.figureId}`;
    await fetch(endpoint, { method: 'DELETE' });
    load();
  };

  const TABS: { id: Tab; label: string }[] = [
    { id: 'investments', label: 'Investimet' },
    { id: 'events', label: 'Ngjarjet' },
    { id: 'figures', label: 'Figurat' },
    { id: 'submissions', label: 'Raportimet' },
  ];

  return (
    <div className="page-container py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-ink mb-1" style={{ fontFamily: 'var(--font-serif)' }}>Paneli i Administrimit</h1>
        <p className="text-ink-muted text-sm">Menaxho investimet, ngjarjet, figurat dhe raportimet</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-parchment-alt border border-border rounded-xl p-1 mb-8 w-fit">
        {TABS.map(t => (
          <button key={t.id} onClick={() => { setTab(t.id); setShowForm(false); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === t.id ? 'bg-ink text-parchment' : 'text-ink-muted hover:text-ink'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Submissions tab — full panel */}
      {tab === 'submissions' && <SubmissionsPanel />}

      {/* Other tabs */}
      {tab !== 'submissions' && (
        <>
          <button onClick={() => setShowForm(v => !v)} className="btn-primary mb-6 gap-2">
            <Plus size={16} /> {showForm ? 'Mbyll formularin' : 'Shto të re'}
          </button>

          {/* Quick add form for investments */}
          {showForm && tab === 'investments' && (
            <div className="border border-border rounded-xl bg-white p-6 mb-6">
              <h3 className="text-lg font-bold text-ink mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Projekt i Ri</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[['name', 'Emri i Projektit *'], ['investor', 'Investitori *'], ['value', 'Vlera (p.sh. €1.4B)'], ['slug', 'Slug URL (p.sh. projekti-sazan)'], ['sector', 'Sektori'], ['summaryEN', 'Përmbledhje (EN)']].map(([k, l]) => (
                  <div key={k} className={k === 'summaryEN' ? 'sm:col-span-2' : ''}>
                    <label className="block text-xs font-medium text-ink-muted mb-1">{l}</label>
                    {k === 'summaryEN' ? (
                      <textarea value={form[k] ?? ''} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} rows={3} className="w-full bg-parchment-alt border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-red resize-none" />
                    ) : (
                      <input value={form[k] ?? ''} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} className="w-full bg-parchment-alt border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-red" />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={async () => {
                  if (!form.name || !form.investor || !form.slug) return alert('Emri, investitori dhe slug-u janë të detyrueshme');
                  await fetch('/api/articles', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, status: 'draft' }) });
                  setForm({}); setShowForm(false); load();
                }} className="btn-primary">Krijo Projektin</button>
                <button onClick={() => { setForm({}); setShowForm(false); }} className="btn-secondary">Anulo</button>
              </div>
            </div>
          )}

          {/* Quick add form for events */}
          {showForm && tab === 'events' && (
            <div className="border border-border rounded-xl bg-white p-6 mb-6">
              <h3 className="text-lg font-bold text-ink mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Ngjarje e Re</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[['title', 'Titulli *'], ['slug', 'Slug URL *'], ['location', 'Vendndodhja *'], ['date', 'Data dhe Ora *'], ['description', 'Përshkrimi *']].map(([k, l]) => (
                  <div key={k} className={k === 'description' ? 'sm:col-span-2' : ''}>
                    <label className="block text-xs font-medium text-ink-muted mb-1">{l}</label>
                    {k === 'description' ? (
                      <textarea value={form[k] ?? ''} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} rows={3} className="w-full bg-parchment-alt border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-red resize-none" />
                    ) : (
                      <input type={k === 'date' ? 'datetime-local' : 'text'} value={form[k] ?? ''} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} className="w-full bg-parchment-alt border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-red" />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={async () => {
                  if (!form.title || !form.slug || !form.date) return alert('Titulli, slug-u dhe data janë të detyrueshme');
                  await fetch('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, status: 'draft' }) });
                  setForm({}); setShowForm(false); load();
                }} className="btn-primary">Krijo Ngjarjen</button>
                <button onClick={() => { setForm({}); setShowForm(false); }} className="btn-secondary">Anulo</button>
              </div>
            </div>
          )}

          {/* Data table */}
          {loading ? (
            <div className="flex justify-center py-16"><Loader className="spin text-red" size={24} /></div>
          ) : data.length === 0 ? (
            <div className="text-center py-16 text-ink-muted italic">Asnjë rekord nuk u gjet.</div>
          ) : (
            <div className="border border-border rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-parchment-alt border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-ink-dim uppercase tracking-widest font-semibold">Emri</th>
                    {tab === 'investments' && <th className="px-4 py-3 text-left text-xs text-ink-dim uppercase tracking-widest font-semibold hidden sm:table-cell">Vlera</th>}
                    <th className="px-4 py-3 text-left text-xs text-ink-dim uppercase tracking-widest font-semibold hidden sm:table-cell">Statusi</th>
                    <th className="px-4 py-3 text-right text-xs text-ink-dim uppercase tracking-widest font-semibold">Veprime</th>
                  </tr>
                </thead>
                <tbody>
                  {(data as Record<string, string>[]).map((item, i) => (
                    <tr key={i} className="border-b border-border/50 hover:bg-parchment transition-colors">
                      <td className="px-4 py-3 font-medium text-ink">
                        {item.name || item.title || item.figureName || item.figureId || '—'}
                      </td>
                      {tab === 'investments' && <td className="px-4 py-3 text-ink-muted font-mono text-xs hidden sm:table-cell">{item.value}</td>}
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className={`badge ${item.status === 'published' ? 'badge-approved' : 'badge-region'}`}>
                          {item.status ?? '—'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {(tab === 'investments' || tab === 'events') && (
                            <button onClick={() => togglePublish(item)} className="p-1.5 text-ink-dim hover:text-ink rounded transition-colors" title={item.status === 'published' ? 'Fshih' : 'Publiko'}>
                              {item.status === 'published' ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                          )}
                          <button onClick={() => deleteItem(item)} className="p-1.5 text-red/60 hover:text-red rounded transition-colors" title="Fshij">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
