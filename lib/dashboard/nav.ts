import {
  LayoutDashboard,
  CalendarClock,
  Users,
  Video,
  FileText,
  CreditCard,
  BarChart3,
  MessageSquare,
  Sparkles,
  Settings,
  ShieldCheck,
  Plug,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react';

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const sidebarSections: NavSection[] = [
  {
    title: 'Principal',
    items: [
      { label: 'Visão geral', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Agenda', href: '/dashboard/agenda', icon: CalendarClock, badge: '8' },
      { label: 'Pacientes', href: '/dashboard/pacientes', icon: Users },
      { label: 'Sessões', href: '/dashboard/sessoes', icon: Video, badge: '3' },
    ],
  },
  {
    title: 'Clínica',
    items: [
      { label: 'Prontuário', href: '/dashboard/prontuario', icon: FileText },
      { label: 'Documentos', href: '/dashboard/prontuario', icon: FileText },
      { label: 'IA · Registros', href: '/dashboard/ia', icon: Sparkles, badge: 'Novo' },
    ],
  },
  {
    title: 'Gestão',
    items: [
      { label: 'Financeiro', href: '/dashboard/financeiro', icon: CreditCard, badge: 'R$' },
      { label: 'Comunicação', href: '/dashboard/comunicacao', icon: MessageSquare },
      { label: 'Relatórios', href: '/dashboard/relatorios', icon: BarChart3 },
    ],
  },
  {
    title: 'Administração',
    items: [
      { label: 'Equipe', href: '/dashboard/equipe', icon: Users },
      { label: 'Integrações', href: '/dashboard/integracoes', icon: Plug },
      { label: 'Segurança', href: '/dashboard/configuracoes', icon: ShieldCheck },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Configurações', href: '/dashboard/configuracoes', icon: Settings },
      { label: 'Ajuda', href: '/dashboard/configuracoes', icon: HelpCircle },
    ],
  },
];
