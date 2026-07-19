'use client';

import { Briefcase, MapPin, Heart, Zap, Users, TrendingUp } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard } from '@/components/sections/marketing-page';
import { CTAButton } from '@/components/ui/cta-button';

const perks = [
  { icon: Heart, title: 'Saúde e bem-estar', desc: 'Plano de saúde, odontológico e auxílio psicológico para toda a equipe.' },
  { icon: Zap, title: 'Equipamento', desc: 'Setup completo: notebook, monitor e acessórios. Home office ou presencial.' },
  { icon: Users, title: 'Cultura remota', desc: 'Trabalhe de onde estiver melhor. Encontros presenciais trimestrais.' },
  { icon: TrendingUp, title: 'Crescimento', desc: 'Plano de desenvolvimento individual, mentorias e orçamento para cursos.' },
];

const positions = [
  { title: 'Engenheiro(a) de Software Sênior', team: 'Engenharia', location: 'Remoto', type: 'CLT' },
  { title: 'Designer de Produto', team: 'Produto', location: 'Remoto', type: 'CLT' },
  { title: 'Especialista em Sucesso do Cliente', team: 'CS', location: 'São Paulo', type: 'CLT' },
  { title: 'Analista de Marketing', team: 'Marketing', location: 'Remoto', type: 'CLT' },
  { title: 'Gerente de Produto', team: 'Produto', location: 'São Paulo', type: 'CLT' },
];

export default function CarreirasPage() {
  return (
    <MarketingPage
      eyebrow="Carreiras"
      title="Venha construir o futuro da saúde mental"
      description="Procuramos pessoas que combinem excelência técnica e empatia. Aqui, seu trabalho impacta milhares de profissionais e pacientes."
    >
      <div>
        <h2 className="mb-6 font-display text-2xl font-semibold text-brand-dark">Por que trabalhar no Psi</h2>
        <CardGrid>
          {perks.map((p) => (
            <InfoCard key={p.title} icon={p.icon} title={p.title}>
              {p.desc}
            </InfoCard>
          ))}
        </CardGrid>
      </div>

      <div>
        <h2 className="mb-6 font-display text-2xl font-semibold text-brand-dark">Vagas abertas</h2>
        <div className="space-y-3">
          {positions.map((pos) => (
            <div
              key={pos.title}
              className="group flex flex-col gap-4 rounded-card border border-brand-mid/10 bg-white p-6 shadow-card transition-all duration-300 hover:border-brand-accent/30 hover:shadow-glow md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light/60 text-brand-accent">
                  <Briefcase className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-brand-dark">{pos.title}</h3>
                  <p className="text-sm text-brand-mid/60">{pos.team}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-1.5 text-sm text-brand-mid/70">
                  <MapPin className="h-4 w-4" /> {pos.location}
                </span>
                <span className="rounded-full bg-brand-light/60 px-3 py-1 text-xs font-medium text-brand-accent">
                  {pos.type}
                </span>
                <CTAButton href="/contato" variant="ghost" size="sm">
                  Aplicar
                </CTAButton>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-card bg-gradient-to-br from-brand-dark to-brand-mid p-10 text-center text-white">
        <h3 className="font-display text-2xl font-semibold">Não encontrou sua vaga?</h3>
        <p className="mt-2 text-sm text-white/80">Envie seu currículo. Sempre gostamos de conhecer talentos.</p>
        <div className="mt-6 flex justify-center">
          <CTAButton href="/contato" variant="outline" size="md">
            Enviar currículo
          </CTAButton>
        </div>
      </div>
    </MarketingPage>
  );
}
