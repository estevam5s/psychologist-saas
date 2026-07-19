'use client';

import {
  Sparkles,
  FileText,
  ClipboardList,
  FileCheck,
  Plus,
  Wand2,
  PenTool,
  Upload,
  FolderOpen,
  ListChecks,
  FileSignature,
  Pill,
  FileBadge,
  Send,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { FeatureGrid } from '@/components/dashboard/feature-grid';
import { CTAButton } from '@/components/ui/cta-button';
import { prontuarioEntries } from '@/lib/dashboard/data';
import { cn } from '@/lib/utils';

const typeColors: Record<string, string> = {
  'Evolução': 'bg-brand-light text-brand-accent',
  'Anamnese': 'bg-sage-light text-sage-dark',
  'Prescrição': 'bg-amber-100 text-amber-700',
  'Documento': 'bg-violet-100 text-violet-600',
};

const documentTypes = [
  { icon: Pill, label: 'Receitas', desc: 'Receitas digitais' },
  { icon: FileBadge, label: 'Declarações', desc: 'Declarações de comparecimento' },
  { icon: FileText, label: 'Atestados', desc: 'Atestados médico-psicológicos' },
  { icon: Send, label: 'Encaminhamentos', desc: 'Encaminhamentos a especialistas' },
  { icon: FileText, label: 'Relatórios Clínicos', desc: 'Relatórios detalhados' },
  { icon: FileSignature, label: 'Contratos', desc: 'Contratos de prestação' },
  { icon: FileCheck, label: 'Termos de Consentimento', desc: 'Termos assinados digitalmente' },
];

const prontuarioFeatures = [
  { icon: PenTool, title: 'Assinatura Eletrônica', description: 'Assinatura válida por certificado para documentos e termos.', status: 'active' as const },
  { icon: ClipboardList, title: 'Formulários Personalizados', description: 'Crie formulários customizados para cada tipo de atendimento.', status: 'active' as const },
  { icon: FileText, title: 'Anamnese Online', description: 'Pacientes preenchem anamnese antes da primeira sessão.', status: 'active' as const },
  { icon: ListChecks, title: 'Questionários', description: 'Questionários padronizados e personalizáveis.', status: 'active' as const },
  { icon: ListChecks, title: 'Escalas Psicológicas', description: 'BDI, BAI, PHQ-9 e outras escalas com scoring automático.', status: 'active' as const },
  { icon: ClipboardList, title: 'Formulários Pré-consulta', description: 'Coleta de dados antes de cada sessão.', status: 'active' as const },
  { icon: ClipboardList, title: 'Formulários Pós-consulta', description: 'Feedback e evolução percebida após a sessão.', status: 'active' as const },
  { icon: Upload, title: 'Upload de Arquivos', description: 'Anexe laudos, exames e documentos ao prontuário.', status: 'active' as const },
  { icon: FolderOpen, title: 'Organização de Documentos', description: 'Categorias, tags e busca inteligente em documentos.', status: 'active' as const },
];

export default function ProntuarioPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Prontuário e Documentos"
        description="Registros clínicos, anamnese, prescrições, documentos e formulários com assinatura eletrônica."
        action={
          <CTAButton href="#" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
            Novo registro
          </CTAButton>
        }
      />

      {/* AI draft banner */}
      <div className="mb-6 relative overflow-hidden rounded-card border border-brand-accent/20 bg-gradient-to-br from-brand-light/40 to-white p-6 shadow-card">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-accent/15 blur-2xl" />
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-accent text-white shadow-card">
              <Wand2 className="h-6 w-6" />
            </span>
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-brand-dark">
                Rascunho de IA pronto
                <span className="rounded-full bg-sage-light px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sage-dark">Novo</span>
              </h3>
              <p className="mt-1 text-sm text-brand-mid/70">
                A IA preparou uma sugestão de evolução para a sessão das 09:00 com Ana Souza,
                com base no áudio da sessão. Revise, edite e aprove — a decisão clínica é sempre sua.
              </p>
            </div>
          </div>
          <CTAButton href="#" variant="primary" size="md" icon={<Sparkles className="h-4 w-4" />}>
            Revisar rascunho
          </CTAButton>
        </div>
      </div>

      {/* Document types */}
      <div className="mb-6">
        <h3 className="mb-4 font-display text-lg font-semibold text-brand-dark">Gerar documento</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {documentTypes.map((d) => (
            <button
              key={d.label}
              className="group flex items-center gap-3 rounded-card border border-brand-mid/10 bg-white p-4 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-accent/30 hover:shadow-glow"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light/60 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
                <d.icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-sm font-medium text-brand-dark">{d.label}</p>
                <p className="text-[11px] text-brand-mid/50">{d.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
        <h3 className="mb-6 font-display text-lg font-semibold text-brand-dark">Registros recentes</h3>
        <div className="space-y-4">
          {prontuarioEntries.map((entry) => (
            <div key={entry.id} className="flex gap-4 border-l-2 border-brand-mid/10 pl-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-medium', typeColors[entry.type])}>
                    {entry.type}
                  </span>
                  <span className="text-xs text-brand-mid/50">{entry.date}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-brand-dark">{entry.patient}</p>
                <p className="mt-1 text-sm leading-relaxed text-brand-mid/70">{entry.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features grid */}
      <div className="mt-10">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Recursos do prontuário</h3>
        <FeatureGrid features={prontuarioFeatures} columns={4} />
      </div>
    </div>
  );
}
