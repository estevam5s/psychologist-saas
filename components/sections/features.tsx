'use client';

import { Section, SectionHeading } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';
import { features } from '@/lib/constants';

export function Features() {
  return (
    <Section id="recursos">
      <SectionHeading
        eyebrow="Recursos"
        title="Tudo que sua clínica precisa, integrado"
        description="Do primeiro agendamento ao relatório mensal — uma plataforma só, conectada de ponta a ponta."
      />

      <Reveal stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <article
            key={f.title}
            className="group relative overflow-hidden rounded-card border border-brand-mid/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light/60 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
                <f.icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              {f.tag && (
                <span className="rounded-full bg-sage-light px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sage-dark">
                  {f.tag}
                </span>
              )}
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-brand-dark">{f.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-mid/70">{f.description}</p>
            <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-brand-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
