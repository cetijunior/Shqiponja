import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-border-dark mt-auto">
      <div className="page-container py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="mb-3">
              <Image
                src="/image.png"
                alt="Shqiponja"
                width={130}
                height={50}
                className="h-12 w-auto object-contain rounded-md"
              />
            </div>
            <p className="text-ink-dim text-sm leading-relaxed">
              Një platformë e pavarur e krijuar për të ndërmarrë veprime konkrete mbi
              zhvillimet në Shqipëri. Investime, figura publike, ngjarje — gjithçka
              në një vend.
            </p>
          </div>

          <div>
            <h3 className="text-parchment text-xs uppercase tracking-widest font-semibold mb-4">Navigim</h3>
            <ul className="space-y-2">
              {[
                ['/investments', 'Gjurmues Investimesh'],
                ['/figures', 'Renditja e Figurave'],
                ['/events', 'Ngjarjet'],
                ['/submit', 'Dërgo Raport'],
                ['/about', 'Rreth Projektit'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-ink-dim hover:text-parchment text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-parchment text-xs uppercase tracking-widest font-semibold mb-4">Rreth Projektit</h3>
            <p className="text-ink-dim text-sm leading-relaxed mb-3">
              Shqiponja u krijua si iniciativë personale për të sjellë
              transparencë dhe llogaridhënie ndaj hapurave kryesore që
              ndikojnë Shqipërinë.
            </p>
            <p className="text-ink-dim text-xs">
              Të dhënat burojnë nga regjistrat publikë, mediat e verifikuara
              dhe raportimet investigative.
            </p>
          </div>
        </div>

        <div className="border-t border-border-dark pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-ink-dim text-xs">
            © {new Date().getFullYear()} Shqiponja · Të gjitha të dhënat janë
            vetëm për qëllime informative.
          </p>
          <Link href="/admin" className="text-ink-dim hover:text-red text-xs transition-colors">
            Admin →
          </Link>
        </div>
      </div>
    </footer>
  );
}
