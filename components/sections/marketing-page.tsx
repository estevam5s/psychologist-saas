'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { animate, stagger } from '@/lib/anime-compat';
import { CTAButton } from '@/components/ui/cta-button';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface MarketingPageProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
}

export function MarketingPage({
  eyebrow,
  title,
  description,
  children,
  ctaLabel = 'Teste grátis',
  ctaHref = '/login',
}: MarketingPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reveals = Array.from(root.querySelectorAll<HTMLElement>('[data-page-reveal]'));
    reveals.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
    });
    animate(reveals, {
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 700,
      delay: stagger(80, { start: 100 }),
      ease: 'cubicBezier(0.22, 1, 0.36, 1)',
    });
  }, []);

  return (
    <div ref={rootRef} className="relative mx-auto max-w-6xl px-6 pb-20 pt-32 lg:px-8">
      {/* Breadcrumb */}
      <nav data-page-reveal className="mb-8 flex items-center gap-1.5 text-xs text-brand-mid/50">
        <Link href="/" className="transition-colors hover:text-brand-accent">Início</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="font-medium text-brand-accent">{eyebrow ?? title}</span>
      </nav>

      {/* Header */}
      <header data-page-reveal className="mb-12 max-w-3xl">
        {eyebrow && (
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-light/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-brand-dark md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 text-lg leading-relaxed text-brand-mid/70 md:text-xl">
            {description}
          </p>
        )}
      </header>

      {/* Body */}
      <div data-page-reveal className="space-y-12">
        {children}
      </div>

      {/* CTA */}
      <div data-page-reveal className="mt-20 flex flex-col items-center gap-4 rounded-card border border-brand-mid/10 bg-white p-10 text-center shadow-card">
        <h3 className="font-display text-2xl font-semibold text-brand-dark">
          Pronto para transformar sua clínica?
        </h3>
        <p className="max-w-xl text-sm text-brand-mid/70">
          Comece grátis por 14 dias. Sem cartão de crédito. Cancele quando quiser.
        </p>
        <CTAButton href={ctaHref} variant="primary" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
          {ctaLabel}
        </CTAButton>
      </div>
    </div>
  );
}

export function CardGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('grid gap-5 sm:grid-cols-2 lg:grid-cols-3', className)}>{children}</div>;
}

export function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="group flex flex-col gap-4 rounded-card border border-brand-mid/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-accent/30 hover:shadow-glow">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light/60 text-brand-accent transition-transform group-hover:scale-110">
        <Icon className="h-6 w-6" strokeWidth={1.8} />
      </span>
      <h3 className="font-display text-lg font-semibold text-brand-dark">{title}</h3>
      <div className="text-sm leading-relaxed text-brand-mid/70">{children}</div>
    </article>
  );
}

export function ProseSection({ children }: { children: ReactNode }) {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:font-semibold prose-headings:text-brand-dark prose-p:text-brand-mid/80 prose-a:text-brand-accent prose-strong:text-brand-dark prose-li:text-brand-mid/80">
      {children}
    </div>
  );
}
