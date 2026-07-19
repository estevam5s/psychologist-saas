'use client';

import { Handshake, Building2, GraduationCap, Stethoscope, ArrowRight } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard } from '@/components/sections/marketing-page';
import { CTAButton } from '@/components/ui/cta-button';

const programs = [
  { icon: Building2, title: 'Clínicas parceiras', desc: 'Clínicas com 5+ profissionais ganham condições especiais, onboarding dedicado e gerente de sucesso.' },
  { icon: GraduationCap, title: 'Universidades', desc: 'Programa para estudantes de Psicologia: conta gratuita durante a graduação e estágio.' },
  { icon: Stethoscope, title: 'Conselhos e associações', desc: 'Integrações com CRP e associações profissionais para benefícios exclusivos.' },
  { icon: Handshake, title: 'Indique e ganhe', desc: 'Programa de indicação para consultores e parceiros de negócios.' },
];

const benefits = [
  'Desconto progressivo por número de usuários',
  'Onboarding e migração assistida sem custo',
  'Gerente de sucesso dedicado',
  'Treinamento presencial ou online para a equipe',
  'Acesso antecipado a novos recursos',
  'Suporte prioritário 24/7',
];

export default function ParceirosPage() {
  return (
    <MarketingPage
      eyebrow="Comunidade"
      title="Programa de parceiros Psi"
      description="Condições especiais para clínicas, universidades e associações que querem levar o Psi para mais profissionais."
    >
      <CardGrid>
        {programs.map((p) => (
          <InfoCard key={p.title} icon={p.icon} title={p.title}>
            {p.desc}
          </InfoCard>
        ))}
      </CardGrid>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card md:p-12">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Benefícios do programa</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {benefits.map((b) => (
            <div key={b} className="flex items-start gap-3 rounded-xl border border-brand-mid/8 bg-canvas/40 p-4">
              <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-sage-light text-sage-dark">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-sm text-brand-mid/80">{b}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 rounded-card bg-gradient-to-br from-brand-dark to-brand-mid p-10 text-center text-white">
        <h3 className="font-display text-2xl font-semibold">Vamos conversar?</h3>
        <p className="max-w-md text-sm text-white/80">Conte sobre sua organização e vamos montar um plano sob medida.</p>
        <CTAButton href="/contato" variant="outline" size="md" icon={<ArrowRight className="h-4 w-4" />}>
          Tornar-se parceiro
        </CTAButton>
      </div>
    </MarketingPage>
  );
}
