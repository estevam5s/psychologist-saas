'use client';

import { Section, SectionHeading } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';
import { securityFeatures } from '@/lib/constants';

export function Security() {
  return (
    <Section id="seguranca" className="relative overflow-hidden bg-brand-dark text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 100%)',
          }}
        />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-brand-accent/30 blur-[120px]" />

      <SectionHeading
        eyebrow="Segurança"
        title={<span className="text-white">Dados protegidos como devem ser</span>}
        description={
          <span className="text-white/70">
            Sua clínica e seus pacientes merecem o mesmo nível de proteção exigido dos grandes hospitais. O Psi entrega isso por padrão.
          </span>
        }
      />

      <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {securityFeatures.map((s) => (
          <article
            key={s.title}
            className="group relative overflow-hidden rounded-card border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-white/30 hover:bg-white/10"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
              <s.icon className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{s.description}</p>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
