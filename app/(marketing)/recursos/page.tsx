'use client';

import {
  CalendarClock,
  FileText,
  Video,
  CreditCard,
  BarChart3,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Users,
  Stethoscope,
  ClipboardList,
  FileCheck,
  Bell,
  Lock,
  BrainCircuit,
} from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard } from '@/components/sections/marketing-page';

const features = [
  { icon: CalendarClock, title: 'Agenda inteligente', desc: 'Visão diária, semanal e mensal com blocos de horário, encaixes, lista de espera e lembretes automáticos por WhatsApp e e-mail.' },
  { icon: FileText, title: 'Prontuário digital', desc: 'Modelos personalizáveis, anamnese, evolução e anexos em um prontuário estruturado e sempre acessível.' },
  { icon: Users, title: 'Cadastro de pacientes', desc: 'Fichas completas com histórico, documentos, planos terapêuticos e comunicação centralizada.' },
  { icon: Video, title: 'Videoconferência', desc: 'Sessões online estáveis com sala virtual privada, link automático e gravação opcional.' },
  { icon: CreditCard, title: 'Cobranças automáticas', desc: 'PIX, cartão e boleto com conciliação automática contra a agenda e recibos profissionais.' },
  { icon: BarChart3, title: 'Relatórios', desc: 'Indicadores de ocupação, faturamento, perfil de pacientes e retenção com exportação para PDF e Excel.' },
  { icon: MessageSquare, title: 'WhatsApp integrado', desc: 'Comunique-se sem sair do sistema, com histórico por paciente e templates de mensagens.' },
  { icon: Sparkles, title: 'IA para registros', desc: 'Ferramenta de apoio administrativo que sugere rascunhos de evolução a partir de áudio. Decisão clínica sempre sua.' },
  { icon: Stethoscope, title: 'Evolução clínica', desc: 'Acompanhe a evolução de cada paciente com notas estruturadas e linha do tempo do tratamento.' },
  { icon: ClipboardList, title: 'Anamnese digital', desc: 'Formulários inteligentes que o paciente preenche antes da consulta, integrados ao prontuário.' },
  { icon: FileCheck, title: 'Documentos', desc: 'Contratos, termos de consentimento, receitas e declarações gerados com 1 clique.' },
  { icon: ShieldCheck, title: 'Assinatura digital', desc: 'Assinatura válida por certificado para documentos e termos, com trilha de auditoria.' },
  { icon: Bell, title: 'Notificações', desc: 'Lembretes por e-mail, SMS e WhatsApp para reduzir faltas e melhorar a adesão.' },
  { icon: Lock, title: 'Segurança e LGPD', desc: 'Criptografia AES-256, backups automáticos e conformidade total com a LGPD.' },
  { icon: BrainCircuit, title: 'Dashboard', desc: 'Visão geral da clínica com KPIs, agenda do dia, recebimentos e tarefas em tempo real.' },
];

export default function RecursosPage() {
  return (
    <MarketingPage
      eyebrow="Recursos"
      title="Tudo que sua clínica precisa, em um só sistema"
      description="O Psi reúne agenda, prontuário, videoconferência, financeiro e IA em uma plataforma única, segura e brasileira."
    >
      <CardGrid>
        {features.map((f) => (
          <InfoCard key={f.title} icon={f.icon} title={f.title}>
            {f.desc}
          </InfoCard>
        ))}
      </CardGrid>
    </MarketingPage>
  );
}
