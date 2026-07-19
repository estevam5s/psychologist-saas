'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard } from '@/components/sections/marketing-page';

const channels = [
  { icon: Mail, title: 'E-mail', value: 'contato@psi.com.br', desc: 'Respondemos em até 4 horas úteis.' },
  { icon: Phone, title: 'Telefone', value: '+55 11 3000-0000', desc: 'Seg-Sex, 9h às 18h (BRT).' },
  { icon: MapPin, title: 'Endereço', value: 'Av. Paulista, 1000 · São Paulo, SP', desc: 'Sem atendimento presencial.' },
  { icon: MessageSquare, title: 'WhatsApp', value: '+55 11 98765-4321', desc: 'Suporte comercial e técnico.' },
];

export default function ContatoPage() {
  const [sent, setSent] = useState(false);

  return (
    <MarketingPage
      eyebrow="Contato"
      title="Fale com a gente"
      description="Estamos aqui para ajudar. Escolha o canal que preferir ou preencha o formulário abaixo."
    >
      <CardGrid>
        {channels.map((c) => (
          <InfoCard key={c.title} icon={c.icon} title={c.title}>
            <p className="font-medium text-brand-dark">{c.value}</p>
            <p className="mt-1">{c.desc}</p>
          </InfoCard>
        ))}
      </CardGrid>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card md:p-12">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Envie uma mensagem</h2>
        <p className="mt-2 text-sm text-brand-mid/70">Preenchimento rápido. Retornamos em até 4 horas úteis.</p>

        {sent ? (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-card bg-sage-light/40 p-10 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-light text-sage-dark">
              <Send className="h-6 w-6" />
            </span>
            <h3 className="font-display text-lg font-semibold text-brand-dark">Mensagem enviada!</h3>
            <p className="text-sm text-brand-mid/70">Obrigado pelo contato. Retornaremos em breve.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Nome</label>
              <input
                required
                className="h-11 w-full rounded-xl border border-brand-mid/10 bg-canvas px-4 text-sm text-brand-dark outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">E-mail</label>
              <input
                required
                type="email"
                className="h-11 w-full rounded-xl border border-brand-mid/10 bg-canvas px-4 text-sm text-brand-dark outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
                placeholder="voce@email.com"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Assunto</label>
              <input
                required
                className="h-11 w-full rounded-xl border border-brand-mid/10 bg-canvas px-4 text-sm text-brand-dark outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
                placeholder="Sobre o que quer falar?"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-mid/50">Mensagem</label>
              <textarea
                required
                className="h-32 w-full rounded-xl border border-brand-mid/10 bg-canvas p-4 text-sm text-brand-dark outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
                placeholder="Conte-nos como podemos ajudar..."
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="inline-flex h-12 items-center gap-2 rounded-btn bg-brand-accent px-7 text-sm font-medium text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-brand-mid hover:shadow-glow"
              >
                <Send className="h-4 w-4" /> Enviar mensagem
              </button>
            </div>
          </form>
        )}
      </div>
    </MarketingPage>
  );
}
