'use client';

import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Phone,
  Mail,
  FileText,
  ClipboardList,
  Target,
  HeartPulse,
  History,
  User,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { FeatureGrid } from '@/components/dashboard/feature-grid';
import { CTAButton } from '@/components/ui/cta-button';
import { patients } from '@/lib/dashboard/data';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  'Em tratamento': 'bg-sage-light text-sage-dark',
  'Ativo': 'bg-brand-light text-brand-accent',
  'Inativo': 'bg-gray-100 text-gray-500',
};

const patientFeatures = [
  { icon: User, title: 'Cadastro de Pacientes', description: 'Ficha completa com dados pessoais, contato e convênio.', status: 'active' as const },
  { icon: FileText, title: 'Perfil do Paciente', description: 'Visão 360° com histórico, sessões, documentos e financeiro.', status: 'active' as const },
  { icon: History, title: 'Histórico Clínico', description: 'Linha do tempo completa de atendimentos e evolução.', status: 'active' as const },
  { icon: FileText, title: 'Prontuário Eletrônico', description: 'Registros estruturados com anexos e busca inteligente.', status: 'active' as const },
  { icon: HeartPulse, title: 'Evolução Clínica', description: 'Notas de evolução com modelos personalizáveis.', status: 'active' as const },
  { icon: ClipboardList, title: 'Anamnese', description: 'Formulários de anamnese digitais preenchidos online.', status: 'active' as const },
  { icon: Target, title: 'Queixa Principal', description: 'Registro estruturado da queixa e motivos do tratamento.', status: 'active' as const },
  { icon: Target, title: 'Objetivos Terapêuticos', description: 'Defina e acompanhe metas mensuráveis por paciente.', status: 'active' as const },
  { icon: ClipboardList, title: 'Plano Terapêutico', description: 'Plano de tratamento com sessões previstas e marcos.', status: 'active' as const },
  { icon: History, title: 'Histórico de Sessões', description: 'Todas as sessões presenciais e online em um só lugar.', status: 'active' as const },
];

export default function PacientesPage() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(patients[0]);

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Pacientes"
        description={`${patients.length} pacientes cadastrados. Gerencie perfis, histórico clínico e plano terapêutico.`}
        action={
          <CTAButton href="#" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
            Novo paciente
          </CTAButton>
        }
      />

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-mid/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar paciente por nome..."
            className="h-11 w-full rounded-xl border border-brand-mid/10 bg-white pl-11 pr-4 text-sm text-brand-dark shadow-card outline-none transition-colors placeholder:text-brand-mid/40 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
          />
        </div>
        <button className="flex h-11 items-center gap-2 rounded-xl border border-brand-mid/10 bg-white px-4 text-sm font-medium text-brand-mid/70 shadow-card hover:text-brand-accent">
          <Filter className="h-4 w-4" /> Filtros
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Table */}
        <div className="overflow-hidden rounded-card border border-brand-mid/10 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-mid/10 bg-canvas/50 text-left text-xs uppercase tracking-wider text-brand-mid/40">
                  <th className="px-5 py-4 font-medium">Paciente</th>
                  <th className="px-5 py-4 font-medium">Contato</th>
                  <th className="px-5 py-4 font-medium">Sessões</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className={cn(
                      'cursor-pointer border-b border-brand-mid/5 transition-colors hover:bg-canvas/50',
                      selected.id === p.id && 'bg-brand-light/30'
                    )}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                          {p.initials}
                        </span>
                        <div>
                          <p className="font-medium text-brand-dark">{p.name}</p>
                          <p className="text-[11px] text-brand-mid/50">{p.age} anos · {p.plan}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1.5 text-xs text-brand-mid/60"><Mail className="h-3 w-3" />{p.email}</span>
                        <span className="flex items-center gap-1.5 text-xs text-brand-mid/60"><Phone className="h-3 w-3" />{p.phone}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-medium text-brand-dark">{p.sessions}</td>
                    <td className="px-5 py-4">
                      <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-medium', statusColors[p.status])}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg text-brand-mid/50 hover:bg-brand-light/60 hover:text-brand-accent">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Patient detail */}
        <div className="space-y-6">
          <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
            <div className="flex flex-col items-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-lg font-semibold text-white">
                {selected.initials}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-brand-dark">{selected.name}</h3>
              <p className="text-xs text-brand-mid/50">{selected.age} anos · {selected.plan}</p>
              <span className={cn('mt-2 rounded-full px-2.5 py-0.5 text-[10px] font-medium', statusColors[selected.status])}>
                {selected.status}
              </span>
            </div>

            <div className="mt-5 space-y-3 border-t border-brand-mid/10 pt-4">
              <div className="flex items-center gap-2 text-sm text-brand-mid/70">
                <Mail className="h-4 w-4 text-brand-mid/40" /> {selected.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-brand-mid/70">
                <Phone className="h-4 w-4 text-brand-mid/40" /> {selected.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-brand-mid/70">
                <History className="h-4 w-4 text-brand-mid/40" /> {selected.sessions} sessões
              </div>
            </div>
          </div>

          <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
            <h4 className="mb-3 font-display text-sm font-semibold text-brand-dark">Plano terapêutico</h4>
            <div className="space-y-2">
              {[
                { label: 'Queixa principal', value: 'Ansiedade e crises de pânico' },
                { label: 'Objetivo', value: 'Reduzir frequência de crises em 50%' },
                { label: 'Abordagem', value: 'TCC — 12 sessões previstas' },
                { label: 'Progresso', value: 'Sessão 8 de 12' },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-brand-mid/8 bg-canvas/60 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-brand-mid/40">{item.label}</p>
                  <p className="mt-0.5 text-sm font-medium text-brand-dark">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features grid */}
      <div className="mt-10">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Recursos de pacientes</h3>
        <FeatureGrid features={patientFeatures} columns={4} />
      </div>
    </div>
  );
}
