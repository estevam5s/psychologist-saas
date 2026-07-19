'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, createTimeline, cubicBezier } from '@/lib/anime-compat';
import {
  CalendarClock,
  Users,
  Video,
  CreditCard,
  BarChart3,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { CTAButton } from '@/components/ui/cta-button';

const EASE = cubicBezier(0.22, 1, 0.36, 1);

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reveals = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-reveal]'));
    const floaters = root.querySelectorAll<HTMLElement>('[data-hero-float]');
    const badge = root.querySelector<HTMLElement>('[data-hero-badge]');
    const beams = root.querySelectorAll<HTMLElement>('[data-hero-beam]');
    const kpis = root.querySelectorAll<HTMLElement>('[data-hero-kpi]');
    const schedule = root.querySelectorAll<HTMLElement>('[data-hero-sched]');

    // Initial state — hidden
    reveals.forEach((el) => {
      const i = Number(el.dataset.heroReveal ?? '0');
      el.style.opacity = '0';
      el.style.transform = `translateY(${40 + i * 8}px)`;
    });
    kpis.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px) scale(0.92)';
    });
    schedule.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-16px)';
    });
    beams.forEach((el) => {
      el.style.opacity = '0';
    });

    // Beams fade in first
    beams.forEach((el, i) => {
      animate(el, {
        opacity: [0, 0.7],
        translateX: [-60, 0],
        duration: 1400,
        delay: 100 + i * 180,
        ease: EASE,
      });
    });

    const tl = createTimeline({
      defaults: { ease: EASE, duration: 900 },
    });

    reveals.forEach((el, idx) => {
      const i = Number(el.dataset.heroReveal ?? '0');
      tl.add(el, {
        opacity: [0, 1],
        translateY: [40 + i * 8, 0],
        duration: 900,
        delay: idx === 0 ? 200 : 80,
      }, idx === 0 ? 0 : '-=500');
    });

    // Dashboard frame scale-in
    const dashEl = root.querySelector('[data-hero-dash]');
    if (dashEl) {
      tl.add(dashEl, {
        opacity: [0, 1],
        translateY: [80, 0],
        scale: [0.94, 1],
        duration: 1100,
      }, '-=500');
    }

    // KPI cards staggered pop-in
    if (kpis.length) {
      tl.add(kpis, {
        opacity: [0, 1],
        translateY: [20, 0],
        scale: [0.92, 1],
        duration: 600,
        delay: stagger(90),
        ease: 'outQuad',
      }, '-=600');
    }

    // Schedule rows slide in
    if (schedule.length) {
      tl.add(schedule, {
        opacity: [0, 1],
        translateX: [-16, 0],
        duration: 500,
        delay: stagger(70),
        ease: 'outQuad',
      }, '-=400');
    }

    // Floating cards continuous
    floaters.forEach((el) => {
      const delay = Number(el.dataset.heroFloat ?? '0');
      animate(el, {
        translateY: [0, -16, 0],
        rotate: [0, 2, 0],
        duration: 5000 + delay * 800,
        ease: 'inOutSine',
        loop: true,
      });
    });

    // Badge spin
    if (badge) {
      const spinEl = badge.querySelector('[data-spin]');
      if (spinEl) {
        animate(spinEl, {
          rotate: '1turn',
          duration: 18000,
          ease: 'linear',
          loop: true,
        });
      }
    }

    // Scroll parallax + fade for background layers and dashboard
    const onScroll = () => {
      const y = window.scrollY;
      const layers = root.querySelectorAll<HTMLElement>('[data-hero-parallax]');
      layers.forEach((layer) => {
        const speed = Number(layer.dataset.heroParallax ?? '0');
        layer.style.transform = `translate3d(0, ${y * speed}px, 0)`;
      });
      // Fade + lift dashboard as user scrolls
      const dash = root.querySelector<HTMLElement>('[data-hero-dash]');
      if (dash) {
        const progress = Math.min(y / 600, 1);
        dash.style.transform = `translateY(${y * 0.08}px) scale(${1 - progress * 0.04})`;
        dash.style.opacity = `${1 - progress * 0.5}`;
      }
      // Headline subtle parallax
      const headline = root.querySelector<HTMLElement>('[data-hero-headline]');
      if (headline) {
        headline.style.transform = `translateY(${y * -0.12}px)`;
        headline.style.opacity = `${Math.max(1 - y / 400, 0)}`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-screen overflow-hidden bg-[#f7f9fc] pt-24 md:pt-28"
    >
      {/* Background image + gradients */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1551078283b-b5a0c5c4f9d3?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      {/* Soft gradient overlay */}
      <div
        data-hero-parallax="0.15"
        className="pointer-events-none absolute -top-20 left-0 z-0 h-[600px] w-full bg-gradient-to-b from-brand-light/80 via-brand-light/30 to-transparent"
      />
      {/* Decorative angled beams */}
      <svg
        data-hero-beam="0"
        data-hero-parallax="0.08"
        className="pointer-events-none absolute left-0 top-0 z-[1]"
        width="358"
        height="483"
        viewBox="0 0 358 483"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_f_0_1)">
          <rect
            x="-87"
            y="-33"
            width="72"
            height="541"
            rx="36"
            transform="rotate(-30.8 -87 -33)"
            fill="url(#paint0_linear_0_1)"
          />
        </g>
        <g filter="url(#filter1_f_0_1)">
          <rect
            x="-17"
            y="-135"
            width="50"
            height="541"
            rx="25"
            transform="rotate(-30.8 -17 -135)"
            fill="url(#paint1_linear_0_1)"
          />
        </g>
        <defs>
          <filter id="filter0_f_0_1" x="-137" y="-120" width="440" height="602" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="32" result="effect1_foregroundBlur_0_1" />
          </filter>
          <filter id="filter1_f_0_1" x="-71" y="-215" width="429" height="599" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="32" result="effect1_foregroundBlur_0_1" />
          </filter>
          <linearGradient id="paint0_linear_0_1" x1="-51" y1="-33" x2="-51" y2="508" gradientUnits="userSpaceOnUse">
            <stop stopColor="#91bbfb" />
            <stop offset="1" stopColor="#E6F1FF" />
          </linearGradient>
          <linearGradient id="paint1_linear_0_1" x1="8" y1="-135" x2="8" y2="406" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8dbafd" />
            <stop offset="1" stopColor="#c1d9f8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 pb-16 text-center">
        {/* Announcement pill */}
        <div
          data-hero-reveal="0"
          className="mx-auto flex w-fit items-center gap-2 rounded-full border-2 border-white bg-white px-1.5 py-1 text-black shadow-lg shadow-blue-500/20"
        >
          <span className="rounded-full bg-gradient-to-br from-brand-accent to-brand-light px-2 py-0.5 text-xs font-medium uppercase tracking-widest text-white">
            Novo
          </span>
          <span className="px-2 text-sm font-medium text-brand-mid">
            IA para apoio administrativo em registros clínicos
          </span>
        </div>

        {/* Headline */}
        <h1
          data-hero-reveal="1"
          data-hero-headline
          className="max-w-5xl font-display text-5xl font-medium tracking-tight text-brand-dark md:text-7xl lg:text-8xl"
        >
          Toda a sua clínica de psicologia
          <br /> <span className="gradient-text">em um só lugar.</span>
        </h1>

        {/* Subheadline */}
        <p
          data-hero-reveal="2"
          className="mx-auto max-w-3xl px-4 text-xl font-medium leading-relaxed text-brand-mid/70 md:text-2xl"
        >
          Agenda inteligente, prontuário digital, videoconferência e cobranças
          automáticas. O Psi cuida da administração para você focar no paciente.
        </p>

        {/* CTAs */}
        <div data-hero-reveal="3" className="flex flex-wrap justify-center gap-4 pt-2">
          <CTAButton href="#cta" variant="primary" size="lg" icon={<ChevronRight className="h-5 w-5" />}>
            Começar teste grátis
          </CTAButton>
          <CTAButton href="#showcase" variant="secondary" size="lg">
            Ver demonstração
          </CTAButton>
        </div>

        <p data-hero-reveal="3" className="text-xs text-brand-mid/50">
          14 dias grátis · Sem cartão de crédito · Cancele quando quiser
        </p>
      </div>

      {/* Dashboard UI frame */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-7xl px-4 pb-24">
        <div
          data-hero-dash
          style={{ opacity: 0 }}
          className="rounded-2xl bg-white/50 p-3 shadow-glow-lg backdrop-blur-lg md:p-4"
        >
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/60 bg-white shadow-card">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-brand-mid/10 bg-white/60 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
        </div>
        <div className="mx-auto flex items-center gap-2 rounded-md bg-white/80 px-3 py-1 text-xs text-brand-mid/50">
          <ShieldCheck className="h-3 w-3 text-sage-mid" />
          app.psi.com.br/dashboard
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-12 gap-0">
        {/* Sidebar */}
        <aside className="col-span-3 hidden border-r border-brand-mid/10 bg-brand-dark/5 p-4 md:block">
          <div className="mb-6 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-mid to-brand-accent text-white">
              <BrainCircuit className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-semibold text-brand-dark">Psi</span>
          </div>
          <div className="space-y-1">
            {[
              { icon: CalendarClock, label: 'Agenda', active: true },
              { icon: Users, label: 'Pacientes' },
              { icon: Video, label: 'Sessões' },
              { icon: CreditCard, label: 'Financeiro' },
              { icon: BarChart3, label: 'Relatórios' },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium ${
                  item.active ? 'bg-brand-accent/15 text-brand-accent' : 'text-brand-mid/60'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </div>
            ))}
          </div>
        </aside>

        {/* Main */}
        <main className="col-span-12 p-5 md:col-span-9 md:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-brand-mid/50">Bom dia, Dra. Mariana</p>
              <h3 className="font-display text-lg font-semibold text-brand-dark">Agenda de hoje</h3>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-sage-light/60 px-3 py-1 text-xs font-medium text-sage-dark">
              <Sparkles className="h-3 w-3" />
              8 atendimentos
            </div>
          </div>

          {/* KPI cards */}
          <div className="mb-5 grid grid-cols-3 gap-3">
            {[
              { label: 'Faturamento', value: 'R$ 12.480', trend: '+18%' },
              { label: 'Ocupação', value: '92%', trend: '+4%' },
              { label: 'Retenção', value: '88%', trend: '+6%' },
            ].map((kpi) => (
              <div key={kpi.label} data-hero-kpi className="rounded-xl border border-brand-mid/10 bg-white/70 p-3">
                <p className="text-[10px] uppercase tracking-wider text-brand-mid/50">{kpi.label}</p>
                <p className="mt-1 font-display text-base font-semibold text-brand-dark md:text-lg">
                  {kpi.value}
                </p>
                <p className="text-[10px] font-medium text-sage-dark">{kpi.trend}</p>
              </div>
            ))}
          </div>

          {/* Schedule list */}
          <div className="space-y-2">
            {[
              { time: '09:00', name: 'Ana Souza', type: 'Presencial', color: 'bg-brand-accent' },
              { time: '10:30', name: 'Carlos Lima', type: 'Online', color: 'bg-sage-mid' },
              { time: '14:00', name: 'Júlia Reis', type: 'Presencial', color: 'bg-brand-accent' },
              { time: '16:00', name: 'Pedro Alves', type: 'Online', color: 'bg-sage-mid' },
            ].map((apt) => (
              <div
                key={apt.time}
                data-hero-sched
                className="flex items-center gap-3 rounded-xl border border-brand-mid/8 bg-white/60 p-3 transition-colors hover:border-brand-accent/30"
              >
                <span className={`h-9 w-1 rounded-full ${apt.color}`} />
                <span className="font-display text-sm font-semibold text-brand-dark">{apt.time}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-brand-dark">{apt.name}</p>
                  <p className="text-[11px] text-brand-mid/50">{apt.type}</p>
                </div>
                <span className="rounded-full bg-brand-light/70 px-2.5 py-0.5 text-[10px] font-medium text-brand-accent">
                  Confirmado
                </span>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Floating cards */}
      <div
        data-hero-float="0"
        className="absolute -left-4 top-1/3 hidden rounded-2xl border border-white/70 bg-white/90 p-3 shadow-card backdrop-blur-md lg:block"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage-light text-sage-dark">
            <CreditCard className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] text-brand-mid/50">Pagamento recebido</p>
            <p className="text-xs font-semibold text-brand-dark">R$ 250,00 · PIX</p>
          </div>
        </div>
      </div>

      <div
        data-hero-float="1"
        className="absolute -right-4 top-1/2 hidden rounded-2xl border border-white/70 bg-white/90 p-3 shadow-card backdrop-blur-md lg:block"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light text-brand-accent">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] text-brand-mid/50">IA · Rascunho pronto</p>
            <p className="text-xs font-semibold text-brand-dark">Evolução gerada</p>
          </div>
        </div>
      </div>
    </div>
  );
}
