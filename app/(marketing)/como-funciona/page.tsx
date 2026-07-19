'use client';

import { Sparkles, Users, Stethoscope, CreditCard, ArrowRight } from 'lucide-react';
import { MarketingPage } from '@/components/sections/marketing-page';
import { CTAButton } from '@/components/ui/cta-button';

const steps = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Crie sua conta',
    desc: 'Em menos de 2 minutos você configura sua clínica, horários, especialidades e formas de pagamento.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Cadastre pacientes',
    desc: 'Importe contatos, convite pacientes e deixe que eles mesmos agendem nos horários livres.',
  },
  {
    number: '03',
    icon: Stethoscope,
    title: 'Faça consultas',
    desc: 'Atenda presencialmente ou por videoconferência e registre a evolução em poucos cliques.',
  },
  {
    number: '04',
    icon: CreditCard,
    title: 'Receba pagamentos',
    desc: 'Cobranças automáticas, recibos e relatórios financeiros prontos para o contador.',
  },
];

export default function ComoFuncionaPage() {
  return (
    <MarketingPage
      eyebrow="Como funciona"
      title="Comece em minutos, não em semanas"
      description="Quatro passos simples para transformar a gestão da sua clínica de psicologia."
    >
      <div className="space-y-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="group flex flex-col gap-6 rounded-card border border-brand-mid/10 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/30 hover:shadow-glow md:flex-row md:items-center"
          >
            <div className="flex items-center gap-5">
              <span className="font-display text-5xl font-bold text-brand-light">
                {step.number}
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light/60 text-brand-accent transition-transform group-hover:scale-110">
                <step.icon className="h-7 w-7" strokeWidth={1.8} />
              </span>
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-semibold text-brand-dark">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-mid/70">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 rounded-card bg-gradient-to-br from-brand-dark to-brand-mid p-10 text-center text-white">
        <h3 className="font-display text-2xl font-semibold">Comece agora mesmo</h3>
        <p className="max-w-md text-sm text-white/80">
          14 dias grátis. Sem cartão de crédito. Migração assistida pela nossa equipe.
        </p>
        <CTAButton href="/login" variant="outline" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
          Criar conta grátis
        </CTAButton>
      </div>
    </MarketingPage>
  );
}
