'use client';

import { useState } from 'react';
import { Search, BookOpen, CalendarClock, FileText, CreditCard, Users, Sparkles, ChevronRight } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard } from '@/components/sections/marketing-page';

const topics = [
  { icon: BookOpen, title: 'Primeiros passos', desc: 'Configure sua clínica, horários e perfil profissional.', count: 12 },
  { icon: CalendarClock, title: 'Agenda e agendamento', desc: 'Consultas, lembretes, lista de espera e sincronização.', count: 18 },
  { icon: FileText, title: 'Prontuário e documentos', desc: 'Evolução, anamnese, receitas e assinatura digital.', count: 24 },
  { icon: CreditCard, title: 'Financeiro e cobranças', desc: 'PIX, cartão, boleto, assinaturas e relatórios.', count: 15 },
  { icon: Users, title: 'Pacientes', desc: 'Cadastro, histórico, planos terapêuticos e comunicação.', count: 10 },
  { icon: Sparkles, title: 'IA e integrações', desc: 'Rascunhos de evolução, WhatsApp, Google e Zoom.', count: 9 },
];

const popular = [
  'Como configurar meus horários de atendimento?',
  'Como conectar o WhatsApp ao Psi?',
  'Como exportar relatórios em PDF?',
  'Como funciona a IA de apoio administrativo?',
  'Como cancelar ou trocar de plano?',
  'Como importar pacientes de uma planilha?',
];

export default function CentralDeAjudaPage() {
  const [q, setQ] = useState('');

  return (
    <MarketingPage
      eyebrow="Suporte"
      title="Central de ajuda"
      description="Encontre respostas rápidas para as dúvidas mais comuns sobre o Psi."
    >
      {/* Search */}
      <div className="relative max-w-2xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-mid/40" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busque por palavra-chave..."
          className="h-14 w-full rounded-btn border border-brand-mid/10 bg-white px-14 text-base text-brand-dark shadow-card outline-none transition-colors focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
        />
      </div>

      {/* Topics */}
      <div>
        <h2 className="mb-6 font-display text-2xl font-semibold text-brand-dark">Tópicos de ajuda</h2>
        <CardGrid>
          {topics.map((t) => (
            <InfoCard key={t.title} icon={t.icon} title={t.title}>
              <p>{t.desc}</p>
              <p className="mt-3 text-xs font-medium text-brand-accent">{t.count} artigos</p>
            </InfoCard>
          ))}
        </CardGrid>
      </div>

      {/* Popular */}
      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Perguntas populares</h2>
        <div className="mt-6 space-y-2">
          {popular.map((p) => (
            <button
              key={p}
              className="group flex w-full items-center justify-between rounded-xl border border-brand-mid/8 bg-canvas/40 p-4 text-left transition-all hover:border-brand-accent/30 hover:bg-white"
            >
              <span className="text-sm font-medium text-brand-dark">{p}</span>
              <ChevronRight className="h-4 w-4 text-brand-mid/40 transition-transform group-hover:translate-x-1 group-hover:text-brand-accent" />
            </button>
          ))}
        </div>
      </div>
    </MarketingPage>
  );
}
