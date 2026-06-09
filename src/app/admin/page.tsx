'use client';

import { useState, useEffect } from 'react';
import { Loader, Plus, Trash2, Edit2, Eye, EyeOff } from 'lucide-react';

type Tab = 'investments' | 'events' | 'figures' | 'submissions';

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('investments');
  const [data, setData] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const url = tab === 'investments' ? '/api/articles?limit=100' : tab === 'submissions' ? '/api/submissions' : `/api/${tab}`;
      const res = await fetch(url);
      const d = await res.json();
      setData(Array.isArray(d) ? d : d.articles ?? []);
    } catch { setData([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [tab]);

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
        <h1 className="font-serif text-3xl font-black text-ink mb-1">Paneli i Administrimit</h1>
        <p className="text-ink-muted text-sm">Menaxho investimet, ngjarjet, figurat dhe raportimet</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-parchment-alt border border-border rounded-xl p-1 mb-8 w-fit">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === t.id ? 'bg-ink text-parchment' : 'text-ink-muted hover:text-ink'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* New entry button */}
      {tab !== 'submissions' && (
        <button onClick={() => setShowForm(v => !v)} className="btn-primary mb-6 gap-2">
          <Plus size={16} /> {showForm ? 'Mbyll formularin' : 'Shto të re'}
        </button>
      )}

      {/* Quick add form for investments */}
      {showForm && tab === 'investments' && (
        <div className="border border-border rounded-xl bg-white p-6 mb-6">
          <h3 className="font-serif text-lg font-bold text-ink mb-4">Projekt i Ri</h3>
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
              setForm({});
              setShowForm(false);
              load();
            }} className="btn-primary">Krijo Projektin</button>
            <button onClick={() => { setForm({}); setShowForm(false); }} className="btn-secondary">Anulo</button>
          </div>
        </div>
      )}

      {/* Quick add form for events */}
      {showForm && tab === 'events' && (
        <div className="border border-border rounded-xl bg-white p-6 mb-6">
          <h3 className="font-serif text-lg font-bold text-ink mb-4">Ngjarje e Re</h3>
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
              setForm({});
              setShowForm(false);
              load();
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
                {tab === 'submissions' && <th className="px-4 py-3 text-left text-xs text-ink-dim uppercase tracking-widest font-semibold hidden sm:table-cell">Veprimi</th>}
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
                  {tab === 'submissions' && <td className="px-4 py-3 text-ink-muted text-xs hidden sm:table-cell truncate max-w-xs">{item.actionTitle}</td>}
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className={`badge ${item.status === 'published' ? 'badge-approved' : 'badge-region'}`}>
                      {item.status ?? 'pending'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {(tab === 'investments' || tab === 'events') && (
                        <button onClick={() => togglePublish(item)} className="p-1.5 text-ink-dim hover:text-ink rounded transition-colors" title={item.status === 'published' ? 'Fshih' : 'Publiko'}>
                          {item.status === 'published' ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      )}
                      {tab !== 'submissions' && (
                        <button onClick={() => deleteItem(item)} className="p-1.5 text-red/60 hover:text-red rounded transition-colors" title="Fshij">
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
