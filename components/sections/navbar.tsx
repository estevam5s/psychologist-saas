'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, BrainCircuit } from 'lucide-react';
import { CTAButton } from '@/components/ui/cta-button';
import { navLinks } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [...navLinks, { label: 'Preços', href: '/precos' }];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-btn px-4 py-3 transition-all duration-300 md:px-6',
          scrolled
            ? 'glass border border-white/60 shadow-nav'
            : 'border border-transparent'
        )}
        style={{ width: 'calc(100% - 1.5rem)' }}
      >
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-mid to-brand-accent text-white shadow-card">
            <BrainCircuit className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-brand-dark">
            Psi
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-brand-accent',
                pathname === link.href ? 'text-brand-accent' : 'text-brand-mid/80'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="text-sm font-medium text-brand-mid/80 transition-colors hover:text-brand-accent"
          >
            Entrar
          </Link>
          <CTAButton href="/login" variant="primary" size="sm">
            Teste grátis
          </CTAButton>
        </div>

        <button
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-brand-dark md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-3 mt-2 overflow-hidden rounded-card glass border border-white/60 shadow-nav md:hidden">
          <div className="flex flex-col gap-1 p-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-brand-mid/80 transition-colors hover:bg-brand-light/60 hover:text-brand-accent"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <CTAButton href="/login" variant="secondary" size="md">
                Entrar
              </CTAButton>
              <CTAButton href="/login" variant="primary" size="md">
                Teste grátis
              </CTAButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
