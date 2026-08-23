import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://psi-saas.example.com'),
  title: 'Psi · Sistema para Psicólogos | Agenda, Prontuário e Financeiro',
  description:
    'Psi é o sistema completo para psicólogos: agenda inteligente, prontuário digital, videoconferência, cobranças automáticas e relatórios. Comece grátis.',
  keywords: [
    'software para psicólogos',
    'sistema para psicologia',
    'prontuário digital',
    'agenda psicólogo',
    'gestão de clínica de psicologia',
  ],
  authors: [{ name: 'Psi' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://psi-saas.example.com',
    title: 'Psi · Sistema para Psicólogos',
    description:
      'Agenda inteligente, prontuário digital, videoconferência e cobranças automáticas em um só lugar.',
    siteName: 'Psi',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Psi · Sistema para Psicólogos',
    description:
      'Agenda inteligente, prontuário digital, videoconferência e cobranças automáticas em um só lugar.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
              <ChatwootLoader />
      </body>
    </html>
  );
}
