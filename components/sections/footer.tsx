'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import {
  BrainCircuit,
  Sun,
  Moon,
  ArrowUp,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Heart,
  MessageCircle,
  Twitter,
} from 'lucide-react';

const navigation = {
  categories: [
    {
      id: 'produto',
      name: 'Produto',
      sections: [
        {
          id: 'recursos',
          name: 'Recursos',
          items: [
            { name: 'Recursos', href: '/recursos' },
            { name: 'Como funciona', href: '/como-funciona' },
            { name: 'Preços', href: '/precos' },
            { name: 'Dashboard', href: '/dashboard' },
          ],
        },
        {
          id: 'ferramentas',
          name: 'Ferramentas',
          items: [
            { name: 'Agenda', href: '/dashboard/agenda' },
            { name: 'Prontuário', href: '/dashboard/prontuario' },
            { name: 'Financeiro', href: '/dashboard/financeiro' },
            { name: 'Relatórios', href: '/dashboard/relatorios' },
          ],
        },
      ],
    },
    {
      id: 'empresa',
      name: 'Empresa',
      sections: [
        {
          id: 'institucional',
          name: 'Institucional',
          items: [
            { name: 'Sobre', href: '/sobre' },
            { name: 'Blog', href: '/blog' },
            { name: 'Carreiras', href: '/carreiras' },
            { name: 'Contato', href: '/contato' },
          ],
        },
        {
          id: 'legal',
          name: 'Legal',
          items: [
            { name: 'Termos de uso', href: '/termos' },
            { name: 'Privacidade', href: '/privacidade' },
            { name: 'LGPD', href: '/lgpd' },
            { name: 'Cookies', href: '/cookies' },
          ],
        },
      ],
    },
    {
      id: 'suporte',
      name: 'Suporte',
      sections: [
        {
          id: 'ajuda',
          name: 'Ajuda',
          items: [
            { name: 'Central de ajuda', href: '/central-de-ajuda' },
            { name: 'Status', href: '/status' },
            { name: 'Documentação', href: '/documentacao' },
            { name: 'WhatsApp', href: '/whatsapp' },
          ],
        },
        {
          id: 'comunidade',
          name: 'Comunidade',
          items: [
            { name: 'Newsletter', href: '/newsletter' },
            { name: 'Eventos', href: '/eventos' },
            { name: 'Indicações', href: '/indicacoes' },
            { name: 'Parceiros', href: '/parceiros' },
          ],
        },
      ],
    },
  ],
};

const socials = [
  { icon: Mail, href: 'mailto:contato@psi.com.br', label: 'E-mail' },
  { icon: Twitter, href: '#', label: 'X' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: MessageCircle, href: '#', label: 'WhatsApp' },
];

const Underline =
  'hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform text-brand-mid/70 hover:text-brand-accent hover:border-brand-accent/40';

function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  const handleScrollTop = () => {
    window.scroll({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center rounded-full border border-dotted border-brand-mid/30">
        <button
          onClick={() => setTheme('light')}
          aria-label="Tema claro"
          className={`mr-3 rounded-full p-2 transition-colors ${
            theme === 'light'
              ? 'bg-brand-dark text-white'
              : 'text-brand-mid/70 hover:text-brand-accent'
          }`}
        >
          <Sun className="h-5 w-5" strokeWidth={1} />
        </button>

        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Voltar ao topo"
          className="text-brand-mid/70 hover:text-brand-accent"
        >
          <ArrowUp className="h-3 w-3" />
        </button>

        <button
          onClick={() => setTheme('dark')}
          aria-label="Tema escuro"
          className={`ml-3 rounded-full p-2 transition-colors ${
            theme === 'dark'
              ? 'bg-brand-accent text-white'
              : 'text-brand-mid/70 hover:text-brand-accent'
          }`}
        >
          <Moon className="h-5 w-5" strokeWidth={1} />
        </button>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto w-full border-b border-t border-brand-mid/15 bg-canvas px-2">
      {/* Brand + description */}
      <div className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <Link href="/" className="flex items-center justify-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-mid to-brand-accent text-white">
            <BrainCircuit className="h-5 w-5" strokeWidth={2} />
          </span>
        </Link>
        <p className="bg-transparent text-center text-xs leading-5 text-brand-mid/60 md:text-left">
          Bem-vindo ao Psi, o sistema completo para psicólogos. Organizamos
          agenda, prontuário, videoconferência e financeiro em um só lugar, com
          segurança de nível hospitalar e conformidade total com a LGPD. Nossa
          missão é devolver tempo aos profissionais da saúde mental para que
          eles foquem no que importa: cuidar das pessoas.
        </p>
      </div>

      {/* Nav columns */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted border-brand-mid/20" />
        <div className="py-10">
          {navigation.categories.map((category) => (
            <div
              key={category.name}
              className="grid grid-cols-2 gap-6 leading-6 md:flex md:flex-row md:justify-between lg:grid-cols-6"
            >
              {category.sections.map((section) => (
                <div key={section.name}>
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-mid/50">
                    {section.name}
                  </h4>
                  <ul role="list" className="flex flex-col space-y-2">
                    {section.items.map((item) => (
                      <li key={item.name} className="flow-root">
                        <Link
                          href={item.href}
                          className="text-sm text-brand-mid/70 transition-colors hover:text-brand-accent md:text-xs"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="border-b border-dotted border-brand-mid/20" />
      </div>

      {/* Socials + theme toggle */}
      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-6 gap-y-4 px-6">
          {socials.map((s) => (
            <Link
              key={s.label}
              aria-label={s.label}
              href={s.href}
              rel="noreferrer"
              target="_blank"
              className={Underline}
            >
              <s.icon className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          ))}
        </div>
        <ThemeToggle />
      </div>

      {/* Copyright */}
      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs md:max-w-7xl">
        <div className="flex flex-row items-center justify-center gap-1 text-brand-mid/60">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Feito com</span>
          <Heart className="mx-1 h-4 w-4 animate-pulse fill-red-500 text-red-500" />
          <span>por</span>
          <span className="cursor-pointer font-bold text-brand-dark hover:text-brand-accent">
            <Link aria-label="Psi" href="/">
              Psi · Sistema para Psicólogos
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
