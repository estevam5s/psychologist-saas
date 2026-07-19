'use client';

import { Section, SectionHeading } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';
import { steps } from '@/lib/constants';

export function HowItWorks() {
  return (
    <Section id="como-funciona" className="bg-ceramic/40">
      <SectionHeading
        eyebrow="Como funciona"
        title="Comece em minutos, não em semanas"
        description="Quatro passos simples para migrar sua clínica para o Psi sem dor de cabeça."
      />

      <div className="relative mt-16">
        <div className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-brand-accent/30 to-transparent lg:block" />

        <Reveal stagger className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="relative flex flex-col items-start">
              <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-brand-mid/10 bg-white shadow-card">
                <span className="absolute -right-3 -top-3 flex h-7 w-7 items-center justify-center rounded-full bg-brand-accent text-xs font-semibold text-white shadow-card">
                  {i + 1}
                </span>
                <step.icon className="h-9 w-9 text-brand-accent" strokeWidth={1.6} />
              </div>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent/60">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-brand-dark">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-mid/70">{step.description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
