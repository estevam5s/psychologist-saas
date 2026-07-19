'use client';

import { useState } from 'react';
import { Mail, Check, Sparkles } from 'lucide-react';
import { MarketingPage } from '@/components/sections/marketing-page';

const benefits = [
  'Conteúdo prático sobre gestão de clínicas de psicologia',
  'Estudos de caso de profissionais que cresceram com o Psi',
  'Novidades e atualizações do produto em primeira mão',
  'Convites para webinars e eventos exclusivos',
];

export default function NewsletterPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <MarketingPage
      eyebrow="Comunidade"
      title="Newsletter Psi"
      description="Receba conteúdo prático e curado sobre gestão, tecnologia e carreira para psicólogos. Sem spam, prometemos."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-card border border-brand-mid/10 bg-white p-10 shadow-card">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light/60 text-brand-accent">
            <Mail className="h-7 w-7" strokeWidth={1.8} />
          </span>
          <h3 className="mt-6 font-display text-2xl font-semibold text-brand-dark">
            O que você recebe
          </h3>
          <ul className="mt-6 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-brand-mid/80">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-sage-light text-sage-dark">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-brand-mid/50">
            A cada 2 semanas. Cancele quando quiser. Respeitamos sua caixa de entrada.
          </p>
        </div>

        <div className="flex flex-col justify-center rounded-card bg-gradient-to-br from-brand-dark to-brand-mid p-10 text-white">
          {sent ? (
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
                <Check className="h-7 w-7" />
              </span>
              <h3 className="font-display text-2xl font-semibold">Inscrição confirmada!</h3>
              <p className="text-sm text-white/80">Obrigado! Em breve você receberá nosso próximo conteúdo.</p>
            </div>
          ) : (
            <>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <Sparkles className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold">Inscreva-se agora</h3>
              <p className="mt-2 text-sm text-white/80">
                Junte-se a mais de 12.000 profissionais que já recebem nossa newsletter.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-6 flex flex-col gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="h-12 w-full rounded-btn border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-white/50 outline-none focus:border-white/40"
                />
                <button
                  type="submit"
                  className="h-12 rounded-btn bg-white px-6 text-sm font-semibold text-brand-dark transition-all hover:-translate-y-0.5"
                >
                  Quero receber
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </MarketingPage>
  );
}
