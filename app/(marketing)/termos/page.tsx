'use client';

import { MarketingPage, ProseSection } from '@/components/sections/marketing-page';

const sections = [
  { h: '1. Aceitação dos termos', p: 'Ao acessar e utilizar a plataforma Psi, você concorda com estes Termos de Uso. Caso não concorde, não utilize o serviço.' },
  { h: '2. Cadastro e conta', p: 'Você é responsável pela veracidade das informações fornecidas e pela segurança da sua senha. A conta é pessoal e intransferível.' },
  { h: '3. Uso permitido', p: 'O Psi é destinado a profissionais da saúde mental para gestão de clínicas e consultórios. É proibido utilizar a plataforma para atividades ilícitas ou que violem direitos de terceiros.' },
  { h: '4. Responsabilidade profissional', p: 'O Psi é uma ferramenta de gestão. A decisão clínica, o diagnóstico e o tratamento são de responsabilidade exclusiva do profissional. A IA de apoio administrativo não substitui o julgamento clínico.' },
  { h: '5. Pagamentos', p: 'Os planos são cobrados mensal ou anualmente, conforme a opção escolhida. Cancelamentos podem ser feitos a qualquer momento, sem multa.' },
  { h: '6. Propriedade intelectual', p: 'Todo o conteúdo da plataforma, incluindo marca, código e design, é propriedade da Psi. Dados clínicos cadastrados pertencem ao profissional e ao paciente.' },
  { h: '7. Suspensão', p: 'Reservamo-nos o direito de suspender contas que violem estes termos ou a legislação aplicável, mediante notificação prévia.' },
  { h: '8. Alterações', p: 'Estes termos podem ser atualizados periodicamente. Notificaremos os usuários sobre mudanças relevantes.' },
  { h: '9. Lei aplicável', p: 'Estes termos são regidos pela legislação brasileira. Fica eleito o foro de São Paulo para dirimir eventuais controvérsias.' },
];

export default function TermosPage() {
  return (
    <MarketingPage
      eyebrow="Legal"
      title="Termos de uso"
      description="Última atualização: 1º de julho de 2026"
    >
      <div className="rounded-card border border-brand-mid/10 bg-white p-8 shadow-card md:p-12">
        <ProseSection>
          {sections.map((s) => (
            <div key={s.h} className="mb-8">
              <h2 className="font-display text-xl font-semibold text-brand-dark">{s.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-mid/80">{s.p}</p>
            </div>
          ))}
        </ProseSection>
      </div>
    </MarketingPage>
  );
}
