'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { animate, stagger } from '@/lib/anime-compat';
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";
import {
  BrainCircuit,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Check,
} from 'lucide-react';

const MOCK = {
  email: 'usuario@usuario.com',
  password: 'usuario123',
};

export default function LoginPage() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


  useEffect(() => { loadTurnstile(); }, []);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>('[data-login-reveal]');
    items.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
    });
    animate(items, {
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 800,
      delay: stagger(90, { start: 150 }),
      ease: 'cubicBezier(0.22, 1, 0.36, 1)',
    });
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (email.trim() === MOCK.email && password === MOCK.password) {
        router.push('/dashboard');
      } else {
        setLoading(false);
        setError('Credenciais inválidas. Use os dados de demonstração abaixo.');
        const form = rootRef.current?.querySelector('[data-form]');
        if (form) {
        animate(form, {
          translateX: [0, -8, 8, -6, 6, 0],
          duration: 400,
          ease: 'outQuad',
        });
        }
      }
    }, 700);
  };

  const fillMock = () => {
    setEmail(MOCK.email);
    setPassword(MOCK.password);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-canvas">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left — brand panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-dark p-12 text-white lg:flex">
          {/* Background */}
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
                maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%)',
              }}
            />
            <div className="absolute left-1/2 top-1/3 h-[400px] w-[500px] -translate-x-1/2 rounded-full bg-brand-accent/30 blur-[120px]" />
            <div className="absolute bottom-0 right-0 h-[260px] w-[260px] rounded-full bg-sage-mid/20 blur-[100px] animate-pulse-glow" />
          </div>

          <Link href="/" className="relative flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-accent to-sage-mid text-white">
              <BrainCircuit className="h-5 w-5" strokeWidth={2} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">Psi</span>
          </Link>

          <div className="relative">
            <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight">
              Bem-vindo de volta à sua clínica digital.
            </h2>
            <p className="mt-4 max-w-md text-white/70">
              Agenda, prontuário, videoconferência e financeiro conectados. Tudo
              o que você precisa para atender melhor.
            </p>

            <ul className="mt-8 space-y-3">
              {['LGPD compliant', 'Criptografia ponta a ponta', 'Backup automático'].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-white/80">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
                    <Check className="h-3.5 w-3.5 text-sage-mid" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex items-center gap-3 text-sm text-white/50">
            <ShieldCheck className="h-4 w-4 text-sage-mid" />
            Conexão segura · TLS 1.3
          </div>
        </div>

        {/* Right — form */}
        <div ref={rootRef} className="flex flex-col items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <Link href="/" className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-mid to-brand-accent text-white">
                <BrainCircuit className="h-5 w-5" strokeWidth={2} />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-brand-dark">Psi</span>
            </Link>

            <div data-login-reveal className="mb-8 text-center">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-dark">
                Entrar na sua conta
              </h1>
              <p className="mt-2 text-sm text-brand-mid/70">
                Acesse o painel do Psi para gerenciar sua clínica.
              </p>
            </div>

            <form data-login-reveal data-form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-brand-dark">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-mid/50" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@email.com"
                    className="h-12 w-full rounded-xl border border-brand-mid/15 bg-white pl-11 pr-4 text-sm text-brand-dark shadow-card outline-none transition-colors placeholder:text-brand-mid/40 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-brand-dark">
                    Senha
                  </label>
                  <button type="button" className="text-xs text-brand-accent hover:underline">
                    Esqueceu a senha?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-mid/50" />
                  <input
                    id="password"
                    type={show ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-12 w-full rounded-xl border border-brand-mid/15 bg-white pl-11 pr-11 text-sm text-brand-dark shadow-card outline-none transition-colors placeholder:text-brand-mid/40 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-mid/50 hover:text-brand-accent"
                  >
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {TURNSTILE_SITE_KEY && (
                <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
              )}
              <button
                type="submit"
                disabled={loading}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-btn bg-brand-accent text-sm font-medium text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-mid hover:shadow-glow disabled:opacity-60"
              >
                {loading ? 'Entrando...' : 'Entrar'}
                {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
              </button>
            </form>

            {/* Mock credentials hint */}
            <div data-login-reveal className="mt-6 rounded-xl border border-dashed border-brand-accent/30 bg-brand-light/40 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Acesso de demonstração
              </div>
              <div className="space-y-1 text-sm text-brand-mid/80">
                <p>
                  <span className="font-medium text-brand-dark">E-mail:</span> {MOCK.email}
                </p>
                <p>
                  <span className="font-medium text-brand-dark">Senha:</span> {MOCK.password}
                </p>
              </div>
              <button
                onClick={fillMock}
                className="mt-3 text-xs font-medium text-brand-accent hover:underline"
              >
                Preencher automaticamente →
              </button>
            </div>

            <p data-login-reveal className="mt-8 text-center text-sm text-brand-mid/70">
              Ainda não tem conta?{' '}
              <Link href="/precos" className="font-medium text-brand-accent hover:underline">
                Comece grátis
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
