'use client';

import { Calendar, ArrowRight, Clock } from 'lucide-react';
import { MarketingPage } from '@/components/sections/marketing-page';
import { CTAButton } from '@/components/ui/cta-button';

const posts = [
  {
    category: 'Gestão',
    title: 'Como reduzir faltas em 40% com lembretes automáticos',
    excerpt: 'Um guia prático com os gatilhos certos para diminuir o no-show e melhorar a adesão dos pacientes.',
    date: '12 jul 2026',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80&w=800',
  },
  {
    category: 'LGPD',
    title: 'LGPD para psicólogos: o que muda no seu consultório',
    excerpt: 'Entenda os pontos essenciais da Lei Geral de Proteção de Dados para a rotina clínica.',
    date: '8 jul 2026',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
  },
  {
    category: 'Tecnologia',
    title: 'IA de apoio administrativo: como usar com segurança',
    excerpt: 'Como a IA pode ajudar a redigir evoluções sem comprometer o sigilo e o julgamento clínico.',
    date: '2 jul 2026',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1488229297570-59d9d04d44b0?auto=format&fit=crop&q=80&w=800',
  },
  {
    category: 'Financeiro',
    title: 'Fluxo de caixa: como organizar o financeiro da clínica',
    excerpt: 'Dicas práticas para separar receitas, despesas e impostos sem perder o controle.',
    date: '28 jun 2026',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1554224155-67234b93e1a2?auto=format&fit=crop&q=80&w=800',
  },
  {
    category: 'Prontuário',
    title: 'Prontuário digital: estrutura essencial em 5 campos',
    excerpt: 'Os campos que não podem faltar no seu registro clínico para atender ao CFEP.',
    date: '20 jun 2026',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800',
  },
  {
    category: 'Carreira',
    title: 'De consultório a clínica: escalar sem perder qualidade',
    excerpt: 'Como estruturar equipe, processos e ferramentas para crescer com segurança.',
    date: '15 jun 2026',
    readTime: '9 min',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963cef?auto=format&fit=crop&q=80&w=800',
  },
];

export default function BlogPage() {
  return (
    <MarketingPage
      eyebrow="Blog"
      title="Conteúdo para a sua clínica crescer"
      description="Guias, estudos e dicas práticas sobre gestão, LGPD, tecnologia e carreira para psicólogos."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.title}
            className="group flex flex-col overflow-hidden rounded-card border border-brand-mid/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-accent/30 hover:shadow-glow"
          >
            <div className="relative h-44 overflow-hidden">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${post.image}')` }}
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-accent backdrop-blur-sm">
                {post.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="mb-3 flex items-center gap-3 text-[11px] text-brand-mid/50">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {post.readTime}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold leading-snug text-brand-dark transition-colors group-hover:text-brand-accent">
                {post.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-mid/70">{post.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-accent">
                Ler artigo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 rounded-card border border-brand-mid/10 bg-white p-10 text-center shadow-card">
        <h3 className="font-display text-2xl font-semibold text-brand-dark">Receba novos artigos</h3>
        <p className="max-w-md text-sm text-brand-mid/70">Assine nossa newsletter e receba conteúdo prático toda semana.</p>
        <CTAButton href="/newsletter" variant="secondary" size="md">
          Assinar newsletter
        </CTAButton>
      </div>
    </MarketingPage>
  );
}
