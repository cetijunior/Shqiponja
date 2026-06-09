import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Shqiponja — Transparencë & Llogaridhënie për Shqipërinë',
  description: 'Gjurmuesi i pavarur i investimeve, ngjarjeve dhe figurave publike shqiptare. Krijuar për të ndërmarrë veprime konkrete mbi zhvillimet në Shqipëri.',
  keywords: ['Shqipëri', 'investime', 'llogaridhënie', 'transparencë', 'figura publike', 'korrupsion'],
  openGraph: {
    title: 'Shqiponja — Transparencë & Llogaridhënie',
    description: 'Gjurmuesi i pavarur i investimeve, ngjarjeve dhe figurave publike shqiptare.',
    type: 'website',
    locale: 'sq_AL',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
