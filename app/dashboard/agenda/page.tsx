'use client';

import { useState } from 'react';
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Video,
  MapPin,
  Clock,
  CalendarDays,
  Users,
  Bell,
  CalendarCheck,
  RefreshCw,
  CalendarOff,
  ListOrdered,
  CalendarRange,
  Lock,
  Send,
  Check,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { FeatureGrid } from '@/components/dashboard/feature-grid';
import { CTAButton } from '@/components/ui/cta-button';
import { appointments } from '@/lib/dashboard/data';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Confirmado: 'bg-sage-light text-sage-dark',
  Pendente: 'bg-amber-100 text-amber-700',
  Cancelado: 'bg-red-100 text-red-600',
};

const views = ['Dia', 'Semana', 'Mês'] as const;
const hours = Array.from({ length: 11 }, (_, i) => `${(i + 8).toString().padStart(2, '0')}:00`);

const agendaFeatures = [
  { icon: CalendarCheck, title: 'Agendamento Online', description: 'Pacientes agendam sozinhos nos horários livres que você libera.', status: 'active' as const },
  { icon: RefreshCw, title: 'Reagendamento', description: 'Reagende consultas em 1 clique com notificação automática.', status: 'active' as const },
  { icon: CalendarOff, title: 'Cancelamento', description: 'Cancelamentos com política automática de reembolso e remarcação.', status: 'active' as const },
  { icon: ListOrdered, title: 'Lista de Espera', description: 'Fila inteligente que oferece horários vagos automaticamente.', status: 'active' as const },
  { icon: CalendarRange, title: 'Horários Disponíveis', description: 'Controle granular de slots abertos por dia, hora e modalidade.', status: 'active' as const },
  { icon: Lock, title: 'Bloqueio de Horários', description: 'Bloqueie períodos para férias, almoço ou compromissos pessoais.', status: 'active' as const },
  { icon: Bell, title: 'Lembretes Automáticos', description: 'Lembretes por WhatsApp, e-mail e SMS reduzindo faltas em até 40%.', status: 'active' as const },
  { icon: Send, title: 'Confirmação de Consultas', description: 'Pacientes confirmam presença com 1 clique no WhatsApp.', status: 'active' as const },
  { icon: RefreshCw, title: 'Google Calendar', description: 'Sincronização bidirecional com Google Calendar.', status: 'active' as const },
  { icon: RefreshCw, title: 'Outlook Calendar', description: 'Sincronização bidirecional com Outlook/Office 365.', status: 'active' as const },
];

export default function AgendaPage() {
  const [view, setView] = useState<(typeof views)[number]>('Dia');
  const today = appointments.filter((a) => a.date === 'Hoje');
  const tomorrow = appointments.filter((a) => a.date === 'Amanhã');

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Agenda"
        description="Gerencie atendimentos, horários disponíveis e sincronizações com calendários externos."
        action={
          <CTAButton href="#" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
            Novo agendamento
          </CTAButton>
        }
      />

      {/* View toggle + navigation */}
      <div className="mb-6 flex flex-col gap-4 rounded-card border border-brand-mid/10 bg-white p-4 shadow-card md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <button className="flex h-9 w-9 items-center justify-center rounded-lg text-brand-mid/60 hover:bg-brand-light/60 hover:text-brand-accent">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-semibold text-brand-dark">Julho 2026</span>
            <span className="rounded-full bg-brand-light/70 px-3 py-0.5 text-xs font-medium text-brand-accent">Hoje</span>
          </div>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg text-brand-mid/60 hover:bg-brand-light/60 hover:text-brand-accent">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="flex items-center gap-1 rounded-xl border border-brand-mid/10 bg-canvas p-1">
          {views.map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                view === v ? 'bg-brand-accent text-white shadow-card' : 'text-brand-mid/70 hover:text-brand-dark'
              )}
            >
              {v === 'Dia' && <Clock className="h-4 w-4" />}
              {v === 'Semana' && <CalendarDays className="h-4 w-4" />}
              {v === 'Mês' && <CalendarRange className="h-4 w-4" />}
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar grid */}
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card lg:col-span-2">
          <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">
            {view === 'Dia' ? 'Agenda diária' : view === 'Semana' ? 'Agenda semanal' : 'Agenda mensal'}
          </h3>
          <div className="space-y-1">
            {hours.map((hour) => {
              const apt = today.find((a) => a.time === hour);
              return (
                <div key={hour} className="flex min-h-[56px] gap-3 border-t border-brand-mid/5 pt-1">
                  <span className="w-12 flex-shrink-0 pt-2 text-xs font-medium text-brand-mid/40">{hour}</span>
                  {apt ? (
                    <div className="group flex flex-1 cursor-pointer items-center gap-3 rounded-xl border-l-2 border-brand-accent bg-brand-light/40 p-3 transition-all hover:bg-brand-light/70">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                        {apt.initials}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-brand-dark">{apt.patient}</p>
                        <p className="flex items-center gap-1.5 text-[11px] text-brand-mid/50">
                          {apt.type === 'Online' ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                          {apt.duration} · {apt.type}
                        </p>
                      </div>
                      <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-medium', statusColors[apt.status])}>
                        {apt.status}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-1 items-center rounded-xl border border-dashed border-brand-mid/15 p-3 text-xs text-brand-mid/40 transition-colors hover:border-brand-accent/40 hover:text-brand-accent">
                      + Disponível
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar: upcoming + waitlist + sync */}
        <div className="space-y-6">
          <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
            <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-brand-dark">
              <Clock className="h-4 w-4 text-brand-accent" /> Próximos
            </h3>
            <div className="space-y-3">
              {[...today, ...tomorrow].slice(0, 5).map((apt) => (
                <div key={apt.id} className="flex items-center gap-3 rounded-xl border border-brand-mid/8 bg-canvas/60 p-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                    {apt.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-brand-dark">{apt.patient}</p>
                    <p className="text-[11px] text-brand-mid/50">{apt.date} · {apt.time} · {apt.type}</p>
                  </div>
                  {apt.type === 'Online' ? <Video className="h-4 w-4 text-brand-accent" /> : <MapPin className="h-4 w-4 text-sage-mid" />}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
            <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-brand-dark">
              <ListOrdered className="h-4 w-4 text-brand-accent" /> Lista de espera
            </h3>
            <div className="space-y-2">
              {['Beatriz Costa', 'Lucas Martins', 'Sofia Almeida'].map((name, i) => (
                <div key={name} className="flex items-center justify-between rounded-lg border border-brand-mid/8 bg-canvas/60 p-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-light/70 text-[10px] font-semibold text-brand-accent">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-brand-dark">{name}</span>
                  </div>
                  <button className="text-xs font-medium text-brand-accent hover:underline">Oferecer horário</button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
            <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-brand-dark">
              <RefreshCw className="h-4 w-4 text-brand-accent" /> Sincronização
            </h3>
            <div className="space-y-3">
              {[
                { name: 'Google Calendar', status: 'Conectado', on: true },
                { name: 'Outlook Calendar', status: 'Desconectado', on: false },
              ].map((sync) => (
                <div key={sync.name} className="flex items-center justify-between rounded-lg border border-brand-mid/8 bg-canvas/60 p-3">
                  <span className="text-sm font-medium text-brand-dark">{sync.name}</span>
                  <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-medium', sync.on ? 'bg-sage-light text-sage-dark' : 'bg-gray-100 text-gray-500')}>
                    {sync.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features grid */}
      <div className="mt-10">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Recursos da agenda</h3>
        <FeatureGrid features={agendaFeatures} columns={4} />
      </div>
    </div>
  );
}
