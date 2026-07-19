'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { animate, stagger } from '@/lib/anime-compat';
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  accent?: 'blue' | 'green' | 'amber' | 'violet';
}

const accents = {
  blue: 'from-brand-accent/15 to-brand-light/40 text-brand-accent',
  green: 'from-sage-mid/15 to-sage-light/40 text-sage-dark',
  amber: 'from-amber-400/15 to-amber-100/40 text-amber-600',
  violet: 'from-violet-500/15 to-violet-200/40 text-violet-600',
};

export function StatCard({
  label,
  value,
  trend,
  trendUp = true,
  icon: Icon,
  accent = 'blue',
}: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(el, {
              opacity: [0, 1],
              translateY: [16, 0],
              scale: [0.96, 1],
              duration: 600,
              ease: 'cubicBezier(0.22, 1, 0.36, 1)',
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    el.style.opacity = '0';
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-card border border-brand-mid/10 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br',
            accents[accent]
          )}
        >
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </span>
        {trend && (
          <span
            className={cn(
              'flex items-center gap-1 text-xs font-medium',
              trendUp ? 'text-sage-dark' : 'text-red-500'
            )}
          >
            {trendUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            {trend}
          </span>
        )}
      </div>
      <p className="mt-4 text-xs uppercase tracking-wider text-brand-mid/50">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold text-brand-dark">{value}</p>
    </div>
  );
}

interface BarChartProps {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
}

export function BarChart({ data, height = 160, color = 'from-brand-accent/40 to-brand-accent' }: BarChartProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const bars = el.querySelectorAll<HTMLElement>('[data-bar]');
    bars.forEach((b) => (b.style.height = '0%'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bars.forEach((bar, i) => {
              animate(bar, {
                height: `${bar.dataset.h}%`,
                duration: 900,
                delay: i * 70,
                ease: 'cubicBezier(0.22, 1, 0.36, 1)',
              });
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [data]);

  return (
    <div ref={ref} className="flex items-end gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              data-bar
              data-h={d.value}
              className={cn('w-full rounded-t-md bg-gradient-to-t', color)}
            />
          </div>
          <span className="text-[10px] font-medium text-brand-mid/50">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-brand-dark md:text-3xl">
          {title}
        </h1>
        {description && <p className="mt-1.5 text-sm text-brand-mid/70">{description}</p>}
      </div>
      {action && <div className="flex items-center gap-3">{action}</div>}
    </div>
  );
}
