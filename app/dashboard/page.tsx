'use client';

import Link from 'next/link';
import {
  DollarSign,
  CalendarClock,
  Users,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  Video,
  Plus,
  ChevronRight,
} from 'lucide-react';
import { StatCard, BarChart, PageHeader } from '@/components/dashboard/ui';
import { CTAButton } from '@/components/ui/cta-button';
import {
  appointments,
  kpis,
  revenueChart,
  transactions,
} from '@/lib/dashboard/data';

const statusColors: Record<string, string> = {
  Confirmado: 'bg-sage-light text-sage-dark',
  Pendente: 'bg-amber-100 text-amber-700',
  Cancelado: 'bg-red-100 text-red-600',
};

export default function DashboardHome() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Visão geral"
        description="Bom dia, Dra. Mariana. Aqui está o resumo da sua clínica hoje."
        action={
          <>
            <CTAButton href="/dashboard/agenda" variant="secondary" size="sm">
              Ver agenda
            </CTAButton>
            <CTAButton href="/dashboard/agenda" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
              Novo agendamento
            </CTAButton>
          </>
        }
      />

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard label={kpis.revenue.label} value={kpis.revenue.value} trend={kpis.revenue.trend} icon={DollarSign} accent="green" />
        <StatCard label={kpis.sessions.label} value={kpis.sessions.value} trend={kpis.sessions.trend} icon={CalendarClock} accent="blue" />
        <StatCard label={kpis.patients.label} value={kpis.patients.value} trend={kpis.patients.trend} icon={Users} accent="violet" />
        <StatCard label={kpis.retention.label} value={kpis.retention.value} trend={kpis.retention.trend} icon={TrendingUp} accent="green" />
        <StatCard label={kpis.occupancy.label} value={kpis.occupancy.value} trend={kpis.occupancy.trend} icon={TrendingUp} accent="blue" />
        <StatCard label={kpis.noShows.label} value={kpis.noShows.value} trend={kpis.noShows.trend} trendUp={false} icon={TrendingUp} accent="amber" />
      </div>

      {/* Charts + agenda */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Revenue chart */}
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-brand-dark">Faturamento</h3>
              <p className="text-xs text-brand-mid/50">Últimos 8 meses</p>
            </div>
            <span className="flex items-center gap-1 text-xs font-medium text-sage-dark">
              <ArrowUpRight className="h-4 w-4" /> +22% no período
            </span>
          </div>
          <BarChart data={revenueChart} height={200} />
        </div>

        {/* Today agenda */}
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-brand-dark">Agenda de hoje</h3>
            <Link href="/dashboard/agenda" className="text-xs font-medium text-brand-accent hover:underline">
              Ver tudo
            </Link>
          </div>
          <div className="space-y-3">
            {appointments.filter((a) => a.date === 'Hoje').map((apt) => (
              <div
                key={apt.id}
                className="group flex items-center gap-3 rounded-xl border border-brand-mid/8 bg-canvas/60 p-3 transition-colors hover:border-brand-accent/30 hover:bg-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                  {apt.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-brand-dark">{apt.patient}</p>
                  <p className="text-[11px] text-brand-mid/50">
                    {apt.time} · {apt.type} · {apt.duration}
                  </p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${statusColors[apt.status]}`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent transactions + AI */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-brand-dark">Cobranças recentes</h3>
            <Link href="/dashboard/financeiro" className="text-xs font-medium text-brand-accent hover:underline">
              Ver tudo
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-mid/10 text-left text-xs uppercase tracking-wider text-brand-mid/40">
                  <th className="pb-3 font-medium">Paciente</th>
                  <th className="pb-3 font-medium">Data</th>
                  <th className="pb-3 font-medium">Método</th>
                  <th className="pb-3 text-right font-medium">Valor</th>
                  <th className="pb-3 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 5).map((t) => (
                  <tr key={t.id} className="border-b border-brand-mid/5 transition-colors hover:bg-canvas/60">
                    <td className="py-3 font-medium text-brand-dark">{t.patient}</td>
                    <td className="py-3 text-brand-mid/60">{t.date}</td>
                    <td className="py-3 text-brand-mid/60">{t.method}</td>
                    <td className="py-3 text-right font-medium text-brand-dark">R$ {t.amount}</td>
                    <td className="py-3 text-right">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                          t.status === 'Pago'
                            ? 'bg-sage-light text-sage-dark'
                            : t.status === 'Pendente'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-red-100 text-red-600'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI card */}
        <div className="relative overflow-hidden rounded-card border border-brand-accent/20 bg-gradient-to-br from-brand-light/40 to-white p-6 shadow-card">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-accent/15 blur-2xl" />
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent text-white shadow-card">
            <Sparkles className="h-5 w-5" />
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold text-brand-dark">IA · Rascunho pronto</h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-mid/70">
            A IA preparou um rascunho de evolução clínica para a sessão das 09:00
            com Ana Souza, com base no áudio da sessão. Revise e aprove.
          </p>
          <CTAButton href="/dashboard/prontuario" variant="primary" size="sm" className="mt-5" icon={<ChevronRight className="h-4 w-4" />}>
            Revisar rascunho
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
