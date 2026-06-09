import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="bg-ink rounded-2xl p-8 mb-10 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2a2a28 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <div className="relative flex items-center gap-4 mb-4">
          <span className="text-4xl">🦅</span>
          <div>
            <h1 className="font-serif text-3xl font-black text-parchment">Shqiponja</h1>
            <p className="text-ink-dim text-sm">Transparencë & Llogaridhënie për Shqipërinë</p>
          </div>
        </div>
        <p className="text-parchment/80 text-base leading-relaxed relative">
          Shqiponja u krijua si iniciativë personale — një platformë e pavarur
          për të ndërmarrë veprime konkrete mbi zhvillimet në Shqipëri.
          Investime të huaja, figura publike, ngjarje civike — gjithçka nën
          një krov, transparentisht dhe pa filtër.
        </p>
      </div>

      <div className="space-y-10">
        {/* Why */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-ink mb-4">Pse u Krijua Shqiponja</h2>
          <p className="text-ink/80 leading-relaxed mb-4">
            Shqipëria kalon ndryshime të mëdha — investime të huaja masive,
            procese politike me pasoja reale, zhvillimet që prekin jetën e
            çdo qytetari. Por informacioni është i shpërndarë, shpesh i
            paverifikuar ose i mbuluar nga narrativa politike.
          </p>
          <p className="text-ink/80 leading-relaxed">
            Shqiponja u ndërtua si mjet konkret: jo vetëm për të parë çfarë
            ndodh, por për të kuptuar kush është përgjegjës, çfarë vlere ka
            çdo investim dhe ku mund të marrim pjesë si qytetarë.
          </p>
        </section>

        {/* Features */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-ink mb-4">Çfarë Ofron Platforma</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: '📍', title: 'Gjurmues Investimesh me Hartë', desc: 'Investimet e huaja dhe projektet zhvillimore, vendndodhjet dhe vlerat e tyre — vizualizuar mbi hartën interaktive.' },
              { icon: '📊', title: 'Renditja e Figurave Publike', desc: 'Politikanë, gazetarë, biznesmene — të pikëzuar sipas veprimeve të dokumentuara. Transparentisht, me burime.' },
              { icon: '📅', title: 'Ngjarje me RSVP', desc: 'Konferenca, tryeza dhe ngjarje civike. Konfirmo pjesëmarrjen dhe ndaj me komunitetin.' },
              { icon: '📝', title: 'Raportime nga Komuniteti', desc: 'Çdokush mund të dërgojë raporte mbi figurat publike. Verifikimi bëhet para publikimit.' },
            ].map(f => (
              <div key={f.title} className="border border-border rounded-xl p-5 bg-white">
                <span className="text-2xl mb-3 block">{f.icon}</span>
                <h3 className="font-bold text-ink mb-1">{f.title}</h3>
                <p className="text-ink-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Methodology */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-ink mb-4">Metodologjia</h2>
          <p className="text-ink/80 leading-relaxed mb-4">
            Çdo regjistrim investimi buron nga regjistrat zyrtarë,
            dokumentet parlamentare, gazetat shtetërore ose gazetaria
            investigative e verifikuar. Statusi "kontestues" u caktohet
            projekteve ku është regjistruar të paktën një sfidë ligjore,
            protestë ose kundërshtim formal i besueshëm.
          </p>
          <p className="text-ink/80 leading-relaxed">
            Pikëzimi i figurave publike bazohet mbi veprimet e dokumentuara
            — jo opinionet. Çdo pikë ka burimin e vet. Raportet
            &ldquo;e verifikuara&rdquo; janë kryqëzuar me regjistrime zyrtare
            ose me media të shumta të pavarura.
          </p>
        </section>

        {/* Disclaimer */}
        <section className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h2 className="font-serif text-xl font-bold text-ink mb-3">Mohim Përgjegjësie</h2>
          <p className="text-ink/75 text-sm leading-relaxed">
            Kjo platformë është vetëm për qëllime informative. Nuk
            përbën këshillë ligjore ose financiare. Vlerat e investimeve
            janë afërsisht dhe burojnë nga dosjet publike. Pikëzimi i
            figurave pasqyron vlerësimin e komunitetit mbi veprimet e
            dokumentuara dhe mund të ndryshojë me kalimin e kohës.
          </p>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link href="/submit" className="btn-primary text-base px-8 py-3 mr-3">Dërgo Raport</Link>
          <Link href="/investments" className="btn-secondary text-base px-8 py-3">Shiko Investimet</Link>
        </div>
      </div>
    </div>
  );
}
