'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    text: 'Reduzi faltas em 40% só com os lembretes automáticos. O prontuário digital economiza minutos preciosos de cada sessão.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Mariana Lopes',
    role: 'Psicóloga Clínica · CRP 06/123456',
  },
  {
    text: 'Migrei de planilhas para o Psi e nunca mais perdi um recebimento. A conciliação com a agenda é cirúrgica.',
    image: 'https://images.unsplash.com/photo-1582750433449-648d81ec54a7?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. Rafael Andrade',
    role: 'Psicólogo Organizacional · CRP 05/987654',
  },
  {
    text: 'A videoconferência integrada mudou meu atendimento online. Tudo fica registrado no prontuário, sem trocar de ferramenta.',
    image: 'https://images.unsplash.com/photo-1559865293-3e9ab9dcf7c1?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Beatriz Nunes',
    role: 'Psicóloga · CRP 02/445566',
  },
  {
    text: 'A IA que sugere rascunhos de evolução me poupa até 10 minutos por paciente. Eu apenas reviso e aprovo.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. Lucas Ferreira',
    role: 'Psicólogo · CRP 07/112233',
  },
  {
    text: 'Os relatórios financeiros prontos para o contador me deram de volta horas todo mês. Vale cada centavo.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Camila Souza',
    role: 'Psicóloga · CRP 03/778899',
  },
  {
    text: 'A agenda inteligente com lembretes por WhatsApp reduziu meu no-show para menos de 5%. Resultado real.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. Pedro Martins',
    role: 'Psicólogo · CRP 04/556677',
  },
  {
    text: 'A conformidade com a LGPD e a assinatura digital me deram tranquilidade jurídica. Sinto meus dados protegidos.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Helena Ribeiro',
    role: 'Psicóloga · CRP 01/223344',
  },
  {
    text: 'Implementamos o Psi em toda a clínica e a produtividade da equipe secretária triplicou. Onboarding impecável.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. André Vasconcelos',
    role: 'Diretor Clínico · CRP 06/889900',
  },
  {
    text: 'O suporte é rápido e humano. Em cada dúvida, falei com gente que entende a rotina de um consultório real.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Sofia Almeida',
    role: 'Psicóloga · CRP 08/334455',
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.ul
        animate={{ translateY: '-50%' }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="m-0 flex list-none flex-col gap-6 bg-transparent p-0 pb-6 transition-colors duration-300"
      >
        {Array.from({ length: 2 }).map((_, index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <motion.li
                key={`${index}-${i}`}
                aria-hidden={index === 1 ? 'true' : 'false'}
                tabIndex={index === 1 ? -1 : 0}
                whileHover={{
                  scale: 1.03,
                  y: -8,
                  boxShadow:
                    '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)',
                  transition: { type: 'spring', stiffness: 400, damping: 17 },
                }}
                whileFocus={{
                  scale: 1.03,
                  y: -8,
                  boxShadow:
                    '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)',
                  transition: { type: 'spring', stiffness: 400, damping: 17 },
                }}
                className="group w-full max-w-xs cursor-default select-none rounded-3xl border border-brand-mid/10 bg-white p-10 shadow-lg shadow-brand-dark/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-accent/30"
              >
                <blockquote className="m-0 p-0">
                  <p className="m-0 font-normal leading-relaxed text-brand-mid/80 transition-colors duration-300">
                    {text}
                  </p>
                  <footer className="mt-6 flex items-center gap-3">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={`Avatar de ${name}`}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-light transition-all duration-300 ease-in-out group-hover:ring-brand-accent/30"
                    />
                    <div className="flex flex-col">
                      <cite className="not-italic font-semibold leading-5 tracking-tight text-brand-dark transition-colors duration-300">
                        {name}
                      </cite>
                      <span className="mt-0.5 text-sm leading-5 tracking-tight text-brand-mid/50 transition-colors duration-300">
                        {role}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </motion.li>
            ))}
          </React.Fragment>
        ))}
      </motion.ul>
    </div>
  );
};

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-canvas py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 50, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          opacity: { duration: 0.8 },
        }}
        className="container relative z-10 mx-auto px-4"
      >
        <div className="mx-auto mb-16 flex max-w-[540px] flex-col items-center justify-center">
          <div className="flex justify-center">
            <div className="rounded-full border border-brand-mid/20 bg-white/60 py-1 px-4 text-xs font-semibold uppercase tracking-wide text-brand-accent transition-colors">
              Depoimentos
            </div>
          </div>

          <h2
            id="testimonials-heading"
            className="mt-6 text-center font-display text-4xl font-extrabold tracking-tight text-brand-dark md:text-5xl"
          >
            Quem usa, recomenda
          </h2>
          <p className="mt-5 max-w-sm text-center text-lg leading-relaxed text-brand-mid/60">
            Mais de 8.000 psicólogos já trocaram planilhas e ferramentas avulsas pelo Psi.
          </p>
        </div>

        <div
          className="mt-10 flex max-h-[740px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
          role="region"
          aria-label="Depoimentos em rolagem"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </motion.div>
    </section>
  );
}
