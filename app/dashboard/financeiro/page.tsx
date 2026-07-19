'use client';

import {
  DollarSign,
  TrendingUp,
  Wallet,
  AlertCircle,
  Plus,
  Download,
  CreditCard,
  Repeat,
  Link2,
  RefreshCw,
  Receipt,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react';
import { StatCard, BarChart, PageHeader } from '@/components/dashboard/ui';
import { FeatureGrid } from '@/components/dashboard/feature-grid';
import { CTAButton } from '@/components/ui/cta-button';
import { transactions, revenueChart } from '@/lib/dashboard/data';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  'Pago': 'bg-sage-light text-sage-dark',
  'Pendente': 'bg-amber-100 text-amber-700',
  'Atrasado': 'bg-red-100 text-red-600',
};

const financeFeatures = [
  { icon: Wallet, title: 'Fluxo de Caixa', description: 'Entradas e saídas consolidadas em tempo real.', status: 'active' as const },
  { icon: ArrowUpRight, title: 'Receitas', description: 'Receitas por paciente, sessão e modalidade.', status: 'active' as const },
  { icon: ArrowDownLeft, title: 'Despesas', description: 'Controle de despesas fixas e variáveis da clínica.', status: 'active' as const },
  { icon: Receipt, title: 'Cobranças Automáticas', description: 'Faturas geradas automaticamente a cada sessão.', status: 'active' as const },
  { icon: Repeat, title: 'Assinaturas', description: 'Planos recorrentes com cobrança automática mensal.', status: 'active' as const },
  { icon: CreditCard, title: 'Pagamentos', description: 'Conciliação automática de pagamentos com a agenda.', status: 'active' as const },
  { icon: AlertCircle, title: 'Inadimplência', description: 'Controle de pagamentos atrasados e renegociação.', status: 'active' as const },
  { icon: Link2, title: 'Links de Pagamento', description: 'Gere links PIX e cartão para enviar ao paciente.', status: 'active' as const },
  { icon: RefreshCw, title: 'Reembolsos', description: 'Estornos e reembolsos com histórico completo.', status: 'active' as const },
];

const paymentMethods = [
  { label: 'PIX', value: 62, color: 'bg-brand-accent' },
  { label: 'Cartão de Crédito', value: 24, color: 'bg-sage-mid' },
  { label: 'Boleto', value: 8, color: 'bg-amber-400' },
  { label: 'Parcelamentos', value: 6, color: 'bg-violet-500' },
];

export default function FinanceiroPage() {
  const total = transactions.reduce((acc, t) => acc + t.amount, 0);
  const paid = transactions.filter((t) => t.status === 'Pago').reduce((acc, t) => acc + t.amount, 0);
  const pending = transactions.filter((t) => t.status === 'Pendente').reduce((acc, t) => acc + t.amount, 0);
  const overdue = transactions.filter((t) => t.status === 'Atrasado').reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Financeiro"
        description="Fluxo de caixa, cobranças automáticas, pagamentos e relatórios financeiros da sua clínica."
        action={
          <>
            <CTAButton href="#" variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
              Exportar
            </CTAButton>
            <CTAButton href="#" variant="primary" size="sm" icon={<Plus className="h-4 w-4" />}>
              Nova cobrança
            </CTAButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Recebido" value={`R$ ${paid}`} trend="+22%" icon={DollarSign} accent="green" />
        <StatCard label="A receber" value={`R$ ${pending}`} trend="2 pendentes" icon={Wallet} accent="blue" />
        <StatCard label="Em atraso" value={`R$ ${overdue}`} trend="1 cobrança" trendUp={false} icon={AlertCircle} accent="amber" />
        <StatCard label="Total do mês" value={`R$ ${total}`} trend="+18%" icon={TrendingUp} accent="violet" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-brand-dark">Faturamento mensal</h3>
            <span className="text-xs text-brand-mid/50">Últimos 8 meses</span>
          </div>
          <BarChart data={revenueChart} height={200} color="from-sage-mid/40 to-sage-mid" />
        </div>

        <div className="rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold text-brand-dark">Métodos de pagamento</h3>
          <div className="space-y-3">
            {paymentMethods.map((m) => (
              <div key={m.label}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-brand-mid/70">{m.label}</span>
                  <span className="font-medium text-brand-dark">{m.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-ceramic">
                  <div className={cn('h-full rounded-full', m.color)} style={{ width: `${m.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 border-t border-brand-mid/10 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-brand-mid/60">Pagamentos pendentes</span>
              <span className="font-medium text-amber-600">2</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-brand-mid/60">Histórico de pagamentos</span>
              <span className="font-medium text-brand-dark">184</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-card border border-brand-mid/10 bg-white p-6 shadow-card">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Transações</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-mid/10 text-left text-xs uppercase tracking-wider text-brand-mid/40">
                <th className="pb-3 font-medium">Descrição</th>
                <th className="pb-3 font-medium">Paciente</th>
                <th className="pb-3 font-medium">Data</th>
                <th className="pb-3 font-medium">Método</th>
                <th className="pb-3 text-right font-medium">Valor</th>
                <th className="pb-3 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-b border-brand-mid/5 transition-colors hover:bg-canvas/50">
                  <td className="py-3 font-medium text-brand-dark">{t.description}</td>
                  <td className="py-3 text-brand-mid/70">{t.patient}</td>
                  <td className="py-3 text-brand-mid/60">{t.date}</td>
                  <td className="py-3 text-brand-mid/60">{t.method}</td>
                  <td className="py-3 text-right font-medium text-brand-dark">R$ {t.amount}</td>
                  <td className="py-3 text-right">
                    <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-medium', statusColors[t.status])}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="mb-5 font-display text-lg font-semibold text-brand-dark">Recursos financeiros</h3>
        <FeatureGrid features={financeFeatures} columns={4} />
      </div>
    </div>
  );
}
