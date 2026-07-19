'use client';

import { Target, Heart, Shield, Users, TrendingUp, Globe } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard } from '@/components/sections/marketing-page';

const values = [
  { icon: Heart, title: 'Paciente no centro', desc: 'Toda decisão começa pela experiência de quem é cuidado. Tecnologia a serviço da empatia.' },
  { icon: Shield, title: 'Segurança primeiro', desc: 'Criptografia, LGPD e auditoria em cada clique. Dados sensíveis merecem proteção de nível hospitalar.' },
  { icon: Users, title: 'Feito com profissionais', desc: 'Cada recurso é desenhado com psicólogos brasileiros. Entendemos a rotina clínica porque a ouvimos.' },
  { icon: TrendingUp, title: 'Simplicidade que escala', desc: 'Ferramentas poderosas que não assustam. Interface clara para iniciantes e avançados.' },
  { icon: Globe, title: 'Acessível para todos', desc: 'Planos para quem está começando e para clínicas grandes. Tecnologia de ponta não deve ser luxo.' },
  { icon: Target, title: 'Foco no essencial', desc: 'Cuidamos da administração para que você cuide das pessoas. Menos planilhas, mais consultas.' },
];

const stats = [
  { value: '8.000+', label: 'Psicólogos ativos' },
  { value: '2,4M', label: 'Sessões agendadas' },
  { value: '99,9%', label: 'Uptime garantido' },
  { value: '4,9/5', label: 'Avaliação média' },
];

export default function SobrePage() {
  return (
    <MarketingPage
      eyebrow="Sobre"
      title="Tecnologia a serviço da saúde mental"
      description="Nascemos para devolver tempo aos profissionais da saúde mental. Acreditamos que cuidar de quem cuida começa por uma gestão simples, segura e humana."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-card border border-brand-mid/10 bg-white p-6 text-center shadow-card">
            <p className="font-display text-3xl font-bold text-brand-accent">{s.value}</p>
            <p className="mt-1 text-sm text-brand-mid/60">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card md:p-12">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Nossa história</h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-mid/80">
          <p>
            O Psi começou quando dois desenvolvedores perceberam que suas companheiras,
            ambas psicólogas, perdiam horas preciosas com planilhas, agendas de papel e
            cobranças manuais. Em vez de aceitar isso como normal, decidimos construir
            a ferramenta que gostaríamos de ter: simples, segura e brasileira.
          </p>
          <p>
            Hoje, mais de 8.000 profissionais confiam no Psi para gerir suas clínicas.
            Continuamos ouvindo cada um para construir um sistema que cresce com a
            comunidade de saúde mental — não apesar dela.
          </p>
        </div>
      </div>

      <div>
        <h2 className="mb-6 font-display text-2xl font-semibold text-brand-dark">Nossos valores</h2>
        <CardGrid>
          {values.map((v) => (
            <InfoCard key={v.title} icon={v.icon} title={v.title}>
              {v.desc}
            </InfoCard>
          ))}
        </CardGrid>
      </div>
    </MarketingPage>
  );
}
