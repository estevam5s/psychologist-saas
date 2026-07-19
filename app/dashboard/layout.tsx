'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { animate, stagger } from '@/lib/anime-compat';
import {
  BrainCircuit,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  LogOut,
  Settings,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { sidebarSections } from '@/lib/dashboard/nav';
import { cn } from '@/lib/utils';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const items = document.querySelectorAll<HTMLElement>('[data-nav-item]');
    animate(items, {
      opacity: [0, 1],
      translateX: [-12, 0],
      duration: 500,
      delay: stagger(30, { start: 150 }),
      ease: 'cubicBezier(0.22, 1, 0.36, 1)',
    });
  }, []);

  useEffect(() => {
    const main = document.querySelector('[data-dash-main]');
    if (!main) return;
    animate(main, {
      opacity: [0, 1],
      translateY: [12, 0],
      duration: 500,
      ease: 'cubicBezier(0.22, 1, 0.36, 1)',
    });
  }, [pathname]);

  const toggleCollapse = () => {
    setCollapsed((c) => !c);
    setTimeout(() => {
      const labels = document.querySelectorAll<HTMLElement>('[data-nav-label]');
      animate(labels, {
        opacity: collapsed ? [0, 1] : [1, 0],
        duration: 200,
        ease: 'outQuad',
      });
    }, 50);
  };

  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href);

  return (
    <div className="min-h-screen bg-canvas">
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-brand-dark/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex flex-col border-r border-brand-mid/10 bg-white shadow-card transition-all duration-300',
          collapsed ? 'w-[76px]' : 'w-[280px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo + collapse */}
        <div className="flex h-16 items-center justify-between border-b border-brand-mid/10 px-4">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-mid to-brand-accent text-white shadow-card">
              <BrainCircuit className="h-5 w-5" strokeWidth={2} />
            </span>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-display text-lg font-semibold tracking-tight text-brand-dark">
                  Psi
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-brand-mid/40">
                  Sistema para Psicólogos
                </span>
              </div>
            )}
          </Link>
          <button
            onClick={toggleCollapse}
            aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
            className="hidden h-8 w-8 items-center justify-center rounded-lg text-brand-mid/60 transition-colors hover:bg-brand-light/60 hover:text-brand-accent lg:flex"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Fechar menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-brand-mid/60 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {sidebarSections.map((section) => (
            <div key={section.title} className="mb-5">
              {!collapsed && (
                <h4 className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-mid/40">
                  {section.title}
                </h4>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      data-nav-item
                      onMouseEnter={() => setHovered(item.href)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                        active
                          ? 'bg-gradient-to-r from-brand-accent/15 to-transparent text-brand-accent'
                          : 'text-brand-mid/70 hover:bg-brand-light/40 hover:text-brand-dark',
                        collapsed && 'justify-center'
                      )}
                      title={collapsed ? item.label : undefined}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-brand-accent" />
                      )}
                      <item.icon
                        className={cn(
                          'h-[18px] w-[18px] flex-shrink-0 transition-transform',
                          active && 'text-brand-accent',
                          hovered === item.href && !active && 'scale-110'
                        )}
                        strokeWidth={1.8}
                      />
                      {!collapsed && (
                        <span data-nav-label className="flex-1 truncate">
                          {item.label}
                        </span>
                      )}
                      {!collapsed && item.badge && (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                            active
                              ? 'bg-brand-accent text-white'
                              : 'bg-brand-accent/15 text-brand-accent'
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                      {collapsed && item.badge && (
                        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-brand-accent" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Upgrade card */}
        {!collapsed && (
          <div className="mx-3 mb-3 rounded-xl bg-gradient-to-br from-brand-dark to-brand-mid p-4 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand-light" />
              <span className="text-xs font-semibold uppercase tracking-wider">Plano Profissional</span>
            </div>
            <p className="mt-2 text-xs text-white/70">Renova em 15/08/2026</p>
            <Link
              href="/precos"
              className="mt-3 block rounded-lg bg-white/15 px-3 py-1.5 text-center text-xs font-medium text-white transition-colors hover:bg-white/25"
            >
              Ver planos
            </Link>
          </div>
        )}

        {/* User card */}
        <div className="border-t border-brand-mid/10 p-3">
          <div className={cn('flex items-center gap-3 rounded-xl p-2.5', collapsed && 'justify-center')}>
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-xs font-semibold text-white">
              ML
            </span>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-brand-dark">Dra. Mariana Lopes</p>
                <p className="truncate text-xs text-brand-mid/50">CRP 06/123456</p>
              </div>
            )}
            {!collapsed && (
              <button
                aria-label="Sair"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-brand-mid/50 transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className={cn('transition-all duration-300', collapsed ? 'lg:pl-[76px]' : 'lg:pl-[280px]')}>
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-brand-mid/10 bg-white/80 px-4 backdrop-blur-xl md:px-6">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-brand-mid/70 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Search */}
          <div className="relative hidden flex-1 md:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-mid/40" />
            <input
              type="text"
              placeholder="Buscar pacientes, sessões, documentos..."
              className="h-10 w-full max-w-md rounded-xl border border-brand-mid/10 bg-canvas px-11 text-sm text-brand-dark outline-none transition-colors placeholder:text-brand-mid/40 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/15"
            />
          </div>

          <div className="flex flex-1 items-center justify-end gap-3 md:flex-none">
            <button
              aria-label="Ajuda"
              className="hidden h-9 w-9 items-center justify-center rounded-xl text-brand-mid/70 transition-colors hover:bg-brand-light/60 hover:text-brand-accent sm:flex"
            >
              <HelpCircle className="h-[18px] w-[18px]" />
            </button>
            <button
              aria-label="Notificações"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl text-brand-mid/70 transition-colors hover:bg-brand-light/60 hover:text-brand-accent"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-sage-mid" />
            </button>
            <button
              aria-label="Configurações"
              className="hidden h-9 w-9 items-center justify-center rounded-xl text-brand-mid/70 transition-colors hover:bg-brand-light/60 hover:text-brand-accent sm:flex"
            >
              <Settings className="h-[18px] w-[18px]" />
            </button>
            <div className="flex items-center gap-2 rounded-xl border border-brand-mid/10 bg-white px-2.5 py-1.5 shadow-card">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-mid to-brand-accent text-[10px] font-semibold text-white">
                ML
              </span>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-medium leading-tight text-brand-dark">Mariana Lopes</p>
                <p className="text-[10px] leading-tight text-brand-mid/50">Plano Profissional</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-brand-mid/40" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main data-dash-main className="p-4 md:p-8">
          {mounted ? children : null}
        </main>
      </div>
    </div>
  );
}
