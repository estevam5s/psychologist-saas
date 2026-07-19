'use client';

import { MessageCircle, QrCode, Shield, Clock, Check } from 'lucide-react';
import { MarketingPage, CardGrid, InfoCard } from '@/components/sections/marketing-page';
import { CTAButton } from '@/components/ui/cta-button';

const benefits = [
  { icon: Clock, title: 'Resposta rápida', desc: 'Nossa equipe responde em poucos minutos durante o horário comercial.' },
  { icon: Shield, title: 'Seguro e sigiloso', desc: 'Conversas criptografadas. Não compartilhamos dados com terceiros.' },
  { icon: MessageCircle, title: 'No seu canal', desc: 'Use o WhatsApp que você já tem, sem baixar nada novo.' },
  { icon: Check, title: 'Resolução completa', desc: 'Do suporte técnico a dúvidas de cobrança, tudo em um só chat.' },
];

const steps = [
  'Salve nosso número: +55 11 98765-4321',
  'Envie a mensagem "Olá" para iniciar o atendimento',
  'Escolha o tipo de suporte desejado no menu',
  'Converse com nossa equipe em tempo real',
];

export default function WhatsappPage() {
  return (
    <MarketingPage
      eyebrow="Suporte"
      title="Suporte via WhatsApp"
      description="Fale com a nossa equipe de suporte diretamente pelo WhatsApp, o canal mais rápido para resolver qualquer dúvida."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {/* QR card */}
        <div className="flex flex-col items-center justify-center gap-6 rounded-card border border-brand-mid/10 bg-white p-10 text-center shadow-card">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sage-light text-sage-dark">
            <QrCode className="h-8 w-8" strokeWidth={1.8} />
          </span>
          <div>
            <h3 className="font-display text-xl font-semibold text-brand-dark">Escaneie o QR Code</h3>
            <p className="mt-2 text-sm text-brand-mid/70">
              Aponte a câmera do seu celular para iniciar a conversa.
            </p>
          </div>
          <div className="flex h-48 w-48 items-center justify-center rounded-xl border-2 border-dashed border-brand-mid/20 bg-canvas/40">
            <QrCode className="h-32 w-32 text-brand-mid/30" strokeWidth={1} />
          </div>
          <CTAButton href="#" variant="primary" size="md" icon={<MessageCircle className="h-4 w-4" />}>
            Abrir conversa
          </CTAButton>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-6">
          <CardGrid className="sm:grid-cols-1">
            {benefits.map((b) => (
              <InfoCard key={b.title} icon={b.icon} title={b.title}>
                {b.desc}
              </InfoCard>
            ))}
          </CardGrid>

          <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card">
            <h3 className="font-display text-xl font-semibold text-brand-dark">Como começar</h3>
            <ol className="mt-4 space-y-3">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3 text-sm text-brand-mid/80">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-accent text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </MarketingPage>
  );
}
