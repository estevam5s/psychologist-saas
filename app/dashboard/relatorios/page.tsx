'use client';

import {
  BarChart3,
  Users,
  CalendarClock,
  TrendingUp,
  Download,
  FileText,
  FileSpreadsheet,
  DollarSign,
  Activity,
} from 'lucide-react';
import { StatCard, BarChart, PageHeader } from '@/components/dashboard/ui';
import { CTAButton } from '@/components/ui/cta-button';
import { revenueChart, sessionsChart, kpis } from '@/lib/dashboard/data';
import { cn } from '@/lib/utils';

const dashboards = [
  { icon: DollarSign, label: 'Dashboard Financeiro', desc: 'Receitas, despesas e fluxo de caixa' },
  { icon: Activity, label: 'Dashboard Clínico', desc: 'Atendimentos, evolução e outcomes' },
  { icon: CalendarClock, label: 'Dashboard de Agendamentos', desc: 'Ocupação, faltas e taxa de cancelamento' },
];

const reportTypes = [
  { label: 'Relatórios de Atendimento', icon: CalendarClock },
  { label: 'Relatórios Financeiros', icon: DollarSign },
  { label: 'Receita por Período', icon: TrendingUp },
  { label: 'Sessões por Período', icon: CalendarClock },
  { label: 'Pacientes Ativos', icon: Users },
  { label: 'Novos Pacientes', icon: Users },
  { label: 'Frequência de Atendimento', icon: Activity },
  { label: 'Taxa de Cancelamento', icon: BarChart3 },
];

export default function RelatoriosPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Relatórios"
        description="Dashboards gerenciais e relatórios detalhados com exportação em PDF e Excel."
        action={
          <>
            <CTAButton href="#" variant="secondary" size="sm" icon={<FileText className="h-4 w-4" />}>
              Exportar PDF
            </CTAButton>
            <CTAButton href="#" variant="secondary" size="sm" icon={<FileSpreadsheet className="h-4 w-4" />}>
              Exportar Excel
            </CTAButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={kpis.revenue.label} value={kpis.revenue.value} trend={kpis.revenue.trend} icon={TrendingUp} accent="green" />
        <StatCard label={kpis.sessions.label} value={kpis.sessions.value} trend={kpis.sessions.trend} icon={CalendarClock} accent="blue" />
        <StatCard label={kpis.patients.label} value={kpis.patients.value} trend={kpis.patients.trend} icon={Users} accent="violet" />
        <StatCard label={kpis.retention.label} value={kpis.retention.value} trend={kpis.retention.trend} icon={BarChart3} accent="amber" />
      </div>

      {/* Dashboards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dashboards.map((d) => (
          <button
            key={d.label}
            className="group flex items-center gap-4 rounded-card border border-brand-mid/10 bg-white p-5 text-left shadow-card transition-all hover:-translate-y-1 hover:border-brand-accent/30 hover:shadow-glow"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light/60 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
              <d.icon className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-brand-dark">{d.label}</p>
              <p className="text-xs text-brand-mid/50">{d.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-brand-dark">Faturamento</h3>
            <span className="text-xs text-brand-mid/50">8 meses</span>
          </div>
          <BarChart data={revenueChart} height={200} color="from-brand-accent/40 to-brand-accent" />
        </div>

        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-brand-dark">Sessões por dia</h3>
            <span className="text-xs text-brand-mid/50">Esta semana</span>
          </div>
          <BarChart data={sessionsChart} height={200} color="from-sage-mid/40 to-sage-mid" />
        </div>
      </div>

      {/* Report types */}
      <div className="mt-6 rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Tipos de relatório</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {reportTypes.map((r) => (
            <button
              key={r.label}
              className="group flex items-center gap-3 rounded-xl border border-brand-mid/8 bg-canvas/60 p-4 text-left transition-all hover:border-brand-accent/30 hover:bg-white"
            >
              <r.icon className="h-5 w-5 text-brand-accent" strokeWidth={1.8} />
              <span className="text-sm font-medium text-brand-dark">{r.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Demographics */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Faixa etária', data: [{ label: '18-30', value: 34 }, { label: '31-45', value: 42 }, { label: '46-60', value: 18 }, { label: '60+', value: 6 }] },
          { title: 'Modalidade', data: [{ label: 'Presencial', value: 58 }, { label: 'Online', value: 42 }] },
          { title: 'Origem do paciente', data: [{ label: 'Indicação', value: 48 }, { label: 'Instagram', value: 26 }, { label: 'Google', value: 16 }, { label: 'Convênio', value: 10 }] },
        ].map((chart) => (
          <div key={chart.title} className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
            <h3 className="mb-4 font-display text-lg font-semibold text-brand-dark">{chart.title}</h3>
            <div className="space-y-3">
              {chart.data.map((d) => (
                <div key={d.label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-brand-mid/70">{d.label}</span>
                    <span className="font-medium text-brand-dark">{d.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-ceramic">
                    <div className="h-full rounded-full bg-brand-accent" style={{ width: `${d.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
