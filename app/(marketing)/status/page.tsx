'use client';

import { Activity, Check } from 'lucide-react';
import { MarketingPage } from '@/components/sections/marketing-page';

const services = [
  { name: 'API e plataforma', status: 'Operacional', uptime: '99,98%', color: 'sage' },
  { name: 'Videoconferência', status: 'Operacional', uptime: '99,95%', color: 'sage' },
  { name: 'WhatsApp', status: 'Operacional', uptime: '99,92%', color: 'sage' },
  { name: 'Pagamentos', status: 'Operacional', uptime: '99,99%', color: 'sage' },
  { name: 'Notificações (e-mail/SMS)', status: 'Operacional', uptime: '99,96%', color: 'sage' },
  { name: 'IA de apoio', status: 'Operacional', uptime: '99,90%', color: 'sage' },
];

const incidents = [
  { date: '10 jul 2026', title: 'Latência momentânea na API', status: 'Resolvido', impact: 'Baixo' },
  { date: '28 jun 2026', title: 'Atraso em lembretes por WhatsApp', status: 'Resolvido', impact: 'Baixo' },
];

const days = Array.from({ length: 90 }, (_, i) => i);

export default function StatusPage() {
  return (
    <MarketingPage
      eyebrow="Suporte"
      title="Status do sistema"
      description="Acompanhe em tempo real a disponibilidade de cada serviço do Psi."
    >
      <div className="flex items-center gap-3 rounded-card border border-sage-mid/20 bg-sage-light/30 p-6">
        <span className="relative flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage-mid opacity-60" />
          <span className="relative inline-flex h-4 w-4 rounded-full bg-sage-mid" />
        </span>
        <div>
          <p className="font-display text-lg font-semibold text-sage-dark">Todos os sistemas operacionais</p>
          <p className="text-sm text-brand-mid/60">Última verificação: agora mesmo</p>
        </div>
      </div>

      <div className="space-y-3">
        {services.map((s) => (
          <div
            key={s.name}
            className="flex flex-col gap-4 rounded-card border border-brand-mid/10 bg-white p-6 shadow-card md:flex-row md:items-center md:justify-between"
          >
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5 text-brand-accent" />
              <span className="font-display text-base font-semibold text-brand-dark">{s.name}</span>
            </div>
            {/* Uptime bar */}
            <div className="flex flex-1 gap-0.5 px-4 md:max-w-md">
              {days.map((d) => (
                <span key={d} className="h-7 flex-1 rounded-sm bg-sage-mid/70" title="Operacional" />
              ))}
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-brand-mid/50">{s.uptime} uptime</span>
              <span className="flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1 text-xs font-medium text-sage-dark">
                <Check className="h-3 w-3" /> {s.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Histórico de incidentes</h2>
        <div className="mt-6 space-y-3">
          {incidents.map((inc) => (
            <div key={inc.title} className="flex items-center justify-between rounded-xl border border-brand-mid/8 bg-canvas/40 p-4">
              <div>
                <p className="text-sm font-medium text-brand-dark">{inc.title}</p>
                <p className="text-xs text-brand-mid/50">{inc.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-medium text-amber-700">
                  Impacto {inc.impact}
                </span>
                <span className="rounded-full bg-sage-light px-2.5 py-0.5 text-[10px] font-medium text-sage-dark">
                  {inc.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MarketingPage>
  );
}
