'use client';

import { useState } from 'react';
import { CheckCircle, AlertTriangle, Send, Info } from 'lucide-react';
import { CATEGORIES } from '@/lib/types';
import type { Category, ImpactType } from '@/lib/types';

type Step = 1 | 2 | 3;

export default function SubmitPage() {
  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState({
    figureName: '', figureTitle: '', category: '' as Category | '',
    actionTitle: '', actionDescription: '', impact: '' as ImpactType | '',
    source: '', submitterEmail: '', agree: false,
  });

  const update = (k: string, v: string | boolean) => setForm(prev => ({ ...prev, [k]: v }));

  const canNext1 = form.figureName.trim().length > 0 && form.figureTitle.trim().length > 0 && form.category !== '';
  const canNext2 = form.actionTitle.trim().length > 0 && form.actionDescription.trim().length > 0 && form.impact !== '';
  const canSubmit = form.agree;

  const step2Missing = [
    !form.actionTitle.trim() && 'Titulli i veprimit',
    !form.actionDescription.trim() && 'Përshkrimi i plotë',
    !form.impact && 'Impakti (Pozitiv / Negativ / I Përzier)',
  ].filter(Boolean) as string[];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const { agree: _, ...payload } = form;
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Server error');
      setSubmitted(true);
    } catch {
      setSubmitError('Ndodhi një gabim gjatë dërgimit. Ju lutemi provoni përsëri.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-300 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-emerald-600" size={32} />
        </div>
        <h1 className="font-serif text-2xl font-black text-ink mb-2">Raporti u Dërgua!</h1>
        <p className="text-ink-muted mb-6 leading-relaxed">
          Faleminderit! Raporti juaj për <strong>{form.figureName}</strong> do të shqyrtohet nga ekipi ynë i verifikimit brenda 48 orësh.
        </p>
        <div className="bg-parchment-alt border border-border rounded-xl p-4 text-left mb-6">
          <h3 className="text-ink font-semibold text-sm mb-2">Çfarë ndodh tani?</h3>
          <ul className="space-y-1.5 text-ink-muted text-sm">
            <li className="flex items-center gap-2"><span className="text-red font-bold">1.</span> Kryqëzojmë burimet tuaja me regjistrime publike</li>
            <li className="flex items-center gap-2"><span className="text-red font-bold">2.</span> Raportet e verifikuara publikohen dhe pikët përditësohen</li>
            <li className="flex items-center gap-2"><span className="text-red font-bold">3.</span> Komuniteti voton mbi impaktin e çdo veprimi</li>
          </ul>
        </div>
        <button onClick={() => { setSubmitted(false); setStep(1); setForm({ figureName: '', figureTitle: '', category: '', actionTitle: '', actionDescription: '', impact: '', source: '', submitterEmail: '', agree: false }); }}
          className="btn-primary">Dërgo Raport Tjetër</button>
      </div>
    );
  }

  const inputCls = "w-full bg-parchment-alt border border-border rounded-xl px-4 py-3 text-ink text-sm placeholder-ink-dim focus:outline-none focus:border-red transition-colors";

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-black text-ink mb-1">Dërgo Raport</h1>
        <p className="text-ink-muted">Ndihmoni të mbajmë llogaridhënie figurat publike shqiptare. Të gjitha raportimet shqyrtohen para publikimit.</p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {([1, 2, 3] as Step[]).map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step === s ? 'bg-red text-white' : step > s ? 'bg-emerald-500 text-white' : 'bg-parchment-alt border border-border text-ink-dim'}`}>
              {step > s ? '✓' : s}
            </div>
            <span className={`text-sm ${step === s ? 'text-ink font-medium' : 'text-ink-dim'}`}>
              {s === 1 ? 'Kush?' : s === 2 ? 'Çfarë ndodhi?' : 'Kontrollo'}
            </span>
            {s < 3 && <div className="h-px bg-border w-8 mx-1" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Emri i Plotë *</label>
              <input type="text" value={form.figureName} onChange={e => update('figureName', e.target.value)} placeholder="p.sh. Edi Rama" className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Titulli / Roli *</label>
              <input type="text" value={form.figureTitle} onChange={e => update('figureTitle', e.target.value)} placeholder="p.sh. Kryetar i Bashkisë Tiranë" className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Kategoria *</label>
              <select value={form.category} onChange={e => update('category', e.target.value)} className={inputCls}>
                <option value="">Zgjidhni një kategori...</option>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
              </select>
            </div>
            {!canNext1 && (form.figureName || form.figureTitle || form.category) && (
              <div className="bg-parchment-alt border border-border rounded-xl px-4 py-3">
                <p className="text-xs font-semibold text-ink-muted mb-1.5">Plotëso këto fusha:</p>
                <ul className="space-y-1">
                  {[
                    !form.figureName.trim() && 'Emri i plotë',
                    !form.figureTitle.trim() && 'Titulli / Roli',
                    !form.category && 'Kategoria',
                  ].filter(Boolean).map(m => (
                    <li key={String(m)} className="text-xs text-ink-dim flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red flex-shrink-0" />
                      {String(m)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <button type="button" onClick={() => setStep(2)} disabled={!canNext1} className="w-full btn-primary py-3 disabled:opacity-40 disabled:cursor-not-allowed">
              Tjetër: Çfarë ndodhi? →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Titulli i Veprimit *</label>
              <input type="text" value={form.actionTitle} onChange={e => update('actionTitle', e.target.value)} placeholder="Përshkrim i shkurtër faktik" className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Përshkrimi i Plotë *</label>
              <textarea value={form.actionDescription} onChange={e => update('actionDescription', e.target.value)} rows={4} placeholder="Përshkruani me hollësi: çfarë, kur, kush u ndikua." className={`${inputCls} resize-none`} />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Impakti *</label>
              <div className="flex gap-2">
                {([['positive', 'Pozitiv', 'emerald'], ['negative', 'Negativ', 'red'], ['neutral', 'I Përzier', 'amber']] as const).map(([v, l, c]) => (
                  <button key={v} type="button" onClick={() => update('impact', v)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors ${form.impact === v
                      ? c === 'emerald' ? 'bg-emerald-50 border-emerald-400 text-emerald-700' : c === 'red' ? 'bg-red/10 border-red text-red' : 'bg-amber-50 border-amber-400 text-amber-700'
                      : 'bg-parchment-alt border-border text-ink-muted hover:border-ink-muted'}`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Burimi / Dëshmi</label>
              <input type="text" value={form.source} onChange={e => update('source', e.target.value)} placeholder="URL lajmi, dokument zyrtar..." className={inputCls} />
              <p className="text-ink-dim text-xs mt-1">Raportet me burime kanë përparësi në verifikim.</p>
            </div>
            {step2Missing.length > 0 && (
              <div className="bg-parchment-alt border border-border rounded-xl px-4 py-3">
                <p className="text-xs font-semibold text-ink-muted mb-1.5">Plotëso këto fusha:</p>
                <ul className="space-y-1">
                  {step2Missing.map(m => (
                    <li key={m} className="text-xs text-ink-dim flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red flex-shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="btn-secondary">← Prapa</button>
              <button type="button" onClick={() => setStep(3)} disabled={!canNext2} className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed">Tjetër: Kontrollo →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            {/* Summary */}
            <div className="bg-parchment-alt border border-border rounded-xl p-5">
              <h3 className="text-ink font-semibold mb-3">Përmbledhja e Raportit</h3>
              <div className="space-y-2 text-sm">
                {[['Figura', form.figureName], ['Roli', form.figureTitle], ['Kategoria', form.category], ['Veprimi', form.actionTitle], ['Impakti', form.impact], ['Burimi', form.source]].filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-ink-muted">{k}</span>
                    <span className={`text-ink font-medium text-right max-w-xs ${k === 'Impakti' ? form.impact === 'positive' ? 'text-emerald-600' : form.impact === 'negative' ? 'text-red' : 'text-amber-600' : ''}`}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Email-i juaj (opsional)</label>
              <input type="email" value={form.submitterEmail} onChange={e => update('submitterEmail', e.target.value)} placeholder="Do t'ju njoftojmë kur raporti të verifikohet" className={inputCls} />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex gap-2">
                <AlertTriangle className="text-amber-500 flex-shrink-0 mt-0.5" size={15} />
                <p className="text-amber-800 text-xs leading-relaxed">Duke dërguar këtë raport, konfirmoni se informacioni është i vërtetë. Raportet e rreme dëmtojnë llogaridhënien dhe kredibilitetin.</p>
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={form.agree} onChange={e => update('agree', e.target.checked)} className="mt-1 accent-red" />
              <span className="text-ink-muted text-sm">Konfirmoj se ky raport është faktik dhe dërgohet me mirëbesim për të nxitur llogaridhënien në Shqipëri.</span>
            </label>

            {submitError && (
              <div className="bg-red/10 border border-red/30 rounded-xl p-3 flex items-center gap-2 text-red text-sm">
                <AlertTriangle size={15} className="flex-shrink-0" />
                {submitError}
              </div>
            )}

            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(2)} className="btn-secondary">← Prapa</button>
              <button type="submit" disabled={!canSubmit || submitting} className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 py-3">
                <Send size={16} /> {submitting ? 'Duke dërguar...' : 'Dërgo Raportin'}
              </button>
            </div>
          </div>
        )}
      </form>

      {/* Guidelines */}
      <div className="mt-8 bg-parchment-alt border border-border rounded-xl p-5">
        <div className="flex items-start gap-2">
          <Info className="text-ink-dim flex-shrink-0 mt-0.5" size={15} />
          <div>
            <h3 className="text-ink font-medium text-sm mb-2">Udhëzimet e Raportimit</h3>
            <ul className="text-ink-dim text-xs space-y-1">
              <li>· Raportet duhet të jenë faktike dhe të bazuara mbi dëshmi të dokumentuara</li>
              <li>· Veprimet pozitive (bamirësi, ligje, nisma) fitojnë pikë pozitive</li>
              <li>· Veprimet negative (korrupsion, neglizhencë) fitojnë pikë negative</li>
              <li>· Ekipi ynë verifikon raportet ndaj regjistrimeve publike</li>
              <li>· Raportimet anonime pranohen dhe mbrohen</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
