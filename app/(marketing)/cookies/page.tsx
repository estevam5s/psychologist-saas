'use client';

import { useState } from 'react';
import { Cookie, Check } from 'lucide-react';
import { MarketingPage, ProseSection } from '@/components/sections/marketing-page';

const types = [
  { name: 'Essenciais', desc: 'Necessários para o funcionamento da plataforma. Não podem ser desativados.', required: true },
  { name: 'Desempenho', desc: 'Ajudam a entender como a plataforma é usada para melhorias.', required: false },
  { name: 'Marketing', desc: 'Permitem mensurar campanhas e personalizar conteúdo.', required: false },
];

export default function CookiesPage() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    Essenciais: true,
    Desempenho: true,
    Marketing: false,
  });

  return (
    <MarketingPage
      eyebrow="Legal"
      title="Política de cookies"
      description="Última atualização: 1º de julho de 2026"
    >
      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card md:p-12">
        <ProseSection>
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light/60 text-brand-accent">
              <Cookie className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <h2 className="font-display text-xl font-semibold text-brand-dark">O que são cookies</h2>
          </div>
          <p className="text-sm leading-relaxed text-brand-mid/80">
            Cookies são pequenos arquivos de texto armazenados no seu navegador. Eles ajudam a
            manter sua sessão, lembrar preferências e entender como a plataforma é usada.
            Você pode controlar quais cookies aceita abaixo.
          </p>
        </ProseSection>

        <div className="mt-8 space-y-3">
          {types.map((t) => (
            <div
              key={t.name}
              className="flex items-center justify-between rounded-xl border border-brand-mid/10 bg-canvas/60 p-5"
            >
              <div>
                <p className="text-sm font-semibold text-brand-dark">{t.name}</p>
                <p className="mt-1 text-xs text-brand-mid/60">{t.desc}</p>
              </div>
              {t.required ? (
                <span className="flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1 text-xs font-medium text-sage-dark">
                  <Check className="h-3 w-3" /> Obrigatório
                </span>
              ) : (
                <button
                  onClick={() => setPrefs((p) => ({ ...p, [t.name]: !p[t.name] }))}
                  className={`relative h-7 w-12 rounded-full transition-colors ${
                    prefs[t.name] ? 'bg-brand-accent' : 'bg-brand-mid/20'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-card transition-all ${
                      prefs[t.name] ? 'left-[22px]' : 'left-0.5'
                    }`}
                  />
                </button>
              )}
            </div>
          ))}
        </div>

        <button className="mt-6 rounded-btn bg-brand-accent px-6 py-2.5 text-sm font-medium text-white shadow-card hover:bg-brand-mid">
          Salvar preferências
        </button>
      </div>
    </MarketingPage>
  );
}
