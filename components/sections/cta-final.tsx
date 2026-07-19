'use client';

import { ArrowRight, Check } from 'lucide-react';
import { CTAButton } from '@/components/ui/cta-button';
import { Reveal } from '@/components/ui/reveal';

export function CTAFinal() {
  return (
    <section id="cta" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/20 blur-[120px]" />
        <div className="absolute right-[15%] top-[20%] h-[240px] w-[240px] rounded-full bg-sage-mid/15 blur-[100px] animate-pulse-glow" />
      </div>

      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Reveal
          className="relative overflow-hidden rounded-[28px] border border-white/60 bg-white/70 p-10 text-center shadow-glow-lg backdrop-blur-xl md:p-16"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(11,37,69,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,37,69,0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 100%)',
            }}
          />

          <span className="relative inline-flex items-center gap-2 rounded-full bg-brand-light/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            Teste gratuito
          </span>

          <h2 className="relative mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-brand-dark md:text-5xl">
            Comece hoje. <span className="gradient-text">Seus pacientes esperam.</span>
          </h2>

          <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-brand-mid/70 md:text-lg">
            14 dias grátis com todos os recursos. Sem cartão de crédito. Migração assistida pela nossa equipe.
          </p>

          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CTAButton href="#" variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              Criar conta grátis
            </CTAButton>
            <CTAButton href="#" variant="secondary" size="lg">
              Falar com especialista
            </CTAButton>
          </div>

          <ul className="relative mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-brand-mid/60">
            {['Sem cartão de crédito', 'Cancele quando quiser', 'LGPD compliant'].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-sage-mid" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
