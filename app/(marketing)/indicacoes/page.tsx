'use client';

import { Gift, Users, TrendingUp, Check, ArrowRight } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard } from '@/components/sections/marketing-page';
import { CTAButton } from '@/components/ui/cta-button';

const perks = [
  { icon: Gift, title: 'Recompensas reais', desc: 'Ganhe créditos, meses grátis e brindes exclusivos a cada indicação convertida.' },
  { icon: Users, title: 'Sem limite', desc: 'Indique quantos colegas quiser. Quanto mais indicações, mais recompensas.' },
  { icon: TrendingUp, title: 'Acompanhe tudo', desc: 'Painel dedicado para acompanhar o status de cada indicação em tempo real.' },
  { icon: Check, title: 'Fácil para todos', desc: 'Seu amigo ganha desconto no primeiro mês e você recebe a recompensa.' },
];

const tiers = [
  { name: 'Bronze', referrals: '1-4', reward: '1 mês grátis por indicação', color: 'bg-amber-100 text-amber-700' },
  { name: 'Prata', referrals: '5-14', reward: '2 meses grátis + R$ 50 em crédito', color: 'bg-slate-100 text-slate-700' },
  { name: 'Ouro', referrals: '15-29', reward: '3 meses grátis + R$ 150 em crédito', color: 'bg-yellow-100 text-yellow-700' },
  { name: 'Diamante', referrals: '30+', reward: '6 meses grátis + R$ 500 em crédito', color: 'bg-cyan-100 text-cyan-700' },
];

export default function IndicacoesPage() {
  return (
    <MarketingPage
      eyebrow="Comunidade"
      title="Indique o Psi e ganhe recompensas"
      description="Compartilhe o Psi com colegas psicólogos. Cada conversão vira recompensa para você e desconto para eles."
    >
      <CardGrid>
        {perks.map((p) => (
          <InfoCard key={p.title} icon={p.icon} title={p.title}>
            {p.desc}
          </InfoCard>
        ))}
      </CardGrid>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Níveis de recompensa</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((t) => (
            <div key={t.name} className="rounded-xl border border-brand-mid/10 bg-canvas/40 p-6 text-center">
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${t.color}`}>
                {t.name}
              </span>
              <p className="mt-3 font-display text-lg font-semibold text-brand-dark">{t.referrals}</p>
              <p className="text-xs text-brand-mid/50">indicações</p>
              <p className="mt-3 text-sm text-brand-mid/70">{t.reward}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 rounded-card bg-gradient-to-br from-brand-dark to-brand-mid p-10 text-center text-white">
        <h3 className="font-display text-2xl font-semibold">Comece a indicar agora</h3>
        <p className="max-w-md text-sm text-white/80">Gere seu link exclusivo e compartilhe com colegas em segundos.</p>
        <div className="flex w-full max-w-md items-center gap-2 rounded-btn bg-white/10 p-1.5 pl-4">
          <span className="flex-1 truncate text-sm text-white/80">psi.com.br/r/mariana-lopes</span>
          <button className="rounded-btn bg-white px-4 py-2 text-xs font-semibold text-brand-dark transition-transform hover:scale-105">
            Copiar
          </button>
        </div>
        <CTAButton href="/login" variant="outline" size="md" icon={<ArrowRight className="h-4 w-4" />}>
          Acessar meu painel
        </CTAButton>
      </div>
    </MarketingPage>
  );
}
