'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from '@/lib/anime-compat';
import {
  CalendarClock,
  Users,
  Video,
  CreditCard,
  BarChart3,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { Section } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';

export function DashboardShowcase() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const bars = el.querySelectorAll<HTMLElement>('[data-bar]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bars.forEach((bar, i) => {
              animate(bar, {
                height: bar.dataset.height ?? '0%',
                duration: 900,
                delay: i * 80,
                ease: 'cubicBezier(0.22, 1, 0.36, 1)',
              });
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    bars.forEach((b) => {
      b.style.height = '0%';
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="showcase" className="relative overflow-hidden bg-ceramic/40">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/10 blur-[120px]" />
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-light/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            Dashboard
          </span>
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-brand-dark md:text-4xl lg:text-5xl">
            Um painel para
            <br className="hidden md:block" /> <span className="gradient-text">comandar a clínica</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-brand-mid/70 md:text-lg">
            Veja faturamento, ocupação, próximos atendimentos e cobranças pendentes em tempo real. Tudo conectado à agenda e ao prontuário.
          </p>

          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {[
              { icon: CalendarClock, label: 'Agenda do dia' },
              { icon: Users, label: 'Pacientes ativos' },
              { icon: Video, label: 'Sessões online' },
              { icon: CreditCard, label: 'Cobranças automáticas' },
              { icon: BarChart3, label: 'Indicadores em tempo real' },
              { icon: Sparkles, label: 'IA para evolução' },
            ].map((item) => (
              <li key={item.label} className="flex items-center gap-2.5 text-sm font-medium text-brand-dark">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-light/70 text-brand-accent">
                  <item.icon className="h-4 w-4" strokeWidth={1.8} />
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[32px] bg-gradient-to-br from-brand-accent/20 via-sage-mid/10 to-transparent blur-2xl" />

          <div className="overflow-hidden rounded-card border border-white/60 bg-white/80 shadow-glow-lg backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-brand-mid/10 bg-white/60 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-mid to-brand-accent text-white">
                  <BrainCircuit className="h-4 w-4" />
                </span>
                <span className="font-display text-sm font-semibold text-brand-dark">Visão geral</span>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-sage-light/60 px-2.5 py-1 text-[10px] font-medium text-sage-dark">
                <ShieldCheck className="h-3 w-3" /> LGPD ativa
              </span>
            </div>

            <div className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-brand-mid/50">Faturamento mensal</p>
                  <p className="font-display text-2xl font-semibold text-brand-dark">R$ 38.920</p>
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-sage-dark">
                  <ArrowUpRight className="h-4 w-4" /> 22% vs. mês anterior
                </span>
              </div>

              <div ref={chartRef} className="flex h-32 items-end gap-2">
                {[40, 55, 48, 70, 62, 85, 78, 95].map((h, i) => (
                  <div
                    key={i}
                    data-bar
                    data-height={`${h}%`}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-brand-accent/40 to-brand-accent"
                  />
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { label: 'Hoje', value: '8', sub: 'atendimentos' },
                  { label: 'Semana', value: '34', sub: 'atendimentos' },
                  { label: 'Pendências', value: '3', sub: 'cobranças' },
                ].map((c) => (
                  <div key={c.label} className="rounded-xl border border-brand-mid/10 bg-white/70 p-3">
                    <p className="text-[10px] uppercase tracking-wider text-brand-mid/50">{c.label}</p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-brand-dark">{c.value}</p>
                    <p className="text-[10px] text-brand-mid/50">{c.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/70 bg-white/90 p-3 shadow-card backdrop-blur-md sm:block"
            style={{ animation: 'float 5s ease-in-out infinite' }}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light text-brand-accent">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] text-brand-mid/50">IA · Rascunho</p>
                <p className="text-xs font-semibold text-brand-dark">Evolução gerada</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
