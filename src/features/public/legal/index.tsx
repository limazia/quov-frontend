import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "lucide-react";

interface LegalPageProps {
  kind: "terms" | "privacy";
}

const TERMS = [
  {
    h: "1. Aceitação dos termos",
    p: "Ao criar uma conta Quov ou utilizar o serviço Quov, você aceita estes termos integralmente. Se não concordar com qualquer parte, você não deve usar a Quov.",
  },
  {
    h: "2. O serviço",
    p: "A Quov oferece uma camada de anonimato sobre a rede Pix de pagamentos instantâneos operada pelo Banco Central do Brasil. A Quov não retém seus recursos por mais tempo do que o necessário para encaminhá-los e não é um banco.",
  },
  {
    h: "3. Identidade & KYC",
    p: "Embora suas transferências pareçam anônimas para os destinatários, a Quov é obrigada por lei a verificar sua identidade ao abrir uma conta. Esta seção serve apenas como demonstração e não deve ser considerada texto jurídico.",
  },
  {
    h: "4. Taxas",
    p: "É cobrada uma taxa fixa de R$ 0,50 sobre pagamentos enviados. Pagamentos recebidos e saques para sua própria conta bancária são gratuitos.",
  },
  {
    h: "5. Usos proibidos",
    p: "Você não pode usar a Quov para facilitar atividades ilegais, lavagem de dinheiro ou financiamento de atividades sancionadas. A Quov reserva-se o direito de congelar uma conta em análise.",
  },
  {
    h: "6. Responsabilidade",
    p: "A Quov é fornecida “como está”. Na máxima extensão permitida por lei, a Quov se isenta de todas as garantias. Texto de exemplo para protótipo.",
  },
  {
    h: "7. Alterações",
    p: "Podemos atualizar estes termos. Mudanças significativas serão anunciadas por e-mail e por um banner dentro do aplicativo com pelo menos 14 dias de antecedência.",
  },
];

const PRIVACY = [
  {
    h: "1. O que coletamos",
    p: "Coletamos o necessário para operar um serviço de pagamentos anônimos: seu e-mail, sua senha com hash, dados mínimos de KYC exigidos pela lei brasileira, metadados de transações e dados do dispositivo/sessão para prevenção de fraude.",
  },
  {
    h: "2. O que não compartilhamos",
    p: "Nunca compartilhamos seu nome, documentos de KYC ou e-mail com as contrapartes dos pagamentos. As contrapartes veem apenas sua chave pública e, se habilitado, seu apelido público.",
  },
  {
    h: "3. Retenção",
    p: "Dados de KYC são mantidos pelo período exigido por lei. Metadados de transação são mantidos por cinco anos. Você pode solicitar a exclusão de tudo o mais a qualquer momento em Configurações → Zona de perigo.",
  },
  {
    h: "4. Terceiros",
    p: "Utilizamos um pequeno conjunto de subprocessadores — infraestrutura, trilhos de pagamento, fornecedor de KYC — listados em nossa página de subprocessadores. Conteúdo de protótipo.",
  },
  {
    h: "5. Seus direitos",
    p: "Sob a LGPD você pode solicitar acesso, correção, portabilidade ou exclusão dos seus dados pessoais. Contato: privacy@quov.app.",
  },
  {
    h: "6. Cookies",
    p: "Usamos apenas cookies estritamente necessários. Sem publicidade, sem rastreamento entre sites.",
  },
  {
    h: "7. Contato",
    p: "privacy@quov.app",
  },
];

export function LegalPage({ kind }: LegalPageProps) {
  const title = kind === "terms" ? "Termos de Serviço" : "Política de Privacidade";
  const sections = kind === "terms" ? TERMS : PRIVACY;

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <Link
        to="/"
        className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 mb-10 transition-colors"
      >
        <ArrowLeftIcon className="size-3.5" /> Voltar
      </Link>
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
        Jurídico · v1.0 · atualizado 04/2026
      </div>
      <h1 className="text-4xl tracking-tight mb-12 text-foreground">{title}</h1>
      <div className="space-y-10">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-foreground text-base mb-3">{s.h}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {s.p}
            </p>
          </section>
        ))}
      </div>
      <div className="text-xs text-muted-foreground/70 mt-16 pt-8 border-t border-border font-mono">
        quov · {title} · texto de protótipo
      </div>
    </div>
  );
}
