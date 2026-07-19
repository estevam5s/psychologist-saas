import { type ReactNode } from 'react';
import { Navbar } from '@/components/sections/navbar';
import { Footer } from '@/components/sections/footer';

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
