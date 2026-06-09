import type { Metadata } from 'next';
import { Playfair_Display, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const playfairDisplay = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['700', '900'],
  variable: '--font-serif',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
});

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
    <html lang="sq" className={`${playfairDisplay.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
