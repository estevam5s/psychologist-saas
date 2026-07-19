'use client';

import {
  Video,
  CreditCard,
  Cloud,
  Brain,
  Plug,
  Check,
  Plus,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { CTAButton } from '@/components/ui/cta-button';
import { cn } from '@/lib/utils';

const integrations = [
  { icon: Video, name: 'Google Meet', category: 'Videoconferência', connected: true, desc: 'Sessões online via Google Meet' },
  { icon: Video, name: 'Zoom', category: 'Videoconferência', connected: true, desc: 'Sessões online via Zoom' },
  { icon: CreditCard, name: 'Stripe', category: 'Pagamentos', connected: false, desc: 'Cobranças internacionais' },
  { icon: CreditCard, name: 'Mercado Pago', category: 'Pagamentos', connected: true, desc: 'PIX, cartão e boleto' },
  { icon: CreditCard, name: 'Asaas', category: 'Pagamentos', connected: false, desc: 'Cobranças e assinaturas' },
  { icon: Brain, name: 'OpenAI', category: 'Inteligência Artificial', connected: true, desc: 'IA para registros clínicos' },
  { icon: Cloud, name: 'Google Drive', category: 'Armazenamento', connected: false, desc: 'Backup de documentos' },
  { icon: Cloud, name: 'Dropbox', category: 'Armazenamento', connected: false, desc: 'Sincronização de arquivos' },
];

const categoryColors: Record<string, string> = {
  'Videoconferência': 'bg-brand-light text-brand-accent',
  'Pagamentos': 'bg-sage-light text-sage-dark',
  'Inteligência Artificial': 'bg-amber-100 text-amber-700',
  'Armazenamento': 'bg-violet-100 text-violet-600',
};

export default function IntegracoesPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Integrações"
        description="Conecte ferramentas externas ao Psi: videoconferência, pagamentos, IA e armazenamento."
        action={
          <CTAButton href="#" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
            Nova integração
          </CTAButton>
        }
      />

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Integrações ativas', value: '4', icon: Plug, color: 'text-sage-dark' },
          { label: 'Disponíveis', value: '8', icon: Plug, color: 'text-brand-accent' },
          { label: 'Categorias', value: '4', icon: Plug, color: 'text-amber-600' },
        ].map((s) => (
          <div key={s.label} className="rounded-card border border-brand-mid/10 bg-white p-5 shadow-card">
            <s.icon className={cn('h-5 w-5', s.color)} strokeWidth={1.8} />
            <p className="mt-3 font-display text-2xl font-semibold text-brand-dark">{s.value}</p>
            <p className="text-xs text-brand-mid/50">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Integration cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {integrations.map((int) => (
          <div
            key={int.name}
            className="group rounded-card border border-brand-mid/10 bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-brand-accent/30 hover:shadow-glow"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light/60 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
                <int.icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <span
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-[10px] font-medium',
                  int.connected ? 'bg-sage-light text-sage-dark' : 'bg-gray-100 text-gray-500'
                )}
              >
                {int.connected ? 'Conectado' : 'Desligado'}
              </span>
            </div>
            <h3 className="mt-4 font-display text-sm font-semibold text-brand-dark">{int.name}</h3>
            <p className="text-xs text-brand-mid/50">{int.desc}</p>
            <div className="mt-3">
              <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-medium', categoryColors[int.category])}>
                {int.category}
              </span>
            </div>
            <button
              className={cn(
                'mt-4 w-full rounded-btn py-2 text-xs font-medium transition-colors',
                int.connected
                  ? 'border border-brand-mid/15 text-brand-mid/70 hover:text-brand-accent'
                  : 'bg-brand-accent text-white shadow-card hover:bg-brand-mid'
              )}
            >
              {int.connected ? 'Configurar' : 'Conectar'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
