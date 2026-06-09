'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/',            label: 'Kryefaqja'  },
  { href: '/investments', label: 'Investimet' },
  { href: '/figures',     label: 'Figurat'    },
  { href: '/events',      label: 'Ngjarjet'   },
  { href: '/reports',     label: 'Raporte'    },
  { href: '/submit',      label: 'Raporto'    },
  { href: '/about',       label: 'Rreth'      },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-ink border-b border-border-dark sticky top-0 z-50">
      <div className="page-container flex items-center justify-between h-14 gap-6">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/image.png"
            alt="Shqiponja"
            width={140}
            height={54}
            className="h-11 w-auto object-contain rounded-md"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'text-red bg-red/10'
                    : 'text-ink-dim hover:text-parchment hover:bg-white/5'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-ink-dim hover:text-parchment p-1.5"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border-dark bg-ink">
          {NAV_LINKS.map(({ href, label }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`block px-5 py-3 text-sm font-medium border-b border-border-dark transition-colors ${
                  active ? 'text-red bg-red/5' : 'text-ink-dim hover:text-parchment'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
