'use client';

import { MarketingPage, ProseSection } from '@/components/sections/marketing-page';

const sections = [
  { h: '1. Dados que coletamos', p: 'Coletamos dados de cadastro (nome, e-mail, CRP), dados de pacientes inseridos pelo profissional, dados de uso da plataforma e dados de pagamento.' },
  { h: '2. Como usamos seus dados', p: 'Utilizamos os dados para fornecer o serviço, processar pagamentos, enviar lembretes, melhorar a plataforma e cumprir obrigações legais.' },
  { h: '3. Compartilhamento', p: 'Não compartilhamos dados com terceiros para fins comerciais. Compartilhamos apenas com processadores essenciais (pagamentos, e-mail, nuvem) sob contratos de confidencialidade.' },
  { h: '4. Criptografia e segurança', p: 'Todos os dados são criptografados em repouso (AES-256) e em trânsito (TLS 1.3). Backups automáticos diários com retenção geográfica.' },
  { h: '5. Retenção', p: 'Mantemos os dados pelo tempo necessário para fornecer o serviço e cumprir obrigações legais. Você pode solicitar a exclusão a qualquer momento.' },
  { h: '6. Seus direitos', p: 'Você pode acessar, corrigir, portar ou excluir seus dados. Para exercer qualquer direito, entre em contato pelo e-mail dpo@psi.com.br.' },
  { h: '7. Cookies', p: 'Usamos cookies essenciais para o funcionamento da plataforma. Consulte nossa política de cookies para mais detalhes.' },
  { h: '8. Alterações', p: 'Esta política pode ser atualizada. Notificaremos mudanças relevantes na plataforma e por e-mail.' },
];

export default function PrivacidadePage() {
  return (
    <MarketingPage
      eyebrow="Legal"
      title="Política de privacidade"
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
