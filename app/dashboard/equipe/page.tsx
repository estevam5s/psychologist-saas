'use client';

import {
  Users,
  ShieldCheck,
  KeyRound,
  UserCog,
  Plus,
  MoreVertical,
  Lock,
  Check,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { FeatureGrid } from '@/components/dashboard/feature-grid';
import { CTAButton } from '@/components/ui/cta-button';
import { cn } from '@/lib/utils';

const team = [
  { name: 'Dra. Mariana Lopes', role: 'Psicóloga', email: 'mariana@psi.com.br', status: 'Ativo', '2fa': true, initials: 'ML' },
  { name: 'Dr. Rafael Andrade', role: 'Psicólogo', email: 'rafael@psi.com.br', status: 'Ativo', '2fa': true, initials: 'RA' },
  { name: 'Beatriz Nunes', role: 'Secretária', email: 'beatriz@psi.com.br', status: 'Ativo', '2fa': false, initials: 'BN' },
  { name: 'Lucas Ferreira', role: 'Psicólogo', email: 'lucas@psi.com.br', status: 'Inativo', '2fa': true, initials: 'LF' },
];

const roleColors: Record<string, string> = {
  'Psicóloga': 'bg-brand-light text-brand-accent',
  'Psicólogo': 'bg-brand-light text-brand-accent',
  'Secretária': 'bg-sage-light text-sage-dark',
};

const teamFeatures = [
  { icon: Users, title: 'Usuários', description: 'Gerencie todos os usuários da clínica com perfis individuais.', status: 'active' as const },
  { icon: UserCog, title: 'Equipe', description: 'Organize a equipe por departamentos e especialidades.', status: 'active' as const },
  { icon: Users, title: 'Psicólogos', description: 'Cadastro específico com CRP, abordagem e especialidades.', status: 'active' as const },
  { icon: UserCog, title: 'Secretárias', description: 'Acesso de recepção com permissões limitadas.', status: 'active' as const },
  { icon: Lock, title: 'Permissões', description: 'Controle granular de permissões por usuário e módulo.', status: 'active' as const },
  { icon: KeyRound, title: 'Funções', description: 'Crie funções customizadas (admin, clínico, recepção, financeiro).', status: 'active' as const },
  { icon: ShieldCheck, title: 'Autenticação 2FA', description: 'Autenticação em dois fatores obrigatória para acesso ao sistema.', status: 'active' as const },
  { icon: Users, title: 'Sessões Ativas', description: 'Monitore sessões ativas e dispositivos conectados.', status: 'active' as const },
];

export default function EquipePage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Equipe e Acesso"
        description="Usuários, permissões, funções, autenticação 2FA e sessões ativas."
        action={
          <CTAButton href="#" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
            Novo usuário
          </CTAButton>
        }
      />

      {/* Team table */}
      <div className="overflow-hidden rounded-card border border-brand-mid/10 bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-mid/10 bg-canvas/50 text-left text-xs uppercase tracking-wider text-brand-mid/40">
                <th className="px-5 py-4 font-medium">Usuário</th>
                <th className="px-5 py-4 font-medium">Função</th>
                <th className="px-5 py-4 font-medium">2FA</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {team.map((m) => (
                <tr key={m.email} className="border-b border-brand-mid/5 transition-colors hover:bg-canvas/50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                        {m.initials}
                      </span>
                      <div>
                        <p className="font-medium text-brand-dark">{m.name}</p>
                        <p className="text-[11px] text-brand-mid/50">{m.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-medium', roleColors[m.role])}>
                      {m.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {m['2fa'] ? (
                      <span className="flex items-center gap-1 text-xs font-medium text-sage-dark">
                        <ShieldCheck className="h-4 w-4" /> Ativada
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-medium text-amber-600">
                        <KeyRound className="h-4 w-4" /> Pendente
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-medium', m.status === 'Ativo' ? 'bg-sage-light text-sage-dark' : 'bg-gray-100 text-gray-500')}>
                      {m.status}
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

      {/* Active sessions */}
      <div className="mt-6 rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
        <h3 className="mb-4 font-display text-lg font-semibold text-brand-dark">Sessões ativas</h3>
        <div className="space-y-3">
          {[
            { user: 'Dra. Mariana Lopes', device: 'Chrome · macOS', location: 'São Paulo, SP', time: 'agora' },
            { user: 'Beatriz Nunes', device: 'Safari · iPhone', location: 'São Paulo, SP', time: 'há 5min' },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-brand-mid/8 bg-canvas/60 p-4">
              <span className="flex h-3 w-3 rounded-full bg-sage-mid">
                <span className="h-3 w-3 animate-ping rounded-full bg-sage-mid opacity-60" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-brand-dark">{s.user}</p>
                <p className="text-[11px] text-brand-mid/50">{s.device} · {s.location}</p>
              </div>
              <span className="text-[10px] text-brand-mid/40">{s.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Recursos de equipe</h3>
        <FeatureGrid features={teamFeatures} columns={4} />
      </div>
    </div>
  );
}
