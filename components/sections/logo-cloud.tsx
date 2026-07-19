'use client';

import { clientLogos } from '@/lib/constants';
import { Reveal } from '@/components/ui/reveal';

export function LogoCloud() {
  return (
    <section className="py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal
          as="p"
          className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-mid/40"
        >
          Profissionais e clínicas que confiam no Psi
        </Reveal>
        <Reveal stagger className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
          {clientLogos.map((logo) => (
            <span
              key={logo}
              className="font-display text-lg font-semibold text-brand-mid/45 transition-colors hover:text-brand-mid/70 md:text-xl"
            >
              {logo}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
