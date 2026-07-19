'use client';

import { ShieldCheck, Lock, FileText, UserCheck, Database, Bell } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard, ProseSection } from '@/components/sections/marketing-page';

const pillars = [
  { icon: ShieldCheck, title: 'Conformidade total', desc: 'Atendemos a todos os requisitos da Lei nº 13.709/2018 (LGPD) e do CFEP.' },
  { icon: Lock, title: 'Criptografia', desc: 'AES-256 em repouso e TLS 1.3 em trânsito, padrão de instituições financeiras.' },
  { icon: FileText, title: 'Trilha de auditoria', desc: 'Registro de quem acessou cada prontuário, quando e de onde, com logs imutáveis.' },
  { icon: UserCheck, title: 'Direitos do titular', desc: 'Acesso, correção, portabilidade e exclusão de dados sob solicitação.' },
  { icon: Database, title: 'Backups', desc: 'Cópias diárias com retenção geográfica e restauração rápida.' },
  { icon: Bell, title: 'Resposta a incidentes', desc: 'Protocolo de notificação à ANPD em até 72h, conforme exigido por lei.' },
];

const rights = [
  'Confirmação da existência de tratamento de dados',
  'Acesso aos dados e informações sobre o tratamento',
  'Correção de dados incompletos, inexatos ou desatualizados',
  'Anonimização, bloqueio ou eliminação de dados desnecessários',
  'Portabilidade dos dados a outro fornecedor',
  'Eliminação dos dados pessoais tratados com consentimento',
  'Informação sobre compartilhamento com terceiros',
  'Revogação do consentimento a qualquer momento',
];

export default function LgpdPage() {
  return (
    <MarketingPage
      eyebrow="Legal"
      title="LGPD: sua privacidade é nossa prioridade"
      description="O Psi foi construído desde o primeiro dia em conformidade com a Lei Geral de Proteção de Dados."
    >
      <CardGrid>
        {pillars.map((p) => (
          <InfoCard key={p.title} icon={p.icon} title={p.title}>
            {p.desc}
          </InfoCard>
        ))}
      </CardGrid>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card md:p-12">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Direitos do titular de dados</h2>
        <p className="mt-2 text-sm text-brand-mid/70">
          Como titular dos seus dados, você pode exercer os seguintes direitos a qualquer momento:
        </p>
        <ProseSection>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {rights.map((r) => (
              <li key={r} className="text-sm leading-relaxed text-brand-mid/80">{r}</li>
            ))}
          </ul>
        </ProseSection>
        <div className="mt-8 rounded-xl bg-brand-light/40 p-5">
          <p className="text-sm text-brand-dark">
            Para exercer qualquer direito, escreva para <strong>dpo@psi.com.br</strong>.
            Respondemos em até 15 dias úteis.
          </p>
        </div>
      </div>
    </MarketingPage>
  );
}
