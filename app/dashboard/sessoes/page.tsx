'use client';

import {
  Plus,
  Video,
  MapPin,
  Clock,
  MoreVertical,
  Monitor,
  MessageSquare,
  Paperclip,
  Timer,
  FileText,
  LayoutTemplate,
  Play,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { FeatureGrid } from '@/components/dashboard/feature-grid';
import { CTAButton } from '@/components/ui/cta-button';
import { sessions } from '@/lib/dashboard/data';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  'Realizada': 'bg-sage-light text-sage-dark',
  'Agendada': 'bg-brand-light text-brand-accent',
  'Cancelada': 'bg-red-100 text-red-600',
};

const sessionFeatures = [
  { icon: Video, title: 'Sessões Presenciais', description: 'Registro completo de atendimentos presenciais com check-in.', status: 'active' as const },
  { icon: Monitor, title: 'Sessões Online', description: 'Videoconferência integrada sem sair do sistema.', status: 'active' as const },
  { icon: Video, title: 'Videoconferência Integrada', description: 'Sala virtual privada com link automático e gravação opcional.', status: 'active' as const },
  { icon: Clock, title: 'Sala de Espera Virtual', description: 'Pacientes aguardam em fila virtual até você liberar a entrada.', status: 'active' as const },
  { icon: Monitor, title: 'Compartilhamento de Tela', description: 'Compartilhe materiais e testes psicológicos durante a sessão.', status: 'active' as const },
  { icon: MessageSquare, title: 'Chat Durante a Consulta', description: 'Chat lateral para troca de mensagens sem interromper o vídeo.', status: 'active' as const },
  { icon: Paperclip, title: 'Compartilhamento de Arquivos', description: 'Envie e receba documentos dentro da sala virtual.', status: 'active' as const },
  { icon: Timer, title: 'Cronômetro de Sessão', description: 'Controle automático do tempo com alertas de fim de sessão.', status: 'active' as const },
  { icon: FileText, title: 'Anotações da Sessão', description: 'Bloco de notas rápido durante o atendimento.', status: 'active' as const },
  { icon: LayoutTemplate, title: 'Modelos de Evolução', description: 'Crie e reutilize modelos de evolução clínica.', status: 'active' as const },
];

export default function SessoesPage() {
  const done = sessions.filter((s) => s.status === 'Realizada');
  const scheduled = sessions.filter((s) => s.status === 'Agendada');

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Sessões"
        description="Atendimentos presenciais e online com videoconferência, chat e cronômetro integrados."
        action={
          <CTAButton href="/dashboard/agenda" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
            Nova sessão
          </CTAButton>
        }
      />

      {/* Quick stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Sessões hoje', value: '8', icon: Clock, color: 'text-brand-accent' },
          { label: 'Online', value: '3', icon: Video, color: 'text-brand-accent' },
          { label: 'Presenciais', value: '5', icon: MapPin, color: 'text-sage-dark' },
          { label: 'Tempo médio', value: '50min', icon: Timer, color: 'text-amber-600' },
        ].map((s) => (
          <div key={s.label} className="rounded-card border border-brand-mid/10 bg-white p-5 shadow-card">
            <s.icon className={cn('h-5 w-5', s.color)} strokeWidth={1.8} />
            <p className="mt-3 font-display text-2xl font-semibold text-brand-dark">{s.value}</p>
            <p className="text-xs text-brand-mid/50">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming */}
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
          <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Próximas sessões</h3>
          <div className="space-y-3">
            {scheduled.map((s) => (
              <div key={s.id} className="group flex items-center gap-3 rounded-xl border border-brand-mid/8 bg-canvas/60 p-4 transition-all hover:border-brand-accent/30 hover:bg-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                  {s.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-brand-dark">{s.patient}</p>
                  <p className="flex items-center gap-2 text-[11px] text-brand-mid/50">
                    <Clock className="h-3 w-3" /> {s.date} · {s.time} · {s.duration}
                  </p>
                </div>
                {s.modality === 'Online' ? (
                  <button className="flex items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1.5 text-[10px] font-medium text-white shadow-card transition-transform hover:scale-105">
                    <Play className="h-3 w-3" /> Entrar
                  </button>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-sage-light/60 px-2.5 py-1 text-[10px] font-medium text-sage-dark">
                    <MapPin className="h-3 w-3" /> Presencial
                  </span>
                )}
                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-brand-mid/50 hover:bg-brand-light/60 hover:text-brand-accent">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
          <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Histórico</h3>
          <div className="space-y-3">
            {done.map((s) => (
              <div key={s.id} className="flex items-center gap-3 rounded-xl border border-brand-mid/8 bg-canvas/60 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                  {s.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-brand-dark">{s.patient}</p>
                  <p className="text-[11px] text-brand-mid/50">{s.date} · {s.time} · {s.modality}</p>
                </div>
                <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-medium', statusColors[s.status])}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features grid */}
      <div className="mt-10">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Recursos de sessões</h3>
        <FeatureGrid features={sessionFeatures} columns={4} />
      </div>
    </div>
  );
}
