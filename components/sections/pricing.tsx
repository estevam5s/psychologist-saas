'use client';

import { useState, useRef, useEffect } from 'react';
import { Check, ArrowRight, Sparkles, Star, Zap, Shield } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';
import { CTAButton } from '@/components/ui/cta-button';
import { animate } from '@/lib/anime-compat';
import { cn } from '@/lib/utils';

type Plan = {
  name: string;
  tagline: string;
  price: { monthly: number; yearly: number };
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
  icon: typeof Star;
};

const plans: Plan[] = [
  {
    name: 'Essencial',
    tagline: 'Para começar',
    price: { monthly: 79, yearly: 75 },
    description: 'Para psicólogos começando a organizar a clínica.',
    icon: Star,
    features: [
      'Agenda inteligente',
      'Até 50 pacientes',
      'Prontuário digital',
      'Lembretes por e-mail',
      '1 usuário',
      'Suporte por e-mail',
    ],
    cta: 'Começar grátis',
  },
  {
    name: 'Profissional',
    tagline: 'Mais popular',
    price: { monthly: 149, yearly: 142 },
    description: 'O favorito de clínicas em crescimento.',
    icon: Zap,
    features: [
      'Tudo do Essencial',
      'Pacientes ilimitados',
      'Videoconferência integrada',
      'Cobranças automáticas (PIX/cartão)',
      'Lembretes por WhatsApp',
      'Relatórios avançados',
      '3 usuários',
      'Suporte prioritário',
    ],
    cta: 'Começar grátis',
    highlighted: true,
    badge: 'Mais popular',
  },
  {
    name: 'Clínica',
    tagline: 'Para equipes',
    price: { monthly: 299, yearly: 284 },
    description: 'Para equipes e clínicas com múltiplos profissionais.',
    icon: Shield,
    features: [
      'Tudo do Profissional',
      'Usuários ilimitados',
      'IA para registros clínicos',
      'Assinatura digital',
      'Permissões por usuário',
      'Suporte prioritário',
      'Gerente de sucesso',
      'Onboarding dedicado',
    ],
    cta: 'Falar com vendas',
  },
];

const comparison = [
  { feature: 'Pacientes', values: ['50', 'Ilimitados', 'Ilimitados'] },
  { feature: 'Usuários', values: ['1', '3', 'Ilimitados'] },
  { feature: 'Videoconferência', values: [false, true, true] },
  { feature: 'Cobranças automáticas', values: [false, true, true] },
  { feature: 'WhatsApp integrado', values: [false, true, true] },
  { feature: 'IA para registros', values: [false, false, true] },
  { feature: 'Assinatura digital', values: [false, false, true] },
  { feature: 'Permissões por usuário', values: [false, false, true] },
  { feature: 'Suporte prioritário', values: [false, true, true] },
  { feature: 'Gerente de sucesso', values: [false, false, true] },
];

const faqs = [
  {
    q: 'Preciso de cartão de crédito para o teste?',
    a: 'Não. Você tem 14 dias com todos os recursos liberados, sem cartão.',
  },
  {
    q: 'Posso trocar de plano quando quiser?',
    a: 'Sim. O upgrade ou downgrade é imediato e proporcional ao período restante.',
  },
  {
    q: 'Tem multa de fidelidade?',
    a: 'Não. O cancelamento é imediato e os dados podem ser exportados a qualquer momento.',
  },
  {
    q: 'Como funciona o plano Clínica?',
    a: 'Para equipes com 4+ profissionais, oferecemos onboarding dedicado e gerente de sucesso.',
  },
];

export function PricingSection() {
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const toggle = toggleRef.current;
    if (!toggle) return;
    const knob = toggle.querySelector('[data-knob]') as HTMLElement;
    if (knob) {
      animate(knob, {
        translateX: cycle === 'yearly' ? 44 : 0,
        duration: 400,
        ease: 'cubicBezier(0.22, 1, 0.36, 1)',
      });
    }
  }, [cycle]);

  return (
    <Section id="precos" className="bg-canvas">
      <SectionHeading
        eyebrow="Preços"
        title="Planos que cabem na sua rotina"
        description="Comece grátis por 14 dias. Sem cartão de crédito. Troque de plano quando quiser."
      />

      {/* Billing toggle */}
      <div className="mt-10 flex items-center justify-center gap-4">
        <span
          className={cn(
            'text-sm font-medium transition-colors',
            cycle === 'monthly' ? 'text-brand-dark' : 'text-brand-mid/50'
          )}
        >
          Mensal
        </span>
        <button
          ref={toggleRef}
          onClick={() => setCycle((c) => (c === 'monthly' ? 'yearly' : 'monthly'))}
          aria-label="Alternar ciclo de cobrança"
          className="relative h-8 w-24 rounded-full border border-brand-mid/15 bg-white p-1 shadow-card"
        >
          <span
            data-knob
            className="block h-6 w-6 rounded-full bg-gradient-to-br from-brand-accent to-brand-mid shadow-card"
          />
        </button>
        <span
          className={cn(
            'text-sm font-medium transition-colors',
            cycle === 'yearly' ? 'text-brand-dark' : 'text-brand-mid/50'
          )}
        >
          Anual
        </span>
        <span className="rounded-full bg-sage-light px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sage-dark">
          -10%
        </span>
      </div>

      {/* Plans */}
      <Reveal stagger className="mt-14 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={cn(
              'group relative flex flex-col overflow-hidden rounded-card border bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-2',
              plan.highlighted
                ? 'border-brand-accent/40 shadow-glow lg:scale-[1.03]'
                : 'border-brand-mid/10 hover:border-brand-accent/30 hover:shadow-glow'
            )}
          >
            {plan.highlighted && (
              <div className="pointer-events-none absolute -inset-px -z-10 rounded-card bg-gradient-to-b from-brand-accent/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            )}

            {plan.badge && (
              <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-brand-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-card">
                <Sparkles className="h-3 w-3" />
                {plan.badge}
              </span>
            )}

            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-110',
                  plan.highlighted
                    ? 'bg-brand-accent text-white'
                    : 'bg-brand-light/60 text-brand-accent'
                )}
              >
                <plan.icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-brand-dark">{plan.name}</h3>
                <p className="text-xs text-brand-mid/50">{plan.tagline}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-brand-mid/70">{plan.description}</p>

            <div className="mt-6 flex items-end gap-1">
              <span className="font-display text-5xl font-semibold text-brand-dark">
                R$ {plan.price[cycle]}
              </span>
              <span className="mb-1.5 text-sm text-brand-mid/50">/mês</span>
            </div>
            <p className="mt-1 text-xs text-brand-mid/40">
              {cycle === 'yearly' ? 'Cobrado anualmente' : 'Cobrado mensalmente'}
            </p>

            <CTAButton
              href="/login"
              variant={plan.highlighted ? 'primary' : 'secondary'}
              size="md"
              className="mt-6 w-full"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              {plan.cta}
            </CTAButton>

            <div className="my-7 h-px bg-brand-mid/8" />

            <ul className="flex-1 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-brand-mid/80">
                  <span
                    className={cn(
                      'mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full',
                      plan.highlighted ? 'bg-brand-accent text-white' : 'bg-sage-light text-sage-dark'
                    )}
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Reveal>

      {/* Comparison table */}
      <Reveal className="mt-20">
        <div className="overflow-hidden rounded-card border border-brand-mid/10 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-brand-mid/10 bg-canvas/40">
                  <th className="p-5 text-left text-sm font-semibold text-brand-dark">Recurso</th>
                  {plans.map((p) => (
                    <th key={p.name} className="p-5 text-center text-sm font-semibold text-brand-dark">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={row.feature} className={cn(i % 2 === 0 && 'bg-canvas/20')}>
                    <td className="p-5 text-sm text-brand-mid/80">{row.feature}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className="p-5 text-center">
                        {typeof v === 'boolean' ? (
                          v ? (
                            <Check className="mx-auto h-4 w-4 text-sage-dark" strokeWidth={2.5} />
                          ) : (
                            <span className="text-brand-mid/30">—</span>
                          )
                        ) : (
                          <span className="text-sm font-medium text-brand-dark">{v}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      {/* FAQ */}
      <Reveal className="mt-16">
        <h3 className="mb-6 text-center font-display text-2xl font-semibold text-brand-dark">
          Perguntas frequentes
        </h3>
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
              <p className="font-display text-sm font-semibold text-brand-dark">{f.q}</p>
              <p className="mt-2 text-sm leading-relaxed text-brand-mid/70">{f.a}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
