'use client';

import {
  Sparkles,
  Wand2,
  Mic,
  Search,
  FileText,
  Brain,
  Play,
  Check,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { FeatureGrid } from '@/components/dashboard/feature-grid';
import { CTAButton } from '@/components/ui/cta-button';
import { cn } from '@/lib/utils';

const aiTools = [
  {
    icon: Sparkles,
    title: 'Resumo de Sessões',
    description: 'A IA resume automaticamente o conteúdo da sessão a partir do áudio, destacando pontos-chave.',
    status: 'active' as const,
  },
  {
    icon: Brain,
    title: 'Organização de Anotações',
    description: 'Organiza anotações dispersas em estruturas clínicas coerentes por paciente.',
    status: 'active' as const,
  },
  {
    icon: Mic,
    title: 'Transcrição de Áudio',
    description: 'Transcrição em tempo real da sessão com identificação de falas.',
    status: 'active' as const,
  },
  {
    icon: FileText,
    title: 'Geração de Documentos',
    description: 'Gera receitas, declarações, atestados e relatórios a partir de comandos.',
    status: 'active' as const,
  },
  {
    icon: Search,
    title: 'Busca Inteligente em Prontuários',
    description: 'Pesquise por conteúdo semântico em todos os prontuários da clínica.',
    status: 'active' as const,
  },
];

const recentDrafts = [
  { patient: 'Ana Souza', type: 'Evolução', summary: 'Paciente relata melhora na gestão da ansiedade. Segue com técnicas de respiração e registro de pensamentos.', time: 'há 2h' },
  { patient: 'Carlos Lima', type: 'Resumo', summary: 'Sessão focada em estratégias de enfrentamento. Paciente demonstrou insight sobre padrões de evitação.', time: 'há 5h' },
  { patient: 'Júlia Reis', type: 'Transcrição', summary: 'Transcrição completa da sessão com 48min. Identificados 3 temas recorrentes.', time: 'há 1d' },
];

export default function IAPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Inteligência Artificial"
        description="IA para apoio administrativo em registros clínicos. A decisão clínica é sempre do profissional."
        action={
          <CTAButton href="#" variant="primary" size="sm" icon={<Wand2 className="h-4 w-4" />}>
            Gerar rascunho
          </CTAButton>
        }
      />

      {/* Disclaimer */}
      <div className="mb-6 rounded-card border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
          <p className="text-sm text-amber-800">
            <strong>Aviso:</strong> A IA é uma ferramenta de apoio administrativo. Ela não substitui o
            julgamento clínico, diagnóstico ou decisão terapêutica. Todo rascunho deve ser revisado e
            aprovado pelo profissional responsável.
          </p>
        </div>
      </div>

      {/* AI tools */}
      <div className="mb-6">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Ferramentas de IA</h3>
        <FeatureGrid features={aiTools} columns={3} />
      </div>

      {/* Recent drafts */}
      <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Rascunhos recentes</h3>
        <div className="space-y-3">
          {recentDrafts.map((d, i) => (
            <div key={i} className="group flex items-start gap-3 rounded-xl border border-brand-mid/8 bg-canvas/60 p-4 transition-all hover:border-brand-accent/30 hover:bg-white">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                {d.patient.split(' ').map((n) => n[0]).join('')}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-brand-dark">{d.patient}</p>
                  <span className="rounded-full bg-brand-light/70 px-2 py-0.5 text-[10px] font-medium text-brand-accent">
                    {d.type}
                  </span>
                  <span className="text-[10px] text-brand-mid/40">{d.time}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-brand-mid/70">{d.summary}</p>
              </div>
              <button className="flex items-center gap-1 rounded-full bg-brand-accent px-3 py-1.5 text-[10px] font-medium text-white shadow-card transition-transform hover:scale-105">
                <Play className="h-3 w-3" /> Revisar
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Smart search */}
      <div className="mt-6 rounded-card border border-brand-accent/20 bg-gradient-to-br from-brand-light/30 to-white p-6 shadow-card">
        <h3 className="mb-2 flex items-center gap-2 font-display text-lg font-semibold text-brand-dark">
          <Search className="h-5 w-5 text-brand-accent" /> Busca inteligente em prontuários
        </h3>
        <p className="mb-4 text-sm text-brand-mid/70">Pesquise por conteúdo semântico em todos os registros clínicos.</p>
        <div className="flex gap-2">
          <input
            placeholder="Ex: pacientes com queixa de ansiedade social nos últimos 6 meses..."
            className="h-11 flex-1 rounded-xl border border-brand-mid/10 bg-white px-4 text-sm text-brand-dark shadow-card outline-none transition-colors placeholder:text-brand-mid/40 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
          />
          <CTAButton href="#" variant="primary" size="md" icon={<Search className="h-4 w-4" />}>
            Buscar
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
