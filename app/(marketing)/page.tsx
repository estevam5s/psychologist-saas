import { Navbar } from '@/components/sections/navbar';
import { Hero } from '@/components/sections/hero';
import { LogoCloud } from '@/components/sections/logo-cloud';
import { Benefits } from '@/components/sections/benefits';
import { HowItWorks } from '@/components/sections/how-it-works';
import { Features } from '@/components/sections/features';
import { DashboardShowcase } from '@/components/sections/dashboard-showcase';
import { Testimonials } from '@/components/sections/testimonials';
import { PricingSection } from '@/components/sections/pricing';
import { Security } from '@/components/sections/security';
import { FAQ } from '@/components/sections/faq';
import { CTAFinal } from '@/components/sections/cta-final';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Benefits />
        <HowItWorks />
        <Features />
        <DashboardShowcase />
        <Testimonials />
        <PricingSection />
        <Security />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
