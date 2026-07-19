'use client';

import { Section, SectionHeading } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';
import { benefits } from '@/lib/constants';

export function Benefits() {
  return (
    <Section id="beneficios">
      <SectionHeading
        eyebrow="Benefícios"
        title={
          <>
            Menos administração.
            <br className="hidden md:block" /> <span className="gradient-text">Mais pacientes.</span>
          </>
        }
        description="Automatize tarefas repetitivas e ganhe tempo para o que realmente importa: cuidar das pessoas."
      />

      <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <article
            key={b.title}
            className="group relative overflow-hidden rounded-card border border-brand-mid/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-light/40 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-light to-brand-accent/15 text-brand-accent shadow-card">
              <b.icon className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-brand-dark">{b.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-mid/70">{b.description}</p>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
