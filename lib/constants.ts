import {
  CalendarClock,
  FileText,
  Video,
  CreditCard,
  BarChart3,
  FileCheck,
  Bell,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Lock,
  Cloud,
  Clock,
  Users,
  Stethoscope,
  ClipboardList,
  type LucideIcon,
} from 'lucide-react';

export type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    icon: CalendarClock,
    title: 'Organize toda sua clínica',
    description:
      'Centralize agenda, pacientes, prontuários e financeiro em um único lugar, com tudo conectado.',
  },
  {
    icon: Users,
    title: 'Agenda inteligente',
    description:
      'Lembretes automáticos, confirmações por WhatsApp e controle de faltas em tempo real.',
  },
  {
    icon: FileText,
    title: 'Prontuário digital',
    description:
      'Registros clínicos estruturados, anexos e histórico completo do paciente sempre à mão.',
  },
  {
    icon: Stethoscope,
    title: 'Evolução clínica',
    description:
      'Acompanhe a evolução de cada paciente com notas estruturadas e linha do tempo do tratamento.',
  },
  {
    icon: Video,
    title: 'Videoconferência integrada',
    description:
      'Realize sessões online sem sair do sistema, com link automático e histórico de atendimentos.',
  },
  {
    icon: CreditCard,
    title: 'Cobranças automáticas',
    description:
      'Faturas recorrentes, pagamentos por PIX ou cartão e reconciliação automática com a agenda.',
  },
];

export type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const steps: Step[] = [
  {
    number: '01',
    title: 'Crie sua conta',
    description:
      'Em menos de 2 minutos você configura sua clínica, horários e formas de pagamento.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Cadastre pacientes',
    description:
      'Importe contatos, convide pacientes e deixe que eles mesmos agendem nos horários livres.',
    icon: Users,
  },
  {
    number: '03',
    title: 'Faça consultas',
    description:
      'Atenda presencialmente ou por videoconferência e registre a evolução em poucos cliques.',
    icon: Stethoscope,
  },
  {
    number: '04',
    title: 'Receba pagamentos',
    description:
      'Cobranças automáticas, recibos e relatórios financeiros prontos para o contador.',
    icon: CreditCard,
  },
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  tag?: string;
};

export const features: Feature[] = [
  {
    icon: CalendarClock,
    title: 'Agenda',
    description:
      'Visão diária, semanal e mensal com blocos de horário, encaixes e lista de espera.',
  },
  {
    icon: FileText,
    title: 'Prontuário',
    description:
      'Modelos personalizáveis, anamnese, evolução e anexos em um prontuário estruturado.',
  },
  {
    icon: ClipboardList,
    title: 'Prescrição',
    description:
      'Receitas digitais com layout profissional e assinatura em conformidade.',
  },
  {
    icon: Video,
    title: 'Videoconferência',
    description: 'Sessões online estáveis, sala virtual privada e gravação opcional.',
  },
  {
    icon: CreditCard,
    title: 'Pagamentos',
    description: 'PIX, cartão e boleto com conciliação automática contra a agenda.',
  },
  {
    icon: BarChart3,
    title: 'Financeiro',
    description: 'Fluxo de caixa, DRE simplificado e relatórios por período.',
  },
  {
    icon: FileCheck,
    title: 'Relatórios',
    description: 'Indicadores de ocupação, faturamento e perfil de pacientes.',
  },
  {
    icon: ClipboardList,
    title: 'Anamnese',
    description: 'Formulários inteligentes que o paciente preenche antes da consulta.',
  },
  {
    icon: FileText,
    title: 'Documentos',
    description: 'Contratos, termos de consentimento e declarações com 1 clique.',
  },
  {
    icon: ShieldCheck,
    title: 'Assinatura digital',
    description: 'Assinatura válida por certificado para documentos e termos.',
  },
  {
    icon: Bell,
    title: 'Notificações',
    description: 'Lembretes por e-mail, SMS e WhatsApp para reduzir faltas.',
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp',
    description: 'Comunicação integrada sem sair do sistema, com histórico por paciente.',
  },
  {
    icon: Sparkles,
    title: 'IA para registros',
    description:
      'Ferramenta de apoio administrativo que sugere rascunhos de evolução a partir de áudio — decisão clínica sempre sua.',
    tag: 'Novo',
  },
];

export type Testimonial = {
  name: string;
  role: string;
  initials: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Dra. Mariana Lopes',
    role: 'Psicóloga Clínica · CRP 06/123456',
    initials: 'ML',
    quote:
      'Reduzi faltas em 40% só com os lembretes automáticos. O prontuário digital economiza minutos preciosos de cada sessão.',
  },
  {
    name: 'Dr. Rafael Andrade',
    role: 'Psicólogo Organizacional · CRP 05/987654',
    initials: 'RA',
    quote:
      'Migrei de planilhas para o Psi e nunca mais perci um recebimento. A conciliação com a agenda é cirúrgica.',
  },
  {
    name: 'Dra. Beatriz Nunes',
    role: 'Psicóloga · CRP 02/445566',
    initials: 'BN',
    quote:
      'A videoconferência integrada mudou meu atendimento online. Tudo fica registrado no prontuário, sem trocar de ferramenta.',
  },
  {
    name: 'Dr. Lucas Ferreira',
    role: 'Psicólogo · CRP 07/112233',
    initials: 'LF',
    quote:
      'A IA que sugere rascunhos de evolução me poupa até 10 minutos por paciente. Eu apenas reviso e aprovo.',
  },
];

export type FaqItem = { q: string; a: string };

export const faqs: FaqItem[] = [
  {
    q: 'O Psi atende à LGPD?',
    a: 'Sim. Todos os dados são criptografados em repouso e em trânsito, com backups automáticos diários e registros de acesso auditáveis.',
  },
  {
    q: 'Preciso instalar algum programa?',
    a: 'Não. O Psi roda no navegador em qualquer computador ou celular. Também enviamos lembretes via WhatsApp e e-mail sem instalação.',
  },
  {
    q: 'Como funciona o teste gratuito?',
    a: 'Você tem 14 dias com todos os recursos liberados, sem cartão de crédito. Ao final, escolhe o plano que cabe na sua rotina.',
  },
  {
    q: 'Posso migrar meus pacientes de outra ferramenta?',
    a: 'Sim. Importamos contatos e prontuários a partir de planilhas ou de sistemas anteriores com o apoio do nosso time de sucesso do cliente.',
  },
  {
    q: 'A IA substitui o julgamento clínico?',
    a: 'Não. A IA é uma ferramenta de apoio administrativo que sugere rascunhos de evolução. A revisão e a decisão clínica são sempre do profissional.',
  },
  {
    q: 'Posso cancelar quando quiser?',
    a: 'Sim. Não há multa nem fidelidade. O cancelamento é imediato e os dados podem ser exportados a qualquer momento.',
  },
];

export const clientLogos = [
  'Clínica Aurora',
  'PsiColetivo',
  'Mente em Foco',
  'Instituto Ser',
  'Vida Plena',
  'Espaço Equilíbrio',
];

export const securityFeatures = [
  {
    icon: ShieldCheck,
    title: 'LGPD por padrão',
    description:
      'Conformidade total com a Lei Geral de Proteção de Dados em cada etapa do fluxo.',
  },
  {
    icon: Lock,
    title: 'Dados criptografados',
    description: 'Criptografia AES-256 em repouso e TLS 1.3 em trânsito.',
  },
  {
    icon: Cloud,
    title: 'Backup automático',
    description: 'Cópias diárias com retenção geográfica e restauração rápida.',
  },
  {
    icon: Clock,
    title: 'Disponibilidade',
    description: 'Infraestrutura com 99,9% de uptime e monitoramento 24/7.',
  },
];

export const navLinks = [
  { label: 'Recursos', href: '#recursos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Segurança', href: '#seguranca' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
];

export const footerNav = {
  Produto: [
    { label: 'Recursos', href: '#recursos' },
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Segurança', href: '#seguranca' },
    { label: 'Preços', href: '#' },
  ],
  Empresa: [
    { label: 'Sobre', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Carreiras', href: '#' },
    { label: 'Contato', href: '#' },
  ],
  Legal: [
    { label: 'Termos de uso', href: '#' },
    { label: 'Privacidade', href: '#' },
    { label: 'LGPD', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
};
