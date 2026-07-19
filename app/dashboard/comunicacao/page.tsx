'use client';

import {
  MessageSquare,
  Mail,
  Smartphone,
  Bell,
  Send,
  Megaphone,
  Plus,
  Check,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { FeatureGrid } from '@/components/dashboard/feature-grid';
import { CTAButton } from '@/components/ui/cta-button';
import { cn } from '@/lib/utils';

const channels = [
  { icon: MessageSquare, label: 'WhatsApp', desc: 'Mensagens e lembretes', connected: true, color: 'bg-sage-light text-sage-dark' },
  { icon: Mail, label: 'E-mail', desc: 'Notificações e documentos', connected: true, color: 'bg-brand-light text-brand-accent' },
  { icon: Smartphone, label: 'SMS', desc: 'Lembretes curtos', connected: true, color: 'bg-amber-100 text-amber-700' },
  { icon: Bell, label: 'Push', desc: 'Notificações no app', connected: false, color: 'bg-violet-100 text-violet-600' },
];

const commFeatures = [
  { icon: MessageSquare, title: 'WhatsApp Integrado', description: 'Converse com pacientes sem sair do sistema, com histórico por paciente.', status: 'active' as const },
  { icon: Mail, title: 'E-mail', description: 'Templates de e-mail para lembretes, confirmações e documentos.', status: 'active' as const },
  { icon: Smartphone, title: 'SMS', description: 'Lembretes curtos por SMS para pacientes sem WhatsApp.', status: 'active' as const },
  { icon: Bell, title: 'Notificações Push', description: 'Notificações no app móvel para pacientes e equipe.', status: 'beta' as const },
  { icon: Send, title: 'Mensagens Automáticas', description: 'Dispare automático de lembretes e confirmações por canal.', status: 'active' as const },
  { icon: Megaphone, title: 'Campanhas de Comunicação', description: 'Crie campanhas para grupos de pacientes (workshops, grupos).', status: 'active' as const },
];

const recentMessages = [
  { patient: 'Ana Souza', channel: 'WhatsApp', message: 'Lembrete: consulta amanhã às 09:00', time: 'há 2h', status: 'Entregue' },
  { patient: 'Carlos Lima', channel: 'E-mail', message: 'Confirmação de agendamento enviada', time: 'há 5h', status: 'Entregue' },
  { patient: 'Júlia Reis', channel: 'SMS', message: 'Lembrete de consulta em 24h', time: 'há 1d', status: 'Entregue' },
  { patient: 'Pedro Alves', channel: 'WhatsApp', message: 'Pagamento recebido — R$ 280,00', time: 'há 1d', status: 'Entregue' },
  { patient: 'Marina Dias', channel: 'WhatsApp', message: 'Lembrete de consulta pendente', time: 'há 2d', status: 'Pendente' },
];

export default function ComunicacaoPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Comunicação"
        description="WhatsApp, e-mail, SMS e notificações push integrados. Mensagens automáticas e campanhas."
        action={
          <CTAButton href="#" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
            Nova mensagem
          </CTAButton>
        }
      />

      {/* Channels */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map((c) => (
          <div key={c.label} className="rounded-card border border-brand-mid/10 bg-white p-5 shadow-card">
            <div className="flex items-start justify-between">
              <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl', c.color)}>
                <c.icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-medium', c.connected ? 'bg-sage-light text-sage-dark' : 'bg-gray-100 text-gray-500')}>
                {c.connected ? 'Conectado' : 'Desligado'}
              </span>
            </div>
            <h3 className="mt-4 font-display text-sm font-semibold text-brand-dark">{c.label}</h3>
            <p className="text-xs text-brand-mid/50">{c.desc}</p>
          </div>
        ))}
      </div>

      {/* Recent messages */}
      <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Mensagens recentes</h3>
        <div className="space-y-3">
          {recentMessages.map((m, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-brand-mid/8 bg-canvas/60 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                {m.patient.split(' ').map((n) => n[0]).join('')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-brand-dark">{m.patient}</p>
                <p className="text-[11px] text-brand-mid/50">{m.message}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-brand-mid/40">{m.time}</span>
                <p className={cn('text-[10px] font-medium', m.status === 'Entregue' ? 'text-sage-dark' : 'text-amber-600')}>
                  {m.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Recursos de comunicação</h3>
        <FeatureGrid features={commFeatures} columns={3} />
      </div>
    </div>
  );
}
