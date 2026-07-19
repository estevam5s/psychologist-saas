'use client';

import { useState } from 'react';
import {
  User,
  Bell,
  Shield,
  CreditCard,
  MessageSquare,
  Sparkles,
  Building2,
  Clock,
  Palette,
  Globe,
  Lock,
  HelpCircle,
  FileText,
  PlayCircle,
  LifeBuoy,
  MessageCircle,
  Lightbulb,
  Activity,
  Check,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/ui';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'clinica', label: 'Clínica', icon: Building2 },
  { id: 'perfil', label: 'Perfil profissional', icon: User },
  { id: 'horarios', label: 'Horários de atendimento', icon: Clock },
  { id: 'especialidades', label: 'Especialidades', icon: User },
  { id: 'personalizacao', label: 'Personalização', icon: Palette },
  { id: 'tema', label: 'Tema e idioma', icon: Globe },
  { id: 'preferencias', label: 'Preferências', icon: Bell },
  { id: 'notificacoes', label: 'Notificações', icon: Bell },
  { id: 'seguranca', label: 'Segurança e 2FA', icon: Shield },
  { id: 'lgpd', label: 'LGPD e privacidade', icon: Lock },
  { id: 'plano', label: 'Plano e cobrança', icon: CreditCard },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
  { id: 'ia', label: 'IA', icon: Sparkles },
  { id: 'ajuda', label: 'Central de ajuda', icon: HelpCircle },
  { id: 'faq', label: 'FAQ', icon: FileText },
  { id: 'tutoriais', label: 'Tutoriais', icon: PlayCircle },
  { id: 'suporte', label: 'Suporte', icon: LifeBuoy },
  { id: 'chamados', label: 'Abertura de chamados', icon: MessageCircle },
  { id: 'feedback', label: 'Feedback e sugestões', icon: Lightbulb },
  { id: 'status', label: 'Status do sistema', icon: Activity },
];

export default function ConfiguracoesPage() {
  const [active, setActive] = useState('clinica');

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader title="Configurações" description="Gerencie sua clínica, conta, integrações, segurança e suporte." />

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Tabs */}
        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={cn(
                'flex flex-shrink-0 items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                active === t.id
                  ? 'bg-brand-accent/12 text-brand-accent'
                  : 'text-brand-mid/70 hover:bg-brand-light/50 hover:text-brand-dark'
              )}
            >
              <t.icon className="h-4 w-4" strokeWidth={1.8} />
              {t.label}
            </button>
          ))}
        </nav>

        {/* Panel */}
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
          {active === 'clinica' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Configurações da clínica</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nome da clínica" value="Clínica Psi" />
                <Field label="CNPJ" value="12.345.678/0001-90" />
                <Field label="Endereço" value="Av. Paulista, 1000 · São Paulo, SP" />
                <Field label="Telefone" value="(11) 3000-0000" />
                <Field label="E-mail de contato" value="contato@clinica-psi.com.br" />
                <Field label="Site" value="www.clinica-psi.com.br" />
              </div>
              <button className="rounded-btn bg-brand-accent px-5 py-2.5 text-sm font-medium text-white shadow-card hover:bg-brand-mid">Salvar alterações</button>
            </div>
          )}

          {active === 'perfil' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Perfil profissional</h3>
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-lg font-semibold text-white">ML</span>
                <button className="rounded-btn border border-brand-mid/15 px-4 py-2 text-sm font-medium text-brand-mid hover:text-brand-accent">Alterar foto</button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nome" value="Dra. Mariana Lopes" />
                <Field label="CRP" value="06/123456" />
                <Field label="E-mail" value="mariana@psi.com.br" />
                <Field label="Telefone" value="(11) 98765-4321" />
                <Field label="Especialidade" value="Psicologia Clínica" />
                <Field label="Abordagem" value="TCC" />
              </div>
              <button className="rounded-btn bg-brand-accent px-5 py-2.5 text-sm font-medium text-white shadow-card hover:bg-brand-mid">Salvar alterações</button>
            </div>
          )}

          {active === 'horarios' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Horários de atendimento</h3>
              <div className="space-y-3">
                {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'].map((day) => (
                  <div key={day} className="flex items-center justify-between rounded-xl border border-brand-mid/8 bg-canvas/60 p-4">
                    <span className="text-sm font-medium text-brand-dark">{day}</span>
                    <div className="flex items-center gap-2">
                      <input defaultValue="08:00" className="h-9 w-20 rounded-lg border border-brand-mid/10 bg-white px-2 text-sm text-brand-dark outline-none focus:border-brand-accent" />
                      <span className="text-xs text-brand-mid/40">até</span>
                      <input defaultValue="18:00" className="h-9 w-20 rounded-lg border border-brand-mid/10 bg-white px-2 text-sm text-brand-dark outline-none focus:border-brand-accent" />
                      <Toggle defaultOn={day !== 'Domingo'} />
                    </div>
                  </div>
                ))}
              </div>
              <button className="rounded-btn bg-brand-accent px-5 py-2.5 text-sm font-medium text-white shadow-card hover:bg-brand-mid">Salvar horários</button>
            </div>
          )}

          {active === 'especialidades' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Especialidades</h3>
              <div className="flex flex-wrap gap-2">
                {['Ansiedade', 'Depressão', 'TCC', 'Casal', 'Família', 'Adolescentes', 'Trauma', 'Pânico', 'TOC'].map((tag) => (
                  <span key={tag} className="rounded-full bg-brand-light/70 px-3 py-1.5 text-xs font-medium text-brand-accent">
                    {tag}
                  </span>
                ))}
                <button className="rounded-full border border-dashed border-brand-mid/30 px-3 py-1.5 text-xs text-brand-mid/60 hover:text-brand-accent">+ Adicionar</button>
              </div>
            </div>
          )}

          {active === 'personalizacao' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Personalização do sistema</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nome de exibição" value="Psi" />
                <Field label="Cor primária" value="#1D6FA4" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Logo</label>
                <button className="rounded-btn border border-dashed border-brand-mid/30 px-5 py-3 text-sm text-brand-mid/60 hover:text-brand-accent">Upload de logo</button>
              </div>
            </div>
          )}

          {active === 'tema' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Tema e idioma</h3>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Tema</label>
                <div className="flex gap-3">
                  {['Claro', 'Escuro', 'Sistema'].map((t) => (
                    <button key={t} className={cn('rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors', t === 'Claro' ? 'border-brand-accent bg-brand-accent/10 text-brand-accent' : 'border-brand-mid/15 text-brand-mid/70 hover:text-brand-dark')}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Idioma</label>
                <select className="h-11 w-full max-w-xs rounded-xl border border-brand-mid/10 bg-canvas px-4 text-sm text-brand-dark outline-none focus:border-brand-accent">
                  <option>Português (Brasil)</option>
                  <option>English</option>
                  <option>Español</option>
                </select>
              </div>
            </div>
          )}

          {active === 'preferencias' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Preferências</h3>
              {[
                'Exibir nome do paciente na agenda',
                'Confirmar antes de cancelar consultas',
                'Sugerir horários automaticamente',
                'Mostrar dicas no painel',
              ].map((label, i) => (
                <Toggle key={label} label={label} defaultOn={i !== 3} />
              ))}
            </div>
          )}

          {active === 'notificacoes' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Preferências de notificação</h3>
              {[
                'Lembretes de consulta por e-mail',
                'Lembretes por WhatsApp',
                'Confirmação automática de agendamento',
                'Avisos de pagamento recebido',
                'Resumo semanal da clínica',
              ].map((label, i) => (
                <Toggle key={label} label={label} defaultOn={i !== 4} />
              ))}
            </div>
          )}

          {active === 'seguranca' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Segurança e 2FA</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Senha" value="••••••••" />
                <Field label="Autenticação 2FA" value="Ativada" />
              </div>
              <div className="rounded-xl border border-sage-mid/20 bg-sage-light/30 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-sage-dark">
                  <Check className="h-4 w-4" /> 2FA ativada
                </div>
                <p className="mt-1 text-xs text-brand-mid/60">Sua conta está protegida com autenticação em dois fatores.</p>
              </div>
            </div>
          )}

          {active === 'lgpd' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">LGPD e privacidade</h3>
              <div className="rounded-xl border border-sage-mid/20 bg-sage-light/30 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-sage-dark">
                  <Check className="h-4 w-4" /> LGPD compliant
                </div>
                <p className="mt-1 text-xs text-brand-mid/60">Seus dados e os de seus pacientes estão protegidos com criptografia AES-256 e backups automáticos.</p>
              </div>
              <div className="space-y-3">
                <Link label="Política de Privacidade" />
                <Link label="Termos de Uso" />
                <Link label="Direitos do titular de dados (LGPD)" />
                <Link label="Solicitar exportação de dados" />
                <Link label="Solicitar exclusão de conta" />
              </div>
            </div>
          )}

          {active === 'plano' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Plano e cobrança</h3>
              <div className="rounded-xl border border-brand-accent/30 bg-brand-light/30 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-semibold text-brand-dark">Profissional</p>
                    <p className="text-sm text-brand-mid/60">R$ 149/mês · renovação em 15/08/2026</p>
                  </div>
                  <span className="rounded-full bg-brand-accent px-3 py-1 text-xs font-semibold text-white">Ativo</span>
                </div>
              </div>
              <button className="rounded-btn border border-brand-mid/15 px-5 py-2.5 text-sm font-medium text-brand-mid hover:text-brand-accent">Trocar de plano</button>
            </div>
          )}

          {active === 'whatsapp' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Integração WhatsApp</h3>
              <Field label="Número conectado" value="+55 11 98765-4321" />
              <Toggle label="Enviar lembretes automáticos" defaultOn />
              <Toggle label="Confirmação por 1 clique" defaultOn />
            </div>
          )}

          {active === 'ia' && (
            <div className="space-y-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-brand-dark">
                <Sparkles className="h-5 w-5 text-brand-accent" /> IA para registros clínicos
              </h3>
              <p className="text-sm text-brand-mid/70">A IA é uma ferramenta de apoio administrativo. A decisão clínica é sempre sua.</p>
              <Toggle label="Sugerir rascunhos de evolução a partir de áudio" defaultOn />
              <Toggle label="Resumir automaticamente a sessão" defaultOn />
              <Toggle label="Detectar tópicos recorrentes" defaultOn={false} />
            </div>
          )}

          {active === 'ajuda' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Central de ajuda</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {['Primeiros passos', 'Agenda e agendamento', 'Prontuário e documentos', 'Financeiro', 'Pacientes', 'Integrações'].map((topic) => (
                  <button key={topic} className="rounded-xl border border-brand-mid/8 bg-canvas/60 p-4 text-left text-sm font-medium text-brand-dark transition-colors hover:border-brand-accent/30 hover:bg-white">
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}

          {active === 'faq' && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Perguntas frequentes</h3>
              {[
                { q: 'Como configuro meus horários?', a: 'Vá em Configurações → Horários de atendimento.' },
                { q: 'Como conectar o WhatsApp?', a: 'Vá em Configurações → WhatsApp e siga o passo a passo.' },
                { q: 'Como exportar relatórios?', a: 'Vá em Relatórios e clique em Exportar PDF ou Excel.' },
              ].map((faq) => (
                <div key={faq.q} className="rounded-xl border border-brand-mid/8 bg-canvas/60 p-4">
                  <p className="text-sm font-medium text-brand-dark">{faq.q}</p>
                  <p className="mt-1 text-xs text-brand-mid/60">{faq.a}</p>
                </div>
              ))}
            </div>
          )}

          {active === 'tutoriais' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Tutoriais em vídeo</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {['Configurando sua clínica', 'Primeiro agendamento', 'Usando a IA', 'Cobranças automáticas', 'Videoconferência', 'Relatórios'].map((title) => (
                  <button key={title} className="group rounded-card border border-brand-mid/10 bg-canvas/60 p-4 text-left transition-all hover:border-brand-accent/30 hover:bg-white">
                    <div className="flex h-24 items-center justify-center rounded-xl bg-brand-dark/10">
                      <PlayCircle className="h-10 w-10 text-brand-accent transition-transform group-hover:scale-110" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-brand-dark">{title}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {active === 'suporte' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Suporte</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <button className="rounded-card border border-brand-mid/10 bg-white p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-accent/30 hover:shadow-glow">
                  <LifeBuoy className="h-6 w-6 text-brand-accent" />
                  <p className="mt-3 font-display text-sm font-semibold text-brand-dark">Chat ao vivo</p>
                  <p className="text-xs text-brand-mid/50">Seg-Sex · 9h às 18h</p>
                </button>
                <button className="rounded-card border border-brand-mid/10 bg-white p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-accent/30 hover:shadow-glow">
                  <MessageCircle className="h-6 w-6 text-brand-accent" />
                  <p className="mt-3 font-display text-sm font-semibold text-brand-dark">E-mail</p>
                  <p className="text-xs text-brand-mid/50">suporte@psi.com.br</p>
                </button>
              </div>
            </div>
          )}

          {active === 'chamados' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Abertura de chamados</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Assunto" value="" />
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Prioridade</label>
                  <select className="h-11 w-full rounded-xl border border-brand-mid/10 bg-canvas px-4 text-sm text-brand-dark outline-none focus:border-brand-accent">
                    <option>Baixa</option>
                    <option>Média</option>
                    <option>Alta</option>
                    <option>Urgente</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Descrição</label>
                <textarea className="h-28 w-full rounded-xl border border-brand-mid/10 bg-canvas p-4 text-sm text-brand-dark outline-none focus:border-brand-accent" placeholder="Descreva o problema..." />
              </div>
              <button className="rounded-btn bg-brand-accent px-5 py-2.5 text-sm font-medium text-white shadow-card hover:bg-brand-mid">Abrir chamado</button>
            </div>
          )}

          {active === 'feedback' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Feedback e sugestões</h3>
              <p className="text-sm text-brand-mid/70">Sua opinião ajuda a melhorar o Psi. Compartilhe ideias e reporte problemas.</p>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Sua sugestão</label>
                <textarea className="h-28 w-full rounded-xl border border-brand-mid/10 bg-canvas p-4 text-sm text-brand-dark outline-none focus:border-brand-accent" placeholder="O que podemos melhorar?" />
              </div>
              <button className="rounded-btn bg-brand-accent px-5 py-2.5 text-sm font-medium text-white shadow-card hover:bg-brand-mid">Enviar feedback</button>
            </div>
          )}

          {active === 'status' && (
            <div className="space-y-6">
              <h3 className="font-display text-lg font-semibold text-brand-dark">Status do sistema</h3>
              <div className="rounded-xl border border-sage-mid/20 bg-sage-light/30 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-sage-dark">
                  <span className="flex h-3 w-3 rounded-full bg-sage-mid">
                    <span className="h-3 w-3 animate-ping rounded-full bg-sage-mid opacity-60" />
                  </span>
                  Todos os sistemas operacionais
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { service: 'API', status: 'Operacional', uptime: '99,98%' },
                  { service: 'Videoconferência', status: 'Operacional', uptime: '99,95%' },
                  { service: 'WhatsApp', status: 'Operacional', uptime: '99,92%' },
                  { service: 'Pagamentos', status: 'Operacional', uptime: '99,99%' },
                ].map((s) => (
                  <div key={s.service} className="flex items-center justify-between rounded-xl border border-brand-mid/8 bg-canvas/60 p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-2.5 w-2.5 rounded-full bg-sage-mid" />
                      <span className="text-sm font-medium text-brand-dark">{s.service}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-brand-mid/50">{s.uptime} uptime</span>
                      <span className="rounded-full bg-sage-light px-2.5 py-0.5 text-[10px] font-medium text-sage-dark">{s.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">{label}</label>
      <input
        defaultValue={value}
        className="h-11 w-full rounded-xl border border-brand-mid/10 bg-canvas px-4 text-sm text-brand-dark outline-none transition-colors focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
      />
    </div>
  );
}

function Link({ label }: { label: string }) {
  return (
    <button className="flex w-full items-center justify-between rounded-xl border border-brand-mid/8 bg-canvas/60 p-4 text-left transition-colors hover:border-brand-accent/30 hover:bg-white">
      <span className="text-sm font-medium text-brand-dark">{label}</span>
      <span className="text-xs text-brand-accent">Abrir →</span>
    </button>
  );
}

function Toggle({ label, defaultOn }: { label?: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <div className="flex items-center justify-between rounded-xl border border-brand-mid/8 bg-canvas/40 p-4">
      {label && <span className="text-sm font-medium text-brand-dark">{label}</span>}
      <button
        onClick={() => setOn((v) => !v)}
        className={cn('relative h-6 w-11 rounded-full transition-colors', on ? 'bg-brand-accent' : 'bg-brand-mid/20')}
      >
        <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-card transition-all', on ? 'left-[22px]' : 'left-0.5')} />
      </button>
    </div>
  );
}
