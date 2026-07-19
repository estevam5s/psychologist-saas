'use client';

import { Calendar, MapPin, Video, Users, ArrowRight } from 'lucide-react';
import { MarketingPage } from '@/components/sections/marketing-page';
import { CTAButton } from '@/components/ui/cta-button';

const events = [
  {
    title: 'Webinar: IA de apoio administrativo para psicólogos',
    date: '25 jul 2026 · 19h',
    location: 'Online',
    type: 'Webinar',
    image: 'https://images.unsplash.com/photo-1591115765373-577fa0dd4d6c?auto=format&fit=crop&q=80&w=800',
    desc: 'Como usar a IA para reduzir o tempo de registros clínicos com segurança e sigilo.',
  },
  {
    title: 'Encontro Psi: Gestão de clínicas em São Paulo',
    date: '10 ago 2026 · 9h às 18h',
    location: 'São Paulo, SP',
    type: 'Presencial',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800',
    desc: 'Um dia de imersão com especialistas em gestão, LGPD e tecnologia para clínicas.',
  },
  {
    title: 'Live: LGPD na prática para consultórios',
    date: '15 ago 2026 · 20h',
    location: 'Online',
    type: 'Live',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b8?auto=format&fit=crop&q=80&w=800',
    desc: 'Tudo que o psicólogo precisa saber sobre proteção de dados em 60 minutos.',
  },
];

const pastEvents = [
  { title: 'Webinar: Agenda inteligente para reduzir faltas', date: '20 jun 2026', attendees: 1240 },
  { title: 'Encontro Psi Rio: Gestão financeira', date: '5 jun 2026', attendees: 320 },
  { title: 'Live: Videoconferência segura para psicólogos', date: '18 mai 2026', attendees: 890 },
];

export default function EventosPage() {
  return (
    <MarketingPage
      eyebrow="Comunidade"
      title="Eventos Psi"
      description="Webinars, encontros e lives para a comunidade de psicólogos que quer crescer com tecnologia."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {events.map((e) => (
          <article
            key={e.title}
            className="group flex flex-col overflow-hidden rounded-card border border-brand-mid/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-accent/30 hover:shadow-glow"
          >
            <div className="relative h-44 overflow-hidden">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${e.image}')` }}
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-accent backdrop-blur-sm">
                {e.type}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="mb-3 flex items-center gap-3 text-[11px] text-brand-mid/50">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {e.date}
                </span>
                <span className="flex items-center gap-1">
                  {e.location === 'Online' ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />} {e.location}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold leading-snug text-brand-dark">{e.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-mid/70">{e.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-accent">
                Garantir vaga <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card">
        <h2 className="font-display text-2xl font-semibold text-brand-dark">Eventos passados</h2>
        <div className="mt-6 space-y-3">
          {pastEvents.map((p) => (
            <div key={p.title} className="flex items-center justify-between rounded-xl border border-brand-mid/8 bg-canvas/40 p-4">
              <div>
                <p className="text-sm font-medium text-brand-dark">{p.title}</p>
                <p className="text-xs text-brand-mid/50">{p.date}</p>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-brand-mid/60">
                <Users className="h-3.5 w-3.5" /> {p.attendees} participantes
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 rounded-card bg-gradient-to-br from-brand-dark to-brand-mid p-10 text-center text-white">
        <h3 className="font-display text-2xl font-semibold">Quer palestrar em um evento Psi?</h3>
        <p className="max-w-md text-sm text-white/80">Compartilhe seu conhecimento com a comunidade. Procuramos especialistas em gestão, LGPD e tecnologia.</p>
        <CTAButton href="/contato" variant="outline" size="md">
          Quero palestrar
        </CTAButton>
      </div>
    </MarketingPage>
  );
}
