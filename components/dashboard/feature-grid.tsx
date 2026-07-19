'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from '@/lib/anime-compat';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  status?: 'active' | 'inactive' | 'beta';
};

export function FeatureGrid({ features, columns = 3 }: { features: Feature[]; columns?: 2 | 3 | 4 }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-feature-card]');
    cards.forEach((c) => (c.style.opacity = '0'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(cards, {
              opacity: [0, 1],
              translateY: [20, 0],
              scale: [0.97, 1],
              duration: 600,
              delay: stagger(60),
              ease: 'cubicBezier(0.22, 1, 0.36, 1)',
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const colClass =
    columns === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' :
    columns === 2 ? 'sm:grid-cols-2' :
    'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div ref={ref} className={cn('grid gap-4', colClass)}>
      {features.map((f) => (
        <div
          key={f.title}
          data-feature-card
          className="group relative overflow-hidden rounded-card border border-brand-mid/10 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/30 hover:shadow-glow"
        >
          <div className="flex items-start justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light/60 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
              <f.icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            {f.status && (
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
                  f.status === 'active' && 'bg-sage-light text-sage-dark',
                  f.status === 'beta' && 'bg-amber-100 text-amber-700',
                  f.status === 'inactive' && 'bg-gray-100 text-gray-500'
                )}
              >
                {f.status === 'active' ? 'Ativo' : f.status === 'beta' ? 'Beta' : 'Inativo'}
              </span>
            )}
          </div>
          <h3 className="mt-4 font-display text-sm font-semibold text-brand-dark">{f.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-brand-mid/70">{f.description}</p>
        </div>
      ))}
    </div>
  );
}
