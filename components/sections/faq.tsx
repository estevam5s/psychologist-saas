'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Section, SectionHeading } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';
import { faqs } from '@/lib/constants';

export function FAQ() {
  return (
    <Section id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="Perguntas frequentes"
        description="Tudo que você precisa saber antes de começar."
      />

      <Reveal className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-card border border-brand-mid/10 bg-white px-5 shadow-card data-[state=open]:border-brand-accent/30 data-[state=open]:shadow-glow"
            >
              <AccordionTrigger className="text-left font-display text-base font-medium text-brand-dark hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-brand-mid/70">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
