'use client';

import { BookOpen, Code2, Webhook, KeyRound, Download, Terminal } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard, ProseSection } from '@/components/sections/marketing-page';

const sections = [
  { icon: BookOpen, title: 'Introdução', desc: 'Visão geral da API, autenticação e primeiros passos.' },
  { icon: KeyRound, title: 'Autenticação', desc: 'Como obter e usar chaves de API com segurança.' },
  { icon: Code2, title: 'Endpoints', desc: 'Referência completa de rotas REST e parâmetros.' },
  { icon: Webhook, title: 'Webhooks', desc: 'Receba eventos de agendamento, pagamento e sessões.' },
  { icon: Download, title: 'SDKs', desc: 'Bibliotecas oficiais em JavaScript, Python e PHP.' },
  { icon: Terminal, title: 'Exemplos', desc: 'Snippets prontos para os fluxos mais comuns.' },
];

export default function DocumentacaoPage() {
  return (
    <MarketingPage
      eyebrow="Suporte"
      title="Documentação para desenvolvedores"
      description="Integre o Psi ao seu fluxo de trabalho com nossa API REST e webhooks."
    >
      <CardGrid>
        {sections.map((s) => (
          <InfoCard key={s.title} icon={s.icon} title={s.title}>
            {s.desc}
          </InfoCard>
        ))}
      </CardGrid>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Autenticação</h2>
        <ProseSection>
          <p className="mt-4 text-sm leading-relaxed text-brand-mid/80">
            O Psi usa autenticação por chave de API (Bearer token). Inclua sua chave no cabeçalho
            de cada requisição. Mantenha sua chave segura e nunca a exponha no código do cliente.
          </p>
        </ProseSection>
        <div className="mt-6 overflow-hidden rounded-xl bg-brand-dark">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-red-400/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
            <span className="h-3 w-3 rounded-full bg-green-400/70" />
            <span className="ml-2 text-xs text-white/50">request.ts</span>
          </div>
          <pre className="overflow-x-auto p-4 text-xs text-white/90"><code>{`const res = await fetch('https://api.psi.com.br/v1/appointments', {
  headers: {
    'Authorization': 'Bearer sk_live_...',
    'Content-Type': 'application/json',
  },
});
const data = await res.json();`}</code></pre>
        </div>
      </div>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Webhooks</h2>
        <ProseSection>
          <p className="mt-4 text-sm leading-relaxed text-brand-mid/80">
            Inscreva-se em eventos para automatizar fluxos. Cada evento é assinado com HMAC-SHA256
            para garantir a integridade da mensagem.
          </p>
        </ProseSection>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            'appointment.created',
            'appointment.confirmed',
            'appointment.cancelled',
            'session.started',
            'payment.received',
            'patient.created',
          ].map((e) => (
            <span key={e} className="rounded-lg bg-canvas/60 px-4 py-2.5 font-mono text-xs text-brand-dark">
              {e}
            </span>
          ))}
        </div>
      </div>
    </MarketingPage>
  );
}
